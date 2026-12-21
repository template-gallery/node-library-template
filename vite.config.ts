import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    attw: true,
    exports: true,
    fixedExtension: false,
    format: ['esm', 'cjs'],
    publint: true,
    target: 'es2015',
    unused: true
  }
})
