import { ItemView, Menu, TFile, WorkspaceLeaf } from "obsidian";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import type NoteGalaxyPlugin from "../main";
import { buildGraph, VaultGraph, filterGraph, GraphFilter, localNeighborhood } from "../data/graph";
import { layout3d } from "../data/layout";
import { BlackHole } from "../scene/blackhole";
import { NoteCloud } from "../scene/notes";
import { InfallEffect } from "../scene/infall";
import { QuasarJets } from "../scene/jets";
import { PulseCloud } from "../scene/pulses";
import { Dashboard, iconButton } from "../ui/dashboard";
import { loadVaultQuotes } from "../ui/quotes";
import { t } from "../i18n";
import type { CelestialType } from "../data/graph";

export const VIEW_TYPE = "note-galaxy-view";

export function relativeTime(timestamp: number): string {
	const s = t();
	const diff = Date.now() - timestamp;
	const minutes = Math.floor(diff / 60_000);
	if (minutes < 1) return s.whenJustNow;
	if (minutes < 60) return s.whenMinutes(minutes);
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return s.whenHours(hours);
	const days = Math.floor(hours / 24);
	if (days < 30) return s.whenDays(days);
	return s.whenMonths(Math.floor(days / 30));
}

export class NoteGalaxyView extends ItemView {
	private readonly plugin: NoteGalaxyPlugin;

	private root!: HTMLDivElement;
	private canvas!: HTMLCanvasElement;
	private labelLayer!: HTMLDivElement;
	private hoverEl!: HTMLDivElement;

	private renderer!: THREE.WebGLRenderer;
	private composer!: EffectComposer;
	private bloom!: UnrealBloomPass;
	private scene!: THREE.Scene;
	private camera!: THREE.PerspectiveCamera;
	private controls!: OrbitControls;
	private blackhole!: BlackHole;
	private notes: NoteCloud | null = null;
	private pulses: PulseCloud | null = null;
	private jets: QuasarJets | null = null;
	private infall: InfallEffect | null = null;
	private infallPath: string | null = null;
	private noticeEl: HTMLDivElement | null = null;
	private quality = 1;
	private hubIndex = -1;

	private readonly handleContextLost = (event: Event): void => {
		event.preventDefault();
		window.cancelAnimationFrame(this.raf);
		this.root?.addClass("is-context-lost");
	};

	private readonly handleContextRestored = (): void => {
		this.restoreContext();
	};
	private frameAvg = 0;
	private framesSinceCheck = 0;

	private dashboard!: Dashboard;
	private labels: { index: number; el: HTMLDivElement }[] = [];
	private toolbarButtons: { el: HTMLButtonElement; title: () => string }[] = [];
	private activeFolder: string | null = null;
	private lastGraph: VaultGraph | null = null;
	private lastBuildKey = "";

	// Filter state (live on the graph view)
	private filterPanel: HTMLDivElement | null = null;
	private filterChipContainer: HTMLDivElement | null = null;
	private filterFolders = new Set<string>();
	private filterTags = new Set<string>();
	private filterTypes = new Set<CelestialType>();
	private filterVisible = false;
	private filterSearch = "";
	private hideOrphans = false;
	private searchInput: HTMLInputElement | null = null;
	private searchCountEl: HTMLSpanElement | null = null;
	private searchMatchIndex = -1;
	private searchTimer = 0;

	// Local graph (neighborhood of one note)
	private localRootPath: string | null = null;
	private localDepth = 1;
	private localBadgeEl: HTMLDivElement | null = null;

	// Smooth camera fly-to
	private fly: {
		fromTarget: THREE.Vector3;
		toTarget: THREE.Vector3;
		fromPos: THREE.Vector3;
		toPos: THREE.Vector3;
		t: number;
	} | null = null;

	// Changelog modal
	private changelogEl: HTMLDivElement | null = null;

	private readonly clock = new THREE.Clock();
	private readonly raycaster = new THREE.Raycaster();
	private readonly pointer = new THREE.Vector2();
	private readonly tmpVec = new THREE.Vector3();
	private readonly tmpNdc = new THREE.Vector3();

	private time = 0;
	private raf = 0;
	private lastRaycast = 0;
	private rebuildTimer = 0;
	private downPoint: { x: number; y: number } | null = null;
	private resizeObserver: ResizeObserver | null = null;

	constructor(leaf: WorkspaceLeaf, plugin: NoteGalaxyPlugin) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType(): string {
		return VIEW_TYPE;
	}

	getDisplayText(): string {
		return t().viewTitle;
	}

	getIcon(): string {
		return "orbit";
	}

	async onOpen(): Promise<void> {
		this.plugin.refreshLanguage();
		this.contentEl.empty();
		this.contentEl.addClass("ng-host");

		this.root = this.contentEl.createDiv({ cls: "ng-root" });

		this.canvas = this.root.createEl("canvas", { cls: "ng-canvas" });
		this.canvas.setAttribute("tabindex", "0");

		this.labelLayer = this.root.createDiv({ cls: "ng-labels" });

		this.hoverEl = this.labelLayer.createDiv({ cls: "ng-label ng-label-hover is-hidden" });

		this.noticeEl = this.root.createDiv({ cls: "ng-notice", text: t().contextLost });

		this.dashboard = new Dashboard(this.root, {
			onOpenNote: (path) => this.openNote(path),
			onRefresh: () => this.rebuild(),
			onReset: () => this.resetView(),
			onToggle: () => this.toggleDashboard(),
			onFolder: (folder) => {
				this.activeFolder = folder;
				this.notes?.setFolderFilter(folder);
			},
		});
		this.dashboard.setVisible(this.plugin.settings.showDashboard);
		this.dashboard.setPosition(this.plugin.settings.dashboardPosition);

		this.buildToolbar();
		this.buildFilterPanel();
		this.buildLocalBadge();
		this.initScene();
		this.rebuild();
		this.showChangelogIfNeeded();
		this.attachEvents();
		this.startLoop();
	}

