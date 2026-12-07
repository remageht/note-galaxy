import { App, TFile } from "obsidian";

export type NodeKind = "note" | "project" | "tag";
export type CelestialType = "star" | "gas_giant" | "planet" | "asteroid";
export type NodeColorMode = "folder" | "celestial" | "recency" | "monochrome";

export interface GraphNode {
	path: string;
	title: string;
	kind: NodeKind;
	celestialType: CelestialType;
	folder: string;
	degree: number;
	/** 1 = edited just now, 0 = untouched for a month or longer. */
	recency: number;
	color: number;
	size: number;
	x: number;
	y: number;
	z: number;
	/** Tag names (without #) attached to this note. */
	tags: string[];
}

export interface GraphLink {
	source: number;
	target: number;
}

export interface FolderInfo {
	name: string;
	color: number;
	count: number;
}

export interface VaultGraph {
	nodes: GraphNode[];
	links: GraphLink[];
	totalNotes: number;
	totalProjects: number;
	totalLinks: number;
	totalTags: number;
	folders: FolderInfo[];
	topHubs: { title: string; path: string; degree: number }[];
}

const PROJECT_FOLDERS = new Set(["project", "projects", "проект", "проекты"]);
const PROJECT_TAGS = new Set(["project", "projects", "проект", "проекты"]);

const CELESTIAL_HUES: Record<CelestialType, number> = {
	star: 0.09,
	gas_giant: 0.47,
	planet: 0.6,
	asteroid: 0.75,
};

function nodeColor(
	mode: NodeColorMode,
	project: boolean,
	folder: string,
	celestial: CelestialType,
	recency: number,
): number {
	switch (mode) {
		case "celestial":
			return hueToHex(CELESTIAL_HUES[celestial], 0.78, 0.52 + 0.18 * recency);
		case "recency": {
			// Old notes are cool blue, fresh ones glow warm.
			const hue = 0.62 - 0.59 * recency;
			return hueToHex(hue, 0.82, 0.42 + 0.24 * recency);
		}
		case "monochrome": {
			const light = 0.38 + 0.3 * recency;
			return hueToHex(0.6, 0.08 + 0.12 * recency, light);
		}
		case "folder":
		default:
			return project
				? hueToHex(0.085, 0.85, 0.6 + 0.08 * recency)
				: hueToHex(folder ? hashHue(folder) : 0.56, 0.62 + 0.14 * recency, 0.56 + 0.12 * recency);
	}
}

/** Stable hue (0..1) from a string. */
export function hashHue(value: string): number {
	let h = 0;
	for (let i = 0; i < value.length; i++) {
		h = (h * 31 + value.charCodeAt(i)) | 0;
	}
	return ((h >>> 0) % 360) / 360;
}

