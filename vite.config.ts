import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    attw: true,
    banner:
      "// _______________________________________\n//     _     _   _____    _     _    ____ \n//     /    /    /    '   |    /    /     \n// ---/___ /----/__-------|---/----/___---\n//   /    /    /          |  /         )  \n// _/____/____/____ ______|_/____(____/___\n//                         /              \n//                     (_ /               ",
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
