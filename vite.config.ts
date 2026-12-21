import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    attw: true,
    banner:
      '// Copyright (c) 2026-present HEY5. All Rights Reserved.\n// SPDX-License-Identifier: MIT',
    exports: true,
    fixedExtension: false,
    footer: '// Made with ❤️ by <a href="https://github.com/heyq02">HEY5</a>',
    format: ['esm', 'cjs'],
    platform: 'neutral',
    publint: true,
    target: 'es2015',
    unused: true
  }
})
