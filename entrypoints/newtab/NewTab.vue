<script lang="ts" setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <div class="sidepanel-container">
    <h1>New Table</h1>
    <p>这是Chrome扩展的侧边栏</p>
    <div class="card">
      <button type="button" @click="count++">计数: {{ count }}</button>
    </div>
    <p>点击扩展图标可以切换侧边栏显示</p>
  </div>
</template>

<style scoped>
.sidepanel-container {
  padding: 20px;
  max-width: 300px;
  margin: 0 auto;
  height: 100vh;
}

h1 {
  font-size: 1.8em;
  margin-bottom: 20px;
}

.card {
  margin: 20px 0;
}
</style>