import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  pack: {
    attw: true,
    banner:
      '//  #     # ####### #     # ####### \n//  #     # #        #   #  #       \n//  #     # #         # #   #       \n//  ####### #####      #    ######  \n//  #     # #          #          # \n//  #     # #          #    #     # \n//  #     # #######    #     #####  ',
    exports: true,
    fixedExtension: false,
    format: ['esm', 'cjs'],
    platform: 'neutral',
    publint: true,
    target: 'es2015',
    unused: true
  }
})
