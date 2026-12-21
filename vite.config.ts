import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    attw: true,
    banner: '// SPDX-FileCopyrightText: Copyright (c) 2026 HEY5.\n// SPDX-License-Identifier: MIT',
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
