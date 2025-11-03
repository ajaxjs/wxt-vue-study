import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: '欧萌助手',
    description: 'WXT + Vue 示例',
    version: '1.0.0',
    manifest_version: 3,
    //newtab: 'newtab/index.html',
    // action: {
    //   default_popup: 'popup/index.html',
    // },
    // side_panel: {
    //   default_path: 'sidepanel/index.html',
    // },
    // options_ui: {
    //   open_in_tab: true,
    //   page: 'options/index.html',
    // },
    permissions: ['storage', 'tabs', 'sidePanel', 'activeTab',],
  },
});
