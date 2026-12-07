import { App, PluginSettingTab, SettingDefinitionItem } from "obsidian";
import type NoteGalaxyPlugin from "./main";
import { LANGUAGES, t, LanguageSetting } from "./i18n";
import { BlackHoleTheme } from "./scene/blackhole";
import type { NodeColorMode } from "./data/graph";

export interface NoteGalaxySettings {
	language: LanguageSetting;
	coreTheme: BlackHoleTheme;
	/** Tilt of the black hole and disk, 0 = flat, 1 = default. */
	coreTilt: number;
	/** Companion star, debris ring and nebulae around the core. */
	coreExtras: boolean;
	userName: string;
	showDashboard: boolean;
	dashboardPosition: "left" | "right";
	/** How note colors are chosen. */
	colorMode: NodeColorMode;
	showLabels: boolean;
	labelCount: number;
	linkOpacity: number;
	starDensity: number;
	transition: boolean;
	transitionDuration: number;
	quasar: boolean;
	activityLayout: boolean;
	adaptiveQuality: boolean;
	includeTags: boolean;
	orbitalMotion: boolean;
	linkPulses: boolean;
	pulseSpeed: number;
	autoRotate: boolean;
	autoRotateSpeed: number;
	cameraFov: number;
	bloom: number;
	bloomRadius: number;
	diskSpeed: number;
	nodeScale: number;
	orbitSpeed: number;
	maxNodes: number;
	/** Folder paths to filter by (empty = all folders). */
	filterFolders: string[];
	/** Tag names (without #) to filter by (empty = all tags). */
	filterTags: string[];
	/** Celestial body types to filter by (empty = all types). */
	filterTypes: string[];
	/** "include" shows only selected; "exclude" hides selected. */
	filterMode: "include" | "exclude";
	/** Show the filter panel on the graph view. */
	showFilterPanel: boolean;
	/** Last plugin version the changelog was shown for. */
	lastSeenVersion: string;
}

export const DEFAULT_SETTINGS: NoteGalaxySettings = {
	language: "auto",
	coreTheme: "gargantua",
	coreTilt: 1,
	coreExtras: true,
	userName: "",
	showDashboard: false,
	dashboardPosition: "left",
	colorMode: "folder",
	showLabels: true,
	labelCount: 60,
	linkOpacity: 0.12,
	starDensity: 1,
	transition: true,
	transitionDuration: 0.72,
	quasar: true,
	activityLayout: true,
	adaptiveQuality: true,
	includeTags: true,
	orbitalMotion: true,
	linkPulses: true,
	pulseSpeed: 1,
	autoRotate: false,
	autoRotateSpeed: 0.8,
	cameraFov: 55,
	bloom: 0.32,
	bloomRadius: 0.35,
	diskSpeed: 1,
	nodeScale: 1,
	orbitSpeed: 0.6,
	maxNodes: 1200,
	filterFolders: [],
	filterTags: [],
	filterTypes: [],
	filterMode: "include",
	showFilterPanel: true,
	lastSeenVersion: "",
};

export class NoteGalaxySettingTab extends PluginSettingTab {
	plugin: NoteGalaxyPlugin;