/** HSL (h in 0..1) -> 0xRRGGBB. */
export function hueToHex(h: number, s = 0.82, l = 0.62): number {
	const a = s * Math.min(l, 1 - l);
	const f = (n: number) => {
		const k = (n + h * 12) % 12;
		return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	const r = Math.round(f(0) * 255);
	const g = Math.round(f(8) * 255);
	const b = Math.round(f(4) * 255);
	return (r << 16) | (g << 8) | b;
}

function topFolder(path: string): string {
	const parts = path.split("/");
	return parts.length > 1 ? parts[0] : "";
}

function addTags(target: Set<string>, value: unknown): void {
	if (Array.isArray(value)) {
		for (const item of value) {
			if (typeof item === "string") target.add(item.replace(/^#/, "").toLowerCase());
		}
	} else if (typeof value === "string") {
		for (const item of value.split(/[,\s]+/)) {
			if (item) target.add(item.replace(/^#/, "").toLowerCase());
		}
	}
}

function isProject(app: App, file: TFile): boolean {
	const dirs = file.path.toLowerCase().split("/").slice(0, -1);
	if (dirs.some((d) => PROJECT_FOLDERS.has(d))) return true;

	const cache = app.metadataCache.getFileCache(file);
	const tags = new Set<string>();
	if (cache?.tags) {
		for (const t of cache.tags) tags.add(t.tag.replace(/^#/, "").toLowerCase());
	}
	addTags(tags, cache?.frontmatter?.tags);
	addTags(tags, cache?.frontmatter?.tag);
	for (const tag of tags) {
		if (PROJECT_TAGS.has(tag.split("/")[0])) return true;
	}

	const type: unknown = cache?.frontmatter?.type ?? cache?.frontmatter?.kind;
	return typeof type === "string" && type.toLowerCase() === "project";
}

/**
 * Builds a compact picture of the vault: at most `maxNodes` nodes,
 * ranked by link degree and recency, plus the links between them.
 */
export function buildGraph(
	app: App,
	maxNodes: number,
	includeTags = true,
	colorMode: NodeColorMode = "folder",
): VaultGraph {
	const files = app.vault.getMarkdownFiles();
	const resolved = app.metadataCache.resolvedLinks;

	let totalProjects = 0;
	const allTags = new Set<string>();
	const tagNotes = new Map<string, string[]>();
	for (const file of files) {
		if (isProject(app, file)) totalProjects++;
		const cache = app.metadataCache.getFileCache(file);
		const tags = new Set<string>();
		if (cache?.tags) {
			for (const tag of cache.tags) tags.add(tag.tag.replace(/^#/, "").toLowerCase());
		}
		addTags(tags, cache?.frontmatter?.tags);
		addTags(tags, cache?.frontmatter?.tag);
		for (const tag of tags) {
			allTags.add(tag);
			let list = tagNotes.get(tag);
			if (!list) {
				list = [];
				tagNotes.set(tag, list);
			}
			list.push(file.path);
		}
	}

	const degree = new Map<string, number>();
	let totalLinks = 0;
	for (const [source, targets] of Object.entries(resolved)) {
		for (const [target, count] of Object.entries(targets)) {
			degree.set(source, (degree.get(source) ?? 0) + count);
			degree.set(target, (degree.get(target) ?? 0) + count);
			totalLinks++;
		}
	}

	const ranked = [...files].sort((a, b) => {
		const da = degree.get(a.path) ?? 0;
		const db = degree.get(b.path) ?? 0;
		if (db !== da) return db - da;
		return b.stat.mtime - a.stat.mtime;
	});

	const limit = Math.max(1, Math.floor(maxNodes));
	const chosen = ranked.slice(0, limit);

	const index = new Map<string, number>();
	chosen.forEach((f, i) => index.set(f.path, i));

	const latestMtime = files.reduce((max, f) => Math.max(max, f.stat.mtime), 0);
	const nodes: GraphNode[] = chosen.map((file) => {
		const folder = topFolder(file.path);
		const project = isProject(app, file);
		const deg = degree.get(file.path) ?? 0;
		const ageDays = Math.max(0, (latestMtime - file.stat.mtime) / 86_400_000);
		const recency = Math.max(0, Math.min(1, 1 - ageDays / 45));
		const cache = app.metadataCache.getFileCache(file);
		const nodeTags = new Set<string>();
		if (cache?.tags) {
			for (const tag of cache.tags) nodeTags.add(tag.tag.replace(/^#/, "").toLowerCase());
		}
		addTags(nodeTags, cache?.frontmatter?.tags);
		addTags(nodeTags, cache?.frontmatter?.tag);

		let celestialType: CelestialType;
		let size: number;
		if (project) {
			celestialType = "gas_giant";
			size = 0.36 + Math.min(0.32, Math.log2(1 + deg) * 0.075) + recency * 0.05;
		} else if (deg >= 10) {
			celestialType = "star";
			size = 0.42 + Math.min(0.42, Math.log2(1 + deg) * 0.085) + recency * 0.06;
		} else if (deg >= 4) {
			celestialType = "gas_giant";
			size = 0.3 + Math.min(0.24, Math.log2(1 + deg) * 0.06) + recency * 0.04;
		} else if (deg >= 2) {
			celestialType = "planet";
			size = 0.22 + Math.min(0.18, Math.log2(1 + deg) * 0.05) + recency * 0.03;
		} else {
			celestialType = "asteroid";
			size = 0.14 + recency * 0.03;
		}
		const color = nodeColor(colorMode, project, folder, celestialType, recency);

		return {
			path: file.path,
			title: file.basename,
			kind: project ? "project" : "note",
			celestialType,
			folder: folder || "·",
			degree: deg,
			recency,
			color,
			size,
			tags: [...nodeTags].sort(),
			x: 0,
			y: 0,
			z: 0,
		};
	});

	const eligibleTags = includeTags
		? [...tagNotes.entries()]
				.filter(([_, paths]) => paths.length >= 2)
				.sort((a, b) => b[1].length - a[1].length)
				.slice(0, 30)
		: [];

	for (const [tag, paths] of eligibleTags) {
		const tagIndex = nodes.length;
		const tagDegree = paths.length;
		index.set(`tag:${tag}`, tagIndex);
		const tagSize = 0.48 + Math.min(0.75, Math.log2(1 + tagDegree) * 0.14);
		nodes.push({
			path: `tag:${tag}`,
			title: `#${tag}`,
			kind: "tag",
			celestialType: "star",
			folder: "tags",
			degree: tagDegree,
			recency: 0.85,
			color: hueToHex(hashHue(tag), 0.95, 0.68),
			size: tagSize,
			tags: [tag],
			x: 0,
			y: 0,
			z: 0,
		});
	}

	const links: GraphLink[] = [];
	const seen = new Set<string>();
	for (const [source, targets] of Object.entries(resolved)) {
		const si = index.get(source);
		if (si === undefined) continue;
		for (const target of Object.keys(targets)) {
			const ti = index.get(target);
			if (ti === undefined || ti === si) continue;
			const key = si < ti ? `${si}:${ti}` : `${ti}:${si}`;
			if (seen.has(key)) continue;
			seen.add(key);
			links.push({ source: si, target: ti });
		}
	}

	if (includeTags) {
		for (const [tag, paths] of eligibleTags) {
			const ti = index.get(`tag:${tag}`);
			if (ti === undefined) continue;
			for (const p of paths) {
				const fi = index.get(p);
				if (fi === undefined) continue;
				const key = fi < ti ? `${fi}:${ti}` : `${ti}:${fi}`;
				if (seen.has(key)) continue;
				seen.add(key);
				links.push({ source: fi, target: ti });
			}
		}
	}

	const folderCounts = new Map<string, number>();
	for (const node of nodes) {
		if (node.folder === "·") continue;
		folderCounts.set(node.folder, (folderCounts.get(node.folder) ?? 0) + 1);
	}
	const folders: FolderInfo[] = [...folderCounts.entries()]
		.map(([name, count]) => ({ name, count, color: hueToHex(hashHue(name), 0.7, 0.66) }))
		.sort((a, b) => b.count - a.count)
		.slice(0, 6);

	const topHubs = nodes
		.filter((n) => n.degree > 0 && n.kind !== "tag")
		.slice(0, 8)
		.map((n) => ({ title: n.title, path: n.path, degree: n.degree }));

	return {
		nodes,
		links,
		totalNotes: files.length,
		totalProjects,
		totalLinks,
		totalTags: allTags.size,
		folders,
		topHubs,
	};
}

export interface GraphFilter {
	/** Folder paths to keep (empty = all folders). */
	folders: Set<string>;
	/** Tag names (without #) to keep (empty = all tags). */
	tags: Set<string>;
	/** Celestial body types to keep (empty = all types). */
	types: Set<CelestialType>;
	/** "include" keeps only matching nodes; "exclude" removes matching nodes. */
	mode: "include" | "exclude";
	/** Free-text search over title, path and tags. */
	search: string;
	/** Hide notes that have no links at all. */
	hideOrphans: boolean;
	/** When set, only these node paths (a local-graph neighborhood) are kept. */
	local: Set<string> | null;
}

function nodeMatches(node: GraphNode, f: GraphFilter): boolean {
	if (f.local && !f.local.has(node.path)) return false;
	if (f.hideOrphans && node.kind !== "tag" && node.degree === 0) return false;

	const query = f.search.trim().toLowerCase();
	if (query) {
		const haystack = `${node.title}\n${node.path}\n${node.tags.join(" ")}`.toLowerCase();
		if (!haystack.includes(query)) return false;
	}

	const folderMatch = f.folders.size === 0 || f.folders.has(node.folder);
	const typeMatch = f.types.size === 0 || f.types.has(node.celestialType);
	const tagMatch = f.tags.size === 0 || node.tags.some((tag) => f.tags.has(tag));

	if (f.mode === "include") {
		// Keep the node only if it matches every selected category.
		return folderMatch && typeMatch && tagMatch;
	}

	// Exclude: hide the node if it matches ANY selected category.
	const folderHit = f.folders.size > 0 && f.folders.has(node.folder);
	const typeHit = f.types.size > 0 && f.types.has(node.celestialType);
	const tagHit = f.tags.size > 0 && node.tags.some((tag) => f.tags.has(tag));
	return !(folderHit || typeHit || tagHit);
}

/** Returns a new VaultGraph with nodes/links filtered by `f`. */
export function filterGraph(graph: VaultGraph, f: GraphFilter): VaultGraph {	const keep = new Set<number>();
	for (let i = 0; i < graph.nodes.length; i++) {
		if (nodeMatches(graph.nodes[i], f)) keep.add(i);
	}
	const index = new Map<number, number>();
	const filteredNodes: GraphNode[] = [];
	for (let i = 0; i < graph.nodes.length; i++) {
		if (keep.has(i)) {
			index.set(i, filteredNodes.length);
			filteredNodes.push(graph.nodes[i]);
		}
	}
	const filteredLinks: GraphLink[] = [];
	for (const link of graph.links) {
		if (keep.has(link.source) && keep.has(link.target)) {
			filteredLinks.push({
				source: index.get(link.source)!,
				target: index.get(link.target)!,
			});
		}
	}
	return {
		...graph,
		nodes: filteredNodes,
		links: filteredLinks,
	};
}

/**
 * Paths of every node within `depth` hops of `rootPath`, following links in
 * both directions. Returns null when the root is not in the graph.
 */
export function localNeighborhood(graph: VaultGraph, rootPath: string, depth: number): Set<string> | null {
	const rootIndex = graph.nodes.findIndex((n) => n.path === rootPath);
	if (rootIndex < 0) return null;

	const adjacency = new Map<number, number[]>();
	const push = (from: number, to: number): void => {
		const list = adjacency.get(from);
		if (list) list.push(to);
		else adjacency.set(from, [to]);
	};
	for (const link of graph.links) {
		push(link.source, link.target);
		push(link.target, link.source);
	}

	const keep = new Set<string>([graph.nodes[rootIndex].path]);
	const seen = new Set<number>([rootIndex]);
	let frontier = [rootIndex];
	const limit = Math.max(0, Math.floor(depth));
	for (let d = 0; d < limit; d++) {
		const next: number[] = [];
		for (const i of frontier) {
			for (const j of adjacency.get(i) ?? []) {
				if (seen.has(j)) continue;
				seen.add(j);
				next.push(j);
				keep.add(graph.nodes[j].path);
			}
		}
		frontier = next;
	}
	return keep;
}
