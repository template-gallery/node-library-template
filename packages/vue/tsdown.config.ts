import { mergeConfig } from 'tsdown'
import Vue from 'unplugin-vue/rolldown'

import { nodeConfig } from '../../configs/tsdown.config.js'

export default mergeConfig(nodeConfig, {
  attw: {
    excludeEntrypoints: ['./style.css']
  },
  dts: {
    generator: 'tsc',
    tsc: {
      vue: true
    }
  },
  plugins: [
    Vue({
      isProduction: true
    })
  ]
})
