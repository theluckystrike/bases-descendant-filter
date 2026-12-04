import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import type BasesDescendantFilterPlugin from './main';
import { PRO_UI } from './pro';
import { helloSettingItems } from './hello/settings';
export class BasesDescendantFilterSettingTab extends PluginSettingTab {
 declare plugin: BasesDescendantFilterPlugin;
 getSettingDefinitions(): SettingDefinitionItem[] {
 	// The product rows, then the "More from NoteMods" card (packages/hello).
 	return [...this.productSettingDefinitions(), ...helloSettingItems()];
 }

 productSettingDefinitions(): SettingDefinitionItem[] {
  return [
   {
    name: 'Pro catalog value',
    visible: () => !this.plugin.pro || proNoticeKind(this.plugin.pro) === 'pitch',
    render: (setting: Setting) => {
     setting.settingEl.empty();
     renderProValueCard(setting.settingEl, {
      pluginId: 'bases-descendant-filter',
      surface: 'settings',
      detail: PRO_UI.proSummary,
      proFeatures: [
       'Explain the shortest parent-property route from the root note to any matching descendant',
       'Inspect hidden intermediate notes that connect a match even when they are outside your query',
       'Open any note along the route directly from clickable links in the route modal',
      ],
     });
    },
   },
   { name: 'Descendant view', desc: 'Add a Descendant view to a base. Choose a root note and its parent-link property in the view options.' },
   ...(this.plugin.pro ? sponsorsSettingItems(this.plugin.pro, PRO_UI) : []),
  ];
 }
}
