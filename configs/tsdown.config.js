import { defineConfig } from 'tsdown'

export const nodeConfig = defineConfig({
  attw: true,
  banner:
    '// SPDX-FileCopyrightText: Copyright (c) 2026 HEY5 <heyq02@icloud.com> (https://heyq02.com/).\n// SPDX-License-Identifier: MIT',
  dts: {
    generator: 'tsc'
  },
  exports: true,
  fixedExtension: false,
  footer: '// Made with ❤️ by <a href="https://github.com/heyq02">HEY5</a>',
  format: ['esm', 'cjs'],
  platform: 'neutral',
  publint: true,
  sourcemap: true,
  target: 'es2015',
  unused: true
})
