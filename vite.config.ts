import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  run: {
    tasks: {
      'build:node': {
        command: 'vp run @heyq02/node-library-template#build'
      },
      'build:react': {
        command: 'vp run @heyq02/react-library-template#build'
      },
      'build:vue': {
        command: 'vp run @heyq02/vue-library-template#build'
      },
    }
  }
})
