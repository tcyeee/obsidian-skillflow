import { App, PluginSettingTab, type SettingDefinitionItem } from "obsidian";
import { createRoot } from "react-dom/client";

import { SettingsTabRoot } from "../components/settings/SettingsTabRoot";
import type { SettingsTabId } from "../components/settings/SettingsNav";
import type SkillFlowPlugin from "../main";

export class SkillFlowSettingTab extends PluginSettingTab {
	plugin: SkillFlowPlugin;
	// Consumed by the next render so callers (e.g. the status bar's "管理
	// Skills" action) can jump straight to a sub-tab; reset afterward so
	// later opens (clicking the gear icon, re-saving settings) fall back to
	// the default "providers" tab instead of getting stuck on it.
	private pendingInitialTab: SettingsTabId | null = null;

	constructor(app: App, plugin: SkillFlowPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	/** Makes the next render open directly on the given sub-tab. */
	openToTab(tab: SettingsTabId): void {
		this.pendingInitialTab = tab;
		this.update();
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: "Models and skills",
				aliases: ["Add model", "Model providers", "Manage skills"],
				render: (setting) => {
					// Both sections share one React tree and one settings search result.
					this.containerEl.addClass("skillflow-settings-tab-root");
					setting.settingEl.empty();
					setting.settingEl.addClass("skillflow-settings-panel");

					const root = createRoot(setting.settingEl);
					const initialTab = this.pendingInitialTab ?? undefined;
					this.pendingInitialTab = null;
					root.render(<SettingsTabRoot app={this.app} plugin={this.plugin} initialTab={initialTab} />);

					return () => {
						root.unmount();
						this.containerEl.removeClass("skillflow-settings-tab-root");
					};
				},
			},
		];
	}
}