	private initScene(): void {
		const renderer = new THREE.WebGLRenderer({
			canvas: this.canvas,
			antialias: true,
			powerPreference: "high-performance",
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.0;
		renderer.setClearColor(0x03040a, 1);
		this.renderer = renderer;

		this.scene = new THREE.Scene();
		this.camera = new THREE.PerspectiveCamera(this.plugin.settings.cameraFov, 1, 0.1, 600);
		this.camera.position.set(6, 30, 68);

		this.controls = new OrbitControls(this.camera, this.canvas);
		this.controls.enableDamping = true;
		this.controls.dampingFactor = 0.06;
		this.controls.enablePan = false;
		this.controls.rotateSpeed = 0.55;
		this.controls.zoomSpeed = 0.7;
		this.controls.minDistance = 9;
		this.controls.maxDistance = 130;
		this.controls.autoRotate = this.plugin.settings.autoRotate;
		this.controls.autoRotateSpeed = this.plugin.settings.autoRotateSpeed;
		this.controls.target.set(0, 0, 0);

		this.blackhole = new BlackHole(this.plugin.settings.coreTheme);
		this.blackhole.setTilt(this.plugin.settings.coreTilt);
		this.blackhole.setStarDensity(this.plugin.settings.starDensity);
		this.blackhole.setExtras(this.plugin.settings.coreExtras);
		this.scene.add(this.blackhole.group);

		this.jets = new QuasarJets();
		this.scene.add(this.jets.group);

		this.composer = new EffectComposer(renderer);
		this.composer.addPass(new RenderPass(this.scene, this.camera));
		this.bloom = new UnrealBloomPass(
			new THREE.Vector2(1, 1),
			this.plugin.settings.bloom,
			this.plugin.settings.bloomRadius,
			0.62,
		);
		this.composer.addPass(this.bloom);
		this.composer.addPass(new OutputPass());

		this.resize();
	}

	private buildToolbar(): void {
		const toolbar = this.root.createDiv({ cls: "ng-toolbar" });
		const tools: [string, () => string, () => void][] = [
			["refresh-cw", () => t().toolbarRebuild, () => this.rebuild()],
			["crosshair", () => t().toolbarReset, () => this.resetView()],
			[
				"sun",
				() => (this.notes && this.notes.getFocalNode() >= 0 ? t().actionResetCenter : t().actionMakeCenter),
				() => this.toggleFocalHovered(),
			],
			["layout-dashboard", () => t().commandOpenDashboard, () => void this.plugin.activateDashboardView()],
			["filter", () => t().filterTitle, () => this.toggleFilterPanel()],
		];
		for (const [icon, title, action] of tools) {
			const button = iconButton(icon, title(), action);
			this.toolbarButtons.push({ el: button, title });
			toolbar.appendChild(button);
		}
	}

	private buildFilterPanel(): void {
		const s = t();
		this.filterPanel = this.root.createDiv({ cls: "ng-filter-panel is-hidden" });

		const header = this.filterPanel.createDiv({ cls: "ng-filter-header" });
		header.createSpan({ cls: "ng-filter-title", text: s.filterTitle });

		const resetBtn = header.createEl("button", { cls: "ng-filter-reset", text: s.filterReset });
		resetBtn.addEventListener("click", () => this.clearFilters());

		this.searchInput = this.filterPanel.createEl("input", {
			cls: "ng-filter-search",
			attr: { type: "search", placeholder: s.filterSearchPlaceholder, spellcheck: "false" },
		});
		this.searchInput.value = this.filterSearch;
		this.searchInput.addEventListener("input", () => {
			const value = this.searchInput?.value ?? "";
			if (this.searchTimer) window.clearTimeout(this.searchTimer);
			this.searchTimer = window.setTimeout(() => {
				this.searchTimer = 0;
				this.filterSearch = value;
				this.searchMatchIndex = -1;
				this.applyFilters();
				this.updateSearchCount();
			}, 180);
		});
		this.searchInput.addEventListener("keydown", (event) => {
			if (event.key === "Enter") {
				event.preventDefault();
				this.focusNextSearchMatch();
			}
		});
		this.searchCountEl = this.filterPanel.createSpan({ cls: "ng-filter-search-count" });

		const modeRow = this.filterPanel.createDiv({ cls: "ng-filter-row" });
		modeRow.createSpan({ cls: "ng-filter-label", text: s.filterMode });
		const modeBtn = modeRow.createEl("button", { cls: "ng-chip ng-chip-toggle" });
		const refreshModeBtn = (): void => {
			const inc = this.plugin.settings.filterMode === "include";
			modeBtn.textContent = inc ? s.filterModeInclude : s.filterModeExclude;
			modeBtn.classList.toggle("is-active", !inc);
		};
		refreshModeBtn();
		modeBtn.addEventListener("click", () => {
			const next = this.plugin.settings.filterMode === "include" ? "exclude" : "include";
			this.plugin.settings.filterMode = next;
			void this.plugin.saveSettings();
			refreshModeBtn();
			this.applyFilters();
		});

		const orphanBtn = modeRow.createEl("button", { cls: "ng-chip ng-chip-toggle", text: s.filterOrphans });
		orphanBtn.classList.toggle("is-active", this.hideOrphans);
		orphanBtn.addEventListener("click", () => {
			this.hideOrphans = !this.hideOrphans;
			orphanBtn.classList.toggle("is-active", this.hideOrphans);
			this.applyFilters();
		});

		this.filterChipContainer = this.filterPanel.createDiv({ cls: "ng-filter-chips" });

		this.root.appendChild(this.filterPanel);
		this.filterPanel.classList.toggle("is-hidden", !this.plugin.settings.showFilterPanel);
	}

	private toggleFilterPanel(): void {
		this.filterVisible = !this.filterVisible;
		if (this.filterPanel) {
			this.filterPanel.classList.toggle("is-hidden", !this.filterVisible);
		}
		if (this.filterVisible && this.lastGraph) {
			this.updateFilterPanel(this.lastGraph);
		}
	}

	private clearFilters(): void {
		this.filterFolders.clear();
		this.filterTags.clear();
		this.filterTypes.clear();
		this.filterSearch = "";
		this.hideOrphans = false;
		if (this.searchInput) this.searchInput.value = "";
		if (this.filterPanel) {
			for (const chip of Array.from(this.filterPanel.querySelectorAll(".ng-chip-toggle"))) {
				if (chip.textContent === t().filterOrphans) chip.classList.remove("is-active");
			}
		}
		this.applyFilters();
		this.updateFilterPanel(this.lastGraph);
	}

	private buildLocalBadge(): void {
		this.localBadgeEl = this.root.createDiv({ cls: "ng-local-badge is-hidden" });
	}

	private updateLocalBadge(): void {
		const el = this.localBadgeEl;
		if (!el) return;
		if (!this.localRootPath) {
			el.addClass("is-hidden");
			el.empty();
			return;
		}
		el.removeClass("is-hidden");
		el.empty();
		const s = t();
		const node = this.lastGraph?.nodes.find((n) => n.path === this.localRootPath);
		el.createSpan({ cls: "ng-local-title", text: `${s.localGraphLabel}: ${node?.title ?? this.localRootPath}` });
		const minus = el.createEl("button", { cls: "ng-local-btn", text: "−" });
		minus.setAttribute("aria-label", "-");
		minus.addEventListener("click", () => this.setLocalDepth(this.localDepth - 1));
		el.createSpan({ cls: "ng-local-depth", text: `${s.localGraphDepth} ${this.localDepth}` });
		const plus = el.createEl("button", { cls: "ng-local-btn", text: "+" });
		plus.setAttribute("aria-label", "+");
		plus.addEventListener("click", () => this.setLocalDepth(this.localDepth + 1));
		const exit = el.createEl("button", { cls: "ng-local-exit", text: s.localGraphExit });
		exit.addEventListener("click", () => this.exitLocalGraph());
	}

	private enterLocalGraph(path: string): void {
		this.localRootPath = path;
		this.localDepth = 1;
		this.applyFilters();
		this.updateLocalBadge();
	}

	private exitLocalGraph(): void {
		this.localRootPath = null;
		this.applyFilters();
		this.updateLocalBadge();
	}

	private setLocalDepth(depth: number): void {
		this.localDepth = Math.max(0, Math.min(4, Math.round(depth)));
		this.applyFilters();
		this.updateLocalBadge();
	}

	/** BFS neighborhood of the local root over the full graph, or null when off. */
	private computeLocalPaths(): Set<string> | null {
		if (!this.localRootPath || !this.lastGraph) return null;
		return localNeighborhood(this.lastGraph, this.localRootPath, this.localDepth);
	}

	/** Enter on the search field: jump to the next match with a camera flight. */
	private focusNextSearchMatch(): void {
		if (!this.notes || !this.filterSearch.trim()) return;
		const count = this.notes.nodes.length;
		if (count === 0) return;
		this.searchMatchIndex = (this.searchMatchIndex + 1) % count;
		this.notes.setHovered(this.searchMatchIndex);
		this.notes.worldPosition(this.searchMatchIndex, this.time, this.tmpVec);
		this.flyTo(this.tmpVec.clone());
		this.updateSearchCount();
	}

	private updateSearchCount(): void {
		if (!this.searchCountEl) return;
		const total = this.notes?.nodes.length ?? 0;
		if (!this.filterSearch || total === 0) {
			this.searchCountEl.textContent = "";
			return;
		}
		const current = this.searchMatchIndex >= 0 ? this.searchMatchIndex + 1 : 0;
		this.searchCountEl.textContent = `${current}/${total}`;
	}

	private flyTo(target: THREE.Vector3): void {
		if (!this.controls) return;
		const fromTarget = this.controls.target.clone();
		const dir = this.camera.position.clone().sub(fromTarget);
		const distance = Math.min(55, Math.max(30, dir.length()));
		dir.normalize().multiplyScalar(distance);
		this.controls.enableDamping = false;
		this.fly = {
			fromTarget,
			toTarget: target.clone(),
			fromPos: this.camera.position.clone(),
			toPos: target.clone().add(dir),
			t: 0,
		};
	}

	private updateFilterPanel(graph: VaultGraph | null): void {
		if (!this.filterChipContainer || !graph) return;
		this.filterChipContainer.empty();
		const s = t();

		const addSection = (title: string, items: { label: string; value: string; count: number }[], set: Set<string>, onToggle: (value: string) => void): void => {
			if (items.length === 0) return;
			const sec = this.filterChipContainer!.createDiv({ cls: "ng-filter-section" });
			sec.createSpan({ cls: "ng-filter-section-title", text: title });
			const chips = sec.createDiv({ cls: "ng-chips" });

			const allBtn = chips.createEl("button", { cls: "ng-chip", text: s.filterAll });
			allBtn.classList.toggle("is-active", set.size === 0);
			allBtn.addEventListener("click", () => {
				set.clear();
				onToggle("");
				this.applyFilters();
				this.updateFilterPanel(graph);
			});
			chips.appendChild(allBtn);

			for (const { label, value, count } of items) {
				const chip = chips.createEl("button", { cls: "ng-chip" });
				const active = set.has(value);
				chip.classList.toggle("is-active", active);
				chip.textContent = label;
				chip.createEl("span", { cls: "ng-chip-count", text: ` (${count})` });
				chip.title = `${label} — ${count}`;
				chip.addEventListener("click", () => {
					if (active) {
						set.delete(value);
					} else {
						set.add(value);
					}
					onToggle(value);
					this.applyFilters();
					this.updateFilterPanel(graph);
				});
				chips.appendChild(chip);
			}
		};

		// Folders
		const folderItems = graph.folders.map((f) => ({ label: f.name, value: f.name, count: f.count }));
		addSection(s.filterFolders, folderItems, this.filterFolders, (v) => {});

		// Types (celestial)
		const typeItems = [
			{ label: s.bodyStar, value: "star", count: graph.nodes.filter((n) => n.celestialType === "star").length },
			{ label: s.bodyGasGiant, value: "gas_giant", count: graph.nodes.filter((n) => n.celestialType === "gas_giant").length },
			{ label: s.bodyPlanet, value: "planet", count: graph.nodes.filter((n) => n.celestialType === "planet").length },
			{ label: s.bodyAsteroid, value: "asteroid", count: graph.nodes.filter((n) => n.celestialType === "asteroid").length },
		].filter((t) => t.count > 0);
		addSection(s.filterTypes, typeItems, this.filterTypes, (v) => {});

		// Tags (from node.tags across all nodes)
		const tagCounts = new Map<string, number>();
		for (const node of graph.nodes) {
			if (node.kind === "tag") continue;
			for (const tag of node.tags) {
				tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
			}
		}
		const tagItems = [...tagCounts.entries()]
			.sort((a, b) => b[1] - a[1])
			.slice(0, 30)
			.map(([tag, count]) => ({ label: `#${tag}`, value: tag, count }));
		addSection(s.filterTags, tagItems, this.filterTags, (v) => {});
	}

	private applyFilters(): void {
		if (!this.lastGraph) return;
		this.searchMatchIndex = -1;
		const f: GraphFilter = {
			folders: this.filterFolders,
			tags: this.filterTags,
			types: this.filterTypes,
			mode: this.plugin.settings.filterMode,
			search: this.filterSearch,
			hideOrphans: this.hideOrphans,
			local: this.computeLocalPaths(),
		};
		const filtered = filterGraph(this.lastGraph, f);

		if (this.notes) {
			this.scene.remove(this.notes.group);
			this.notes.dispose();
			this.notes = null;
		}
		layout3d(filtered.nodes, filtered.links, {
			minRadius: 16,
			maxRadius: 42,
			activityBias: this.plugin.settings.activityLayout ? 1 : 0,
		});

		this.notes = new NoteCloud(
			filtered.nodes,
			filtered.links,
			this.plugin.settings.nodeScale,
			this.plugin.settings.orbitalMotion,
			this.plugin.settings.linkOpacity,
		);
		this.notes.setFolderFilter(this.activeFolder);
		this.scene.add(this.notes.group);

		if (this.pulses) {
			this.scene.remove(this.pulses.group);
			this.pulses.dispose();
			this.pulses = null;
		}
		if (this.plugin.settings.linkPulses) {
			this.pulses = new PulseCloud(filtered.links);
			this.scene.add(this.pulses.group);
		}

		this.updateJets();
		this.buildLabels();
		this.refreshDashboard(filtered);
		this.updateFilterPanel(this.lastGraph);
		this.updateLocalBadge();
		this.updateSearchCount();
	}

	private showChangelogIfNeeded(): void {
		const currentVersion = this.plugin.manifest.version;
		if (this.plugin.settings.lastSeenVersion === currentVersion) return;
		this.showChangelogModal(currentVersion);
	}

	private showChangelogModal(version: string): void {
		const s = t();
		if (this.changelogEl) this.changelogEl.remove();

		const overlay = this.root.createDiv({ cls: "ng-changelog-overlay" });
		this.changelogEl = overlay;

		const card = overlay.createDiv({ cls: "ng-changelog-card" });

		const header = card.createDiv({ cls: "ng-changelog-header" });
		header.createSpan({ cls: "ng-changelog-title", text: s.changelogTitle });
		header.createSpan({ cls: "ng-changelog-version", text: `${s.changelogVersion} ${version}` });

		const closeBtn = header.createEl("button", { cls: "ng-changelog-close", text: "×" });
		closeBtn.title = s.changelogClose;
		closeBtn.setAttribute("aria-label", s.changelogClose);
		closeBtn.addEventListener("click", () => this.closeChangelog());

		const body = card.createDiv({ cls: "ng-changelog-body" });

		for (const line of s.changelogItems) {
			body.createDiv({ cls: "ng-changelog-item", text: line });
		}

		overlay.addEventListener("click", (event) => {
			if (event.target === overlay) this.closeChangelog();
		});

		this.root.appendChild(overlay);
	}

	private closeChangelog(): void {
		if (!this.changelogEl) return;
		this.changelogEl.remove();
		this.changelogEl = null;
		this.plugin.settings.lastSeenVersion = this.plugin.manifest.version;
		void this.plugin.saveSettings();
	}

	private attachEvents(): void {
		this.registerDomEvent(this.canvas, "pointermove", (event) => this.handlePointerMove(event));
		this.registerDomEvent(this.canvas, "pointerdown", (event) => {
			this.canvas.focus();
			this.canvas.classList.add("is-dragging");
			this.downPoint = { x: event.clientX, y: event.clientY };
			if (this.fly) {
				this.fly = null;
				this.controls.enableDamping = true;
			}
		});
		this.registerDomEvent(this.canvas, "pointerup", (event) => this.handlePointerUp(event));
		this.registerDomEvent(this.canvas, "keydown", (event) => this.handleKeyDown(event));
		this.registerDomEvent(this.canvas, "pointerleave", () => {
			this.canvas.classList.remove("is-dragging");
			this.notes?.setHovered(-1);
			this.canvas.toggleClass("is-hover-node", false);
		});
		this.registerDomEvent(this.canvas, "contextmenu", (event) => {
			event.preventDefault();
			const index = this.pickNodeAt(event.clientX, event.clientY);
			if (index < 0) {
				this.resetView();
				return;
			}
			this.showNodeMenu(index, event);
		});

		this.canvas.addEventListener("webglcontextlost", this.handleContextLost);
		this.canvas.addEventListener("webglcontextrestored", this.handleContextRestored);

		this.resizeObserver = new ResizeObserver(() => this.resize());
		this.resizeObserver.observe(this.root);

		this.registerEvent(
			this.app.metadataCache.on("resolved", () => {
				if (this.rebuildTimer) window.clearTimeout(this.rebuildTimer);
				this.rebuildTimer = window.setTimeout(() => {
					this.rebuildTimer = 0;
					this.rebuild();
				}, 2500);
			}),
		);
	}

	private resize(): void {
		if (!this.root) return;
		const width = this.root.clientWidth || 800;
		const height = this.root.clientHeight || 600;
		this.renderer.setSize(width, height, false);
		this.composer.setSize(width, height);
		this.camera.aspect = width / height;
		this.camera.updateProjectionMatrix();
	}

	/** Settings that require a full graph rebuild when changed. */
	private buildKey(): string {
		const s = this.plugin.settings;
		return `${s.colorMode}|${s.maxNodes}|${s.includeTags}|${s.activityLayout}`;
	}

	rebuild(): void {
		if (!this.scene) return;
		const graph = buildGraph(
			this.app,
			this.plugin.settings.maxNodes,
			this.plugin.settings.includeTags,
			this.plugin.settings.colorMode,
		);
		this.lastBuildKey = this.buildKey();
		this.lastGraph = graph;
		if (this.localRootPath && !graph.nodes.some((n) => n.path === this.localRootPath)) {
			this.localRootPath = null;
		}

		// Apply live filters (folders / tags / celestial types / include-exclude mode).
		const f: GraphFilter = {
			folders: this.filterFolders,
			tags: this.filterTags,
			types: this.filterTypes,
			mode: this.plugin.settings.filterMode,
			search: this.filterSearch,
			hideOrphans: this.hideOrphans,
			local: this.computeLocalPaths(),
		};
		const filtered = filterGraph(graph, f);

		layout3d(filtered.nodes, filtered.links, {
			minRadius: 16,
			maxRadius: 42,
			activityBias: this.plugin.settings.activityLayout ? 1 : 0,
		});
		this.hubIndex = -1;
		for (let i = 0; i < filtered.nodes.length; i++) {
			if (this.hubIndex < 0 || filtered.nodes[i].degree > filtered.nodes[this.hubIndex].degree) this.hubIndex = i;
		}

		if (this.notes) {
			this.scene.remove(this.notes.group);
			this.notes.dispose();
			this.notes = null;
		}

		this.notes = new NoteCloud(
			filtered.nodes,
			filtered.links,
			this.plugin.settings.nodeScale,
			this.plugin.settings.orbitalMotion,
			this.plugin.settings.linkOpacity,
		);
		this.notes.setFolderFilter(this.activeFolder);
		this.scene.add(this.notes.group);

		if (this.pulses) {
			this.scene.remove(this.pulses.group);
			this.pulses.dispose();
			this.pulses = null;
		}
		if (this.plugin.settings.linkPulses) {
			this.pulses = new PulseCloud(filtered.links);
			this.scene.add(this.pulses.group);
		}

		this.updateJets();

		this.buildLabels();
		this.refreshDashboard(filtered);
		this.updateFilterPanel(graph);
		this.updateLocalBadge();
	}

	/** The best-connected note powers the quasar; below a few links it stays dark. */
	private updateJets(): void {
		if (!this.jets) return;
		const graph = this.lastGraph;
		if (!this.plugin.settings.quasar || !graph || graph.nodes.length === 0) {
			this.jets.setPower(0);
			this.jets.setFeed(null);
			return;
		}

		let hubIndex = this.hubIndex;
		if (hubIndex < 0 || hubIndex >= graph.nodes.length) hubIndex = 0;
		const hub = graph.nodes[hubIndex];
		if (!hub || hub.degree < 3) {
			this.jets.setPower(0);
			this.jets.setFeed(null);
			return;
		}

		this.jets.setPower(Math.min(1, Math.log2(1 + hub.degree) / 8));
		if (this.notes) {
			this.notes.worldPosition(hubIndex, this.time, this.tmpVec);
			this.jets.setFeed(this.tmpVec);
		} else {
			this.jets.setFeed(new THREE.Vector3(hub.x, hub.y, hub.z));
		}
	}

	private prefersReducedMotion(): boolean {
		return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}

	/**
	 * A lost WebGL context cannot be reused by the old renderer, so every GPU-side
	 * object is dropped and the scene is built again from the same settings.
	 */
	private restoreContext(): void {
		if (!this.root) return;
		window.cancelAnimationFrame(this.raf);
		this.infall?.dispose();
		this.infall = null;
		this.infallPath = null;
		this.jets?.dispose();
		this.jets = null;
		this.notes?.dispose();
		this.notes = null;
		this.controls.dispose();
		this.composer.dispose();
		this.blackhole.dispose();
		this.renderer.dispose();

		this.quality = 1;
		this.initScene();
		this.rebuild();
		this.startLoop();
		this.root.removeClass("is-context-lost");
	}

	private buildLabels(): void {
		for (const item of this.labels) item.el.remove();
		this.labels = [];
		if (!this.notes || !this.plugin.settings.showLabels) return;

		const limit = Math.max(0, Math.floor(this.plugin.settings.labelCount));
		if (limit === 0) return;

		const ranked = this.notes.nodes
			.map((node, index) => ({ index, degree: node.degree }))
			.sort((a, b) => b.degree - a.degree)
			.slice(0, limit);

		for (const { index } of ranked) {
			const label = this.labelLayer.createDiv({ cls: "ng-label", text: this.notes.nodes[index].title });
			this.labels.push({ index, el: label });
		}
	}

	private refreshDashboard(graph: VaultGraph): void {
		const recent = [...this.app.vault.getMarkdownFiles()]
			.sort((a, b) => b.stat.mtime - a.stat.mtime)
			.slice(0, 8)
			.map((file) => ({
				title: file.basename,
				path: file.path,
				when: relativeTime(file.stat.mtime),
			}));

		void loadVaultQuotes(this.app).then((vaultQuotes) => {
			this.dashboard.update({
				userName: this.plugin.settings.userName,
				notes: graph.totalNotes,
				projects: graph.totalProjects,
				links: graph.totalLinks,
				tags: graph.totalTags,
				folders: graph.folders,
				hubs: graph.topHubs,
				recent,
				vaultQuotes,
			});
		});
	}

	/** Steps down to a cheaper frame when the view cannot hold ~30 fps, and back up when it can. */
	private trackFrameRate(delta: number): void {
		if (!this.plugin.settings.adaptiveQuality) {
			if (this.quality !== 1) this.setQuality(1);
			return;
		}
		this.frameAvg = this.frameAvg === 0 ? delta : this.frameAvg * 0.92 + delta * 0.08;
		if (++this.framesSinceCheck < 90) return;
		this.framesSinceCheck = 0;
		if (this.frameAvg > 0.033 && this.quality > 0.5) this.setQuality(0.5);
		else if (this.frameAvg < 0.02 && this.quality < 1) this.setQuality(1);
	}

	private setQuality(level: number): void {
		this.quality = level;
		this.frameAvg = 0;
		this.framesSinceCheck = 0;
		this.renderer.setPixelRatio(level < 1 ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
		this.resize();
	}

	private startLoop(): void {
		this.clock.start();
		const tick = (): void => {
			this.raf = window.requestAnimationFrame(tick);
			const delta = Math.min(this.clock.getDelta(), 0.08);
			if (document.hidden) return;

			this.time += delta;
			this.blackhole.update(this.time, this.plugin.settings.diskSpeed);
			if (this.notes) {
				this.notes.group.rotation.y += delta * this.plugin.settings.orbitSpeed * 0.06;
				this.notes.update(this.time);
				this.notes.group.updateMatrixWorld();
				this.updateLabels();
			}
			if (this.pulses && this.notes) {
				this.pulses.update(delta * this.plugin.settings.pulseSpeed, this.notes);
			}
			if (this.infall) {
				this.infall.update(delta);
				if (this.infall.takeArrive() && this.infallPath) this.openNote(this.infallPath);
				if (this.infall.finished) {
					this.notes?.group.remove(this.infall.group);
					this.infall.dispose();
					this.infall = null;
					this.infallPath = null;
					this.notes?.setFallingNode(-1);
				}
			}
			if (this.jets) {
				this.jets.update(this.time);
				if (this.plugin.settings.quasar && this.notes && this.lastGraph) {
					this.updateJets();
				}
			}
			this.bloom.strength =
				this.plugin.settings.bloom * this.quality + (this.infall ? this.infall.bloomBoost * 0.15 : 0);
			this.bloom.enabled = this.quality >= 1 && this.bloom.strength > 0.01;
			this.trackFrameRate(delta);
			if (this.fly) {
				this.fly.t = Math.min(1, this.fly.t + delta / 0.7);
				const ease = 1 - Math.pow(1 - this.fly.t, 3);
				this.controls.target.lerpVectors(this.fly.fromTarget, this.fly.toTarget, ease);
				this.camera.position.lerpVectors(this.fly.fromPos, this.fly.toPos, ease);
				if (this.fly.t >= 1) {
					this.fly = null;
					this.controls.enableDamping = true;
				}
			}
			this.controls.update();
			this.composer.render();
		};
		this.raf = window.requestAnimationFrame(tick);
	}

	private updateLabels(): void {
		if (!this.notes) return;
		const width = this.canvas.clientWidth;
		const height = this.canvas.clientHeight;
		if (width === 0 || height === 0) return;
		const cameraPosition = this.camera.position;

		for (const item of this.labels) {
			const world = this.notes.worldPosition(item.index, this.time, this.tmpVec);
			const distance = world.distanceTo(cameraPosition);
			const ndc = this.tmpNdc.copy(world).project(this.camera);
			if (ndc.z > 1 || ndc.z < -1 || distance > 90) {
				item.el.setCssStyles({ opacity: "0" });
				continue;
			}
			const x = (ndc.x * 0.5 + 0.5) * width;
			const y = (-ndc.y * 0.5 + 0.5) * height;
			item.el.setCssStyles({
				transform: `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
				opacity: String(Math.max(0.18, Math.min(0.95, 1.3 - distance / 85))),
			});
		}

		const hovered = this.notes.getHovered();
		if (hovered < 0) {
			this.hoverEl.addClass("is-hidden");
			return;
		}
		const world = this.notes.worldPosition(hovered, this.time, this.tmpVec);
		const ndc = this.tmpNdc.copy(world).project(this.camera);
		if (ndc.z > 1 || ndc.z < -1) {
			this.hoverEl.addClass("is-hidden");
			return;
		}
		const x = (ndc.x * 0.5 + 0.5) * width;
		const y = (-ndc.y * 0.5 + 0.5) * height;
		this.hoverEl.textContent = this.notes.nodes[hovered].title;
		this.hoverEl.setCssStyles({
			transform: `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
		});
		this.hoverEl.removeClass("is-hidden");
	}

	private handleKeyDown(event: KeyboardEvent): void {
		if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
		const key = event.key;

		if (key === "Escape") {
			if (this.changelogEl) {
				this.closeChangelog();
				event.preventDefault();
				return;
			}
			if (this.filterSearch || (this.searchInput && this.searchInput.value)) {
				if (this.searchInput) this.searchInput.value = "";
				this.filterSearch = "";
				this.applyFilters();
				event.preventDefault();
				return;
			}
			if (this.filterVisible) {
				this.toggleFilterPanel();
				event.preventDefault();
			}
			return;
		}

		if (key === "/") {
			event.preventDefault();
			if (!this.filterVisible) this.toggleFilterPanel();
			this.searchInput?.focus();
			this.searchInput?.select();
			return;
		}

		const lower = key.toLowerCase();
		if (lower === "r") {
			event.preventDefault();
			this.rebuild();
		} else if (lower === "f") {
			event.preventDefault();
			this.resetView();
		}
	}

	private handlePointerMove(event: PointerEvent): void {
		const now = performance.now();
		if (now - this.lastRaycast < 45) return;
		this.lastRaycast = now;
		if (!this.notes) return;

		const rect = this.canvas.getBoundingClientRect();
		this.pointer.set(
			((event.clientX - rect.left) / rect.width) * 2 - 1,
			-((event.clientY - rect.top) / rect.height) * 2 + 1,
		);
		this.raycaster.setFromCamera(this.pointer, this.camera);
		const hits = this.raycaster.intersectObject(this.notes.mesh, false);
		const instanceId = hits.length > 0 ? hits[0].instanceId : undefined;
		const hovered = typeof instanceId === "number" ? instanceId : -1;
		this.notes.setHovered(hovered);
		this.canvas.toggleClass("is-hover-node", hovered >= 0);
	}

	private handlePointerUp(event: PointerEvent): void {
		const start = this.downPoint;
		this.canvas.classList.remove("is-dragging");
		this.downPoint = null;
		if (!start || !this.notes) return;
		if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return;

		const hit = this.pickNodeAt(event.clientX, event.clientY);
		const targetId = hit >= 0 ? hit : this.notes.getHovered();

		if (targetId < 0) return;
		const node = this.notes.nodes[targetId];
		if (!node) return;

		if (node.kind === "tag") {
			this.focusNode(node.path);
			return;
		}

		if (this.plugin.settings.transition && !this.prefersReducedMotion() && !this.infall) {
			const pos = this.notes.localPosition(targetId, this.tmpVec);
			this.notes.setFallingNode(targetId);
			this.infall = new InfallEffect(
				{ position: pos.clone(), color: node.color },
				this.plugin.settings.transitionDuration,
			);
			this.notes.group.add(this.infall.group);
			this.infallPath = node.path;
			return;
		}
		this.openNote(node.path);
	}

	private openNote(path: string): void {
		const file = this.app.vault.getAbstractFileByPath(path);
		if (file instanceof TFile) void this.app.workspace.getLeaf(false).openFile(file);
	}

	private openNoteInNewTab(path: string): void {
		const file = this.app.vault.getAbstractFileByPath(path);
		if (file instanceof TFile) void this.app.workspace.getLeaf(true).openFile(file);
	}

	private pickNodeAt(clientX: number, clientY: number): number {
		if (!this.notes) return -1;
		const rect = this.canvas.getBoundingClientRect();
		this.pointer.set(
			((clientX - rect.left) / rect.width) * 2 - 1,
			-((clientY - rect.top) / rect.height) * 2 + 1,
		);
		this.raycaster.setFromCamera(this.pointer, this.camera);
		const hits = this.raycaster.intersectObject(this.notes.mesh, false);
		return hits.length > 0 && typeof hits[0].instanceId === "number" ? hits[0].instanceId : -1;
	}

	private toggleFocalNode(index: number): void {
		if (!this.notes) return;
		if (this.notes.getFocalNode() === index) {
			this.resetView();
			return;
		}
		this.notes.setFocalNode(index);
		this.controls.target.set(0, 0, 0);
		this.controls.update();
	}

	private showNodeMenu(index: number, event: MouseEvent): void {
		const node = this.notes?.nodes[index];
		if (!node) return;
		const s = t();
		const menu = new Menu();

		if (node.kind !== "tag") {
			menu.addItem((item) =>
				item
					.setTitle(s.menuOpen)
					.setIcon("file-text")
					.onClick(() => this.openNote(node.path)),
			);
			menu.addItem((item) =>
				item
					.setTitle(s.menuOpenNewTab)
					.setIcon("file-plus")
					.onClick(() => this.openNoteInNewTab(node.path)),
			);
			menu.addSeparator();
			const isCenter = this.notes?.getFocalNode() === index;
			menu.addItem((item) =>
				item
					.setTitle(isCenter ? s.actionResetCenter : s.actionMakeCenter)
					.setIcon("sun")
					.onClick(() => this.toggleFocalNode(index)),
			);
			menu.addItem((item) =>
				item
					.setTitle(s.menuLocalGraph)
					.setIcon("git-fork")
					.onClick(() => this.enterLocalGraph(node.path)),
			);
		}
		menu.addSeparator();
		menu.addItem((item) =>
			item
				.setTitle(s.menuCopyLink)
				.setIcon("link")
				.onClick(() => {
					const text = node.kind === "tag" ? `#${node.tags[0] ?? node.title.replace(/^#/, "")}` : `[[${node.title}]]`;
					void navigator.clipboard.writeText(text);
				}),
		);
		if (node.kind !== "tag") {
			menu.addItem((item) =>
				item
					.setTitle(s.menuCopyPath)
					.setIcon("copy")
					.onClick(() => {
						void navigator.clipboard.writeText(node.path);
					}),
			);
		}

		menu.showAtMouseEvent(event);
	}

	resetView(): void {
		this.fly = null;
		if (this.controls) this.controls.enableDamping = true;
		this.notes?.setFocalNode(-1);
		this.notes?.setFallingNode(-1);
		if (this.infall) {
			this.notes?.group.remove(this.infall.group);
			this.infall.dispose();
			this.infall = null;
			this.infallPath = null;
		}
		this.camera.position.set(6, 30, 68);
		this.controls.target.set(0, 0, 0);
		this.controls.update();
	}

	setActiveFolder(folder: string | null): void {
		this.activeFolder = folder;
		this.notes?.setFolderFilter(folder);
	}

	focusNode(path: string): void {
		if (!this.notes) return;
		const index = this.notes.nodes.findIndex((n) => n.path === path);
		if (index < 0) return;
		this.notes.setHovered(index);
		this.notes.worldPosition(index, this.time, this.tmpVec);
		this.controls.target.copy(this.tmpVec);
		this.controls.update();
	}

	toggleFocalHovered(): void {
		if (!this.notes) return;
		const current = this.notes.getFocalNode();
		if (current >= 0) {
			this.resetView();
			return;
		}
		const hovered = this.notes.getHovered();
		if (hovered >= 0) {
			this.notes.setFocalNode(hovered);
			this.controls.target.set(0, 0, 0);
			this.controls.update();
		}
	}

	private toggleDashboard(): void {
		const visible = !this.dashboard.isVisible();
		this.dashboard.setVisible(visible);
		this.plugin.settings.showDashboard = visible;
		void this.plugin.saveSettings();
	}

	applySettings(): void {
		if (!this.root) return;
		const s = this.plugin.settings;
		this.blackhole?.setTheme(s.coreTheme);
		this.blackhole?.setTilt(s.coreTilt);
		this.blackhole?.setStarDensity(s.starDensity);
		this.blackhole?.setExtras(s.coreExtras);
		if (this.camera) {
			this.camera.fov = s.cameraFov;
			this.camera.updateProjectionMatrix();
		}
		if (this.controls) {
			this.controls.autoRotate = s.autoRotate;
			this.controls.autoRotateSpeed = s.autoRotateSpeed;
		}
		if (this.bloom) {
			this.bloom.strength = s.bloom * this.quality;
			this.bloom.radius = s.bloomRadius;
			this.bloom.enabled = this.quality >= 1 && this.bloom.strength > 0.01;
		}
		if (this.notes) {
			this.notes.setNodeScale(s.nodeScale);
			this.notes.setLinkOpacity(s.linkOpacity);
			this.notes.orbitalMotion = s.orbitalMotion;
		}
		if (this.pulses) {
			this.pulses.group.visible = s.linkPulses;
		}
		this.dashboard.setVisible(s.showDashboard);
		this.dashboard.setPosition(s.dashboardPosition);
		this.dashboard.relocalize();
		if (this.filterPanel) {
			this.filterPanel.classList.toggle("is-hidden", !s.showFilterPanel || !this.filterVisible);
		}
		if (this.noticeEl) this.noticeEl.textContent = t().contextLost;
		if (this.lastGraph) this.refreshDashboard(this.lastGraph);
		this.updateJets();
		if (this.scene && this.lastBuildKey !== this.buildKey()) this.rebuild();

		for (const item of this.toolbarButtons) {
			const label = item.title();
			item.el.title = label;
			item.el.setAttribute("aria-label", label);
		}

		this.buildLabels();
		const leaf = this.leaf as unknown as { updateHeader?: () => void };
		leaf.updateHeader?.();
	}

	async onClose(): Promise<void> {
		window.cancelAnimationFrame(this.raf);
		this.canvas?.removeEventListener("webglcontextlost", this.handleContextLost);
		this.canvas?.removeEventListener("webglcontextrestored", this.handleContextRestored);
		if (this.rebuildTimer) window.clearTimeout(this.rebuildTimer);
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.controls?.dispose();
		this.composer?.dispose();
		this.notes?.dispose();
		this.notes = null;
		this.pulses?.dispose();
		this.pulses = null;
		this.infall?.dispose();
		this.infall = null;
		this.infallPath = null;
		this.jets?.dispose();
		this.jets = null;
		this.blackhole?.dispose();
		this.dashboard?.destroy();
		this.renderer?.dispose();
		this.renderer?.forceContextLoss();
		this.contentEl.removeClass("ng-host");
		this.contentEl.empty();
	}
}
