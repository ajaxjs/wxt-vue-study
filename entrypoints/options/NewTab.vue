<script lang="ts" setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <div class="sidepanel-container">
    <h1>设置中心</h1>
    <p>这是Chrome扩展的设置中心</p>
    <div class="card">
      <button type="button" @click="count++">计数: {{ count }}</button>
    </div>
  </div>
</template>

<style scoped>
.sidepanel-container {
  max-width: 300px;
  margin: 0 auto;
  height: 300px;
}

h1 {
  font-size: 1.8em;
  margin-bottom: 20px;
}

.card {
  margin: 20px 0;
}
</style>