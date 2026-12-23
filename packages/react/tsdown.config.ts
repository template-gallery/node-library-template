import { mergeConfig } from 'tsdown'

import { nodeConfig } from '../../configs/tsdown.config.js'

export default mergeConfig(nodeConfig, {
  entry: './src/index.tsx'
})
