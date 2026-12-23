import { mergeConfig } from 'tsdown'

import { nodeConfig } from '../../configs/tsdown.config.js'

export default mergeConfig(nodeConfig, {
  attw: {
    excludeEntrypoints: ['./style.css']
  },
  entry: './src/index.tsx'
})