	constructor(app: App, plugin: NoteGalaxyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const s = t();
		const languageOptions: Record<string, string> = { auto: s.languageAuto };
		for (const language of LANGUAGES) languageOptions[language.code] = language.label;

		return [
			{
				type: "group",
				heading: s.settingsGroupGeneral,
				items: [
					{
						name: s.settingLanguage,
						desc: s.settingLanguageDesc,
						control: { key: "language", type: "dropdown", options: languageOptions },
					},
					{
						name: s.settingName,
						desc: s.settingNameDesc,
						control: { key: "userName", type: "text", placeholder: s.settingNamePlaceholder },
					},
					{
						name: s.settingDashboard,
						desc: s.settingDashboardDesc,
						control: { key: "showDashboard", type: "toggle" },
					},
					{
						name: s.settingDashboardPosition,
						desc: s.settingDashboardPositionDesc,
						control: {
							key: "dashboardPosition",
							type: "dropdown",
							options: { left: s.positionLeft, right: s.positionRight },
						},
					},
				],
			},
			{
				type: "group",
				heading: s.settingsGroupAppearance,
				items: [
					{
						name: s.settingCoreTheme,
						desc: s.settingCoreThemeDesc,
						control: {
							key: "coreTheme",
							type: "dropdown",
							options: {
								gargantua: s.themeGargantua,
								pulsar: s.themePulsar,
								singularity: s.themeSingularity,
							},
						},
					},
					{
						name: s.settingCoreTilt,
						desc: s.settingCoreTiltDesc,
						control: { key: "coreTilt", type: "slider", min: 0, max: 2, step: 0.05 },
					},
					{
						name: s.settingCoreExtras,
						desc: s.settingCoreExtrasDesc,
						control: { key: "coreExtras", type: "toggle" },
					},
					{
						name: s.settingColorMode,
						desc: s.settingColorModeDesc,
						control: {
							key: "colorMode",
							type: "dropdown",
							options: {
								folder: s.colorModeFolder,
								celestial: s.colorModeCelestial,
								recency: s.colorModeRecency,
								monochrome: s.colorModeMonochrome,
							},
						},
					},
					{
						name: s.settingStars,
						desc: s.settingStarsDesc,
						control: { key: "nodeScale", type: "slider", min: 0.4, max: 2.2, step: 0.05 },
					},
					{
						name: s.settingLabels,
						desc: s.settingLabelsDesc,
						control: { key: "showLabels", type: "toggle" },
					},
					{
						name: s.settingLabelCount,
						desc: s.settingLabelCountDesc,
						control: { key: "labelCount", type: "slider", min: 0, max: 120, step: 5 },
					},
					{
						name: s.settingLinkOpacity,
						desc: s.settingLinkOpacityDesc,
						control: { key: "linkOpacity", type: "slider", min: 0, max: 0.8, step: 0.02 },
					},
					{
						name: s.settingBloom,
						desc: s.settingBloomDesc,
						control: { key: "bloom", type: "slider", min: 0, max: 2, step: 0.05 },
					},
					{
						name: s.settingBloomRadius,
						desc: s.settingBloomRadiusDesc,
						control: { key: "bloomRadius", type: "slider", min: 0, max: 1, step: 0.05 },
					},
					{
						name: s.settingStarDensity,
						desc: s.settingStarDensityDesc,
						control: { key: "starDensity", type: "slider", min: 0, max: 1, step: 0.05 },
					},
				],
			},
			{
				type: "group",
				heading: s.settingsGroupMotion,
				items: [
					{
						name: s.settingDisk,
						desc: s.settingDiskDesc,
						control: { key: "diskSpeed", type: "slider", min: 0, max: 3, step: 0.05 },
					},
					{
						name: s.settingOrbit,
						desc: s.settingOrbitDesc,
						control: { key: "orbitSpeed", type: "slider", min: 0, max: 2, step: 0.05 },
					},
					{
						name: s.settingOrbitalMotion,
						desc: s.settingOrbitalMotionDesc,
						control: { key: "orbitalMotion", type: "toggle" },
					},
					{
						name: s.settingCameraFov,
						desc: s.settingCameraFovDesc,
						control: { key: "cameraFov", type: "slider", min: 40, max: 85, step: 1 },
					},
					{
						name: s.settingAutoRotate,
						desc: s.settingAutoRotateDesc,
						control: { key: "autoRotate", type: "toggle" },
					},
					{
						name: s.settingAutoRotateSpeed,
						desc: s.settingAutoRotateSpeedDesc,
						control: { key: "autoRotateSpeed", type: "slider", min: 0.1, max: 3, step: 0.1 },
					},
					{
						name: s.settingTransition,
						desc: s.settingTransitionDesc,
						control: { key: "transition", type: "toggle" },
					},
					{
						name: s.settingTransitionDuration,
						desc: s.settingTransitionDurationDesc,
						control: { key: "transitionDuration", type: "slider", min: 0.2, max: 2, step: 0.05 },
					},
					{
						name: s.settingPulses,
						desc: s.settingPulsesDesc,
						control: { key: "linkPulses", type: "toggle" },
					},
					{
						name: s.settingPulseSpeed,
						desc: s.settingPulseSpeedDesc,
						control: { key: "pulseSpeed", type: "slider", min: 0, max: 3, step: 0.1 },
					},
					{
						name: s.settingQuasar,
						desc: s.settingQuasarDesc,
						control: { key: "quasar", type: "toggle" },
					},
					{
						name: s.settingActivity,
						desc: s.settingActivityDesc,
						control: { key: "activityLayout", type: "toggle" },
					},
					{
						name: s.settingAdaptive,
						desc: s.settingAdaptiveDesc,
						control: { key: "adaptiveQuality", type: "toggle" },
					},
					{
						name: s.settingMaxNodes,
						desc: s.settingMaxNodesDesc,
						control: { key: "maxNodes", type: "slider", min: 100, max: 3000, step: 100 },
					},
				],
			},
			{
				type: "group",
				heading: s.settingsGroupFilters,
				items: [
					{
						name: s.settingIncludeTags,
						desc: s.settingIncludeTagsDesc,
						control: { key: "includeTags", type: "toggle" },
					},
					{
						name: s.filterMode,
						desc: s.filterModeDesc,
						control: {
							key: "filterMode",
							type: "dropdown",
							options: { include: s.filterModeInclude, exclude: s.filterModeExclude },
						},
					},
					{
						name: s.settingFilterPanel,
						desc: s.settingFilterPanelDesc,
						control: { key: "showFilterPanel", type: "toggle" },
					},
				],
			},
			{
				name: s.resetSettings,
				desc: s.resetSettingsDesc,
				action: () => {
					this.plugin.settings = Object.assign({}, DEFAULT_SETTINGS, {
						filterFolders: [],
						filterTags: [],
						filterTypes: [],
					});
					void this.plugin.saveSettings().then(() => {
						this.plugin.applyLanguage();
						this.plugin.applySettingsToViews();
						this.update();
					});
				},
			},
		];
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		const settings = this.plugin.settings;
		switch (key) {
			case "language":
				settings.language = value as LanguageSetting;
				break;
			case "coreTheme":
				settings.coreTheme = (value as BlackHoleTheme) ?? "gargantua";
				break;
			case "colorMode":
				settings.colorMode = value as NodeColorMode;
				break;
			case "dashboardPosition":
				settings.dashboardPosition = value === "right" ? "right" : "left";
				break;
			case "userName":
				settings.userName = String(value ?? "").trim();
				break;
			case "showDashboard":
				settings.showDashboard = Boolean(value);
				break;
			case "showLabels":
				settings.showLabels = Boolean(value);
				break;
			case "transition":
				settings.transition = Boolean(value);
				break;
			case "quasar":
				settings.quasar = Boolean(value);
				break;
			case "activityLayout":
				settings.activityLayout = Boolean(value);
				break;
			case "adaptiveQuality":
				settings.adaptiveQuality = Boolean(value);
				break;
			case "includeTags":
				settings.includeTags = Boolean(value);
				break;
			case "orbitalMotion":
				settings.orbitalMotion = Boolean(value);
				break;
			case "linkPulses":
				settings.linkPulses = Boolean(value);
				break;
			case "autoRotate":
				settings.autoRotate = Boolean(value);
				break;
			case "coreExtras":
				settings.coreExtras = Boolean(value);
				break;
			case "bloom":
			case "bloomRadius":
			case "diskSpeed":
			case "nodeScale":
			case "orbitSpeed":
			case "starDensity":
			case "coreTilt":
			case "linkOpacity":
			case "pulseSpeed":
			case "cameraFov":
			case "transitionDuration":
			case "autoRotateSpeed":
				settings[key] = Number(value);
				break;
			case "labelCount":
				settings.labelCount = Math.round(Number(value));
				break;
			case "maxNodes":
				settings.maxNodes = Math.round(Number(value));
				break;
			case "filterMode":
				settings.filterMode = value as "include" | "exclude";
				break;
			case "showFilterPanel":
				settings.showFilterPanel = Boolean(value);
				break;
			case "lastSeenVersion":
				settings.lastSeenVersion = String(value ?? "");
				break;
			default:
				break;
		}

		try {
			await this.plugin.saveSettings();
			if (key === "language") {
				this.plugin.applyLanguage();
				this.update();
			} else {
				this.plugin.applySettingsToViews();
			}
		} catch (err) {
			console.error("Note Galaxy: failed to save settings", err);
		}
	}
}
