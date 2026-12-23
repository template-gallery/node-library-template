<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const props = defineProps<{
  name: string
}>()
</script>

<template>
  <div>
    Vue Component {{ props.name }}
    <button @click="count++">Click me</button>
    <p>Count: {{ count }}</p>
  </div>
</template>

<style lang="less" scoped>
button {
  background-color: #4caf50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>
