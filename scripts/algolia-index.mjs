#!/usr/bin/env node
/**
 * Builds the Algolia DocSearch index from the built site and replaces the
 * live index with it.
 *
 * This takes over from the algolia/docsearch-scraper Docker image, which was
 * removed from Docker Hub. It reads the pages listed in build/sitemap.xml,
 * applies the selectors in docsearch-config.json, and writes records in the
 * same shape the scraper wrote, so the search box needs no changes.
 *
 * Usage:
 *   APPLICATION_ID=... API_KEY=<admin key> node scripts/algolia-index.mjs [buildDir]
 *   node scripts/algolia-index.mjs [buildDir] --dry-run   (writes records, uploads nothing)
 */
import { readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import * as cheerio from 'cheerio';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const buildDir = args.find((arg) => !arg.startsWith('--')) || 'build';

const config = JSON.parse(await readFile('docsearch-config.json', 'utf8'));
const indexName = config.index_name;
const selectors = config.selectors;
const stripChars = config.strip_chars || '';

const LEVELS = ['lvl1', 'lvl2', 'lvl3', 'lvl4', 'lvl5', 'lvl6'];
const LEVEL_WEIGHT = { lvl0: 100, lvl1: 90, lvl2: 80, lvl3: 70, lvl4: 60, lvl5: 50, lvl6: 40, content: 0 };
const MAX_CONTENT = 3000;

/** Trims whitespace, zero-width spaces and the configured characters from both ends. */
function clean(text) {
	let out = text.replace(/[​\s]+/g, ' ').trim();
	while (out && stripChars.includes(out[0])) out = out.slice(1);
	while (out && stripChars.includes(out[out.length - 1])) out = out.slice(0, -1);
	return out.trim();
}

function emptyHierarchy() {
	return { lvl0: null, lvl1: null, lvl2: null, lvl3: null, lvl4: null, lvl5: null, lvl6: null };
}

/** Maps a sitemap URL to its HTML file in the build folder. */
async function fileForUrl(url) {
	const pathname = decodeURIComponent(new URL(url).pathname).replace(/\/$/, '');
	const candidates = pathname === ''
		? [path.join(buildDir, 'index.html')]
		: [path.join(buildDir, `${pathname}.html`), path.join(buildDir, pathname, 'index.html')];
	for (const candidate of candidates) {
		try {
			await access(candidate);
			return candidate;
		} catch {
			// Try the next form.
		}
	}
	return null;
}

function recordsForPage(html, pageUrl) {
	const $ = cheerio.load(html);
	$('.hash-link').remove();

	const meta = (name) => $(`meta[name="docsearch:${name}"]`).attr('content');
	const language = meta('language') || 'en';
	const version = (meta('version') || '').split(',').map((v) => v.trim()).filter(Boolean);
	const docusaurusTag = meta('docusaurus_tag') || 'default';

	// lvl0 is the active sidebar link, the same element the scraper's XPath picked.
	const lvl0 = clean($('ul.menu__list a.menu__link--active').last().text()) || selectors.lvl0.default_value;

	const hierarchy = { ...emptyHierarchy(), lvl0 };
	const textSelector = selectors.text;
	let anchor = null;
	let position = 0;
	const records = [];

	const push = (type, content) => {
		const url = anchor ? `${pageUrl}#${anchor}` : pageUrl;
		const radio = emptyHierarchy();
		if (type !== 'content') radio[type] = hierarchy[type];
		const snapshot = { ...hierarchy };
		const record = {
			anchor,
			content,
			hierarchy: snapshot,
			hierarchy_radio: radio,
			hierarchy_camel: [snapshot],
			hierarchy_radio_camel: radio,
			content_camel: content,
			type,
			tags: [],
			weight: { page_rank: 0, level: LEVEL_WEIGHT[type], position },
			url,
			url_without_variables: url,
			url_without_anchor: pageUrl,
			no_variables: true,
			language,
			version,
			docusaurus_tag: docusaurusTag,
		};
		record.objectID = crypto.createHash('sha1').update(JSON.stringify([url, type, position, content, snapshot])).digest('hex');
		records.push(record);
		position += 1;
	};

	$('body *').each((_, node) => {
		const el = $(node);
		const level = LEVELS.find((lvl) => el.is(selectors[lvl]));
		if (level) {
			const text = clean(el.text());
			if (!text) return;
			hierarchy[level] = text;
			for (const deeper of LEVELS.slice(LEVELS.indexOf(level) + 1)) hierarchy[deeper] = null;
			anchor = el.attr('id') || anchor;
			push(level, null);
			return;
		}
		// Index the innermost text element, so a list item and the paragraph inside it are not both indexed.
		if (el.is(textSelector) && el.find(textSelector).length === 0) {
			const text = clean(el.text());
			if (text) push('content', text.slice(0, MAX_CONTENT));
		}
	});

	return records;
}

async function algolia(method, route, body) {
	const response = await fetch(`https://${process.env.APPLICATION_ID}.algolia.net${route}`, {
		method,
		headers: {
			'X-Algolia-Application-Id': process.env.APPLICATION_ID,
			'X-Algolia-API-Key': process.env.API_KEY,
			'Content-Type': 'application/json',
		},
		body: body ? JSON.stringify(body) : undefined,
	});
	const json = await response.json().catch(() => ({}));
	if (!response.ok) {
		throw new Error(`Algolia ${method} ${route} failed with ${response.status}: ${json.message || 'no message'}`);
	}
	return json;
}

async function waitForTask(index, taskID) {
	for (let attempt = 0; attempt < 120; attempt++) {
		const { status } = await algolia('GET', `/1/indexes/${encodeURIComponent(index)}/task/${taskID}`);
		if (status === 'published') return;
		await new Promise((resolve) => setTimeout(resolve, 1000));
	}
	throw new Error(`Algolia task ${taskID} on ${index} did not finish in 2 minutes.`);
}

/** Fills a temporary index with the live index's settings and the new records, then moves it over the live one. */
async function replaceIndex(records) {
	const tmp = `${indexName}_tmp`;
	const scope = ['settings', 'synonyms', 'rules'];
	const enc = encodeURIComponent;

	let task = await algolia('POST', `/1/indexes/${enc(indexName)}/operation`, { operation: 'copy', destination: tmp, scope });
	await waitForTask(tmp, task.taskID);

	for (let i = 0; i < records.length; i += 1000) {
		const requests = records.slice(i, i + 1000).map((body) => ({ action: 'addObject', body }));
		task = await algolia('POST', `/1/indexes/${enc(tmp)}/batch`, { requests });
		await waitForTask(tmp, task.taskID);
	}

	task = await algolia('POST', `/1/indexes/${enc(tmp)}/operation`, { operation: 'move', destination: indexName });
	await waitForTask(tmp, task.taskID);
}

const sitemap = await readFile(path.join(buildDir, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
	.map((match) => match[1])
	.filter((url) => !(config.stop_urls || []).some((stop) => url.includes(stop)));

const records = [];
const missing = [];
for (const url of urls) {
	const file = await fileForUrl(url);
	if (!file) {
		missing.push(url);
		continue;
	}
	records.push(...recordsForPage(await readFile(file, 'utf8'), url.replace(/\/$/, '')));
}

console.log(`Pages: ${urls.length - missing.length} of ${urls.length} in the sitemap. Records: ${records.length}.`);
if (missing.length) console.log(`No HTML file for: ${missing.join(', ')}`);
if (records.length === 0) {
	console.error('No records were built, so the live index was left alone.');
	process.exit(1);
}

if (dryRun) {
	const out = path.join(buildDir, 'algolia-records.json');
	await writeFile(out, JSON.stringify(records, null, 1));
	console.log(`Dry run: wrote ${out}. Nothing was uploaded.`);
} else {
	if (!process.env.APPLICATION_ID || !process.env.API_KEY) {
		console.error('APPLICATION_ID and API_KEY must be set.');
		process.exit(1);
	}
	await replaceIndex(records);
	console.log(`Replaced the ${indexName} index with ${records.length} records.`);
}
