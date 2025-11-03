<script lang="ts" setup>
import HelloWorld from '@/components/HelloWorld.vue';
import { ref } from 'vue';
import { browser } from 'wxt/browser';

const count = ref(0);

// 定义切换侧边栏的函数
async function toggleSidePanel() {
  browser.tabs.query({ active: true, currentWindow: true }).then(async (tabs) => {
    if (tabs[0].id === undefined) return;
    const tabId = tabs[0].id
    console.log(tabId);
    
    // const options = await browser.sidePanel.getOptions({ tabId });
    // console.log(options);
    // if (options.enabled === true) {
    //   browser.sidePanel.setOptions({ tabId, enabled: false });
    // } else {
    //   browser.sidePanel.open({ tabId });
    // }
    browser.sidePanel.open({ tabId });
  });
  //browser.sidePanel.open();  

}
</script>

<template>
  <div>
    <a href="https://wxt.dev" target="_blank">
      <img src="/wxt.svg" class="logo" alt="WXT logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="@/assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <div>
    <button @click="toggleSidePanel">切换侧边栏</button>
  </div>
  <HelloWorld msg="-WXT + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #54bc4ae0);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
