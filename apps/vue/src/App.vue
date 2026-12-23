<script setup lang="ts">
import { add } from '@heyq02/node-library-template'
import { VueComponent } from '@heyq02/vue-library-template'

import '@heyq02/vue-library-template/style.css'
import HelloWorld from './components/HelloWorld.vue'

add(1, 2)
</script>

<template>
  <HelloWorld />
  <VueComponent />
</template>
