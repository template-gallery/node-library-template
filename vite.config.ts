import { liangmi } from '@liangmi/vp-config'

export default liangmi({
  run: {
    tasks: {
      'build:node-lib': {
        command: 'vp run @heyq02/node-library-template#build'
      },
      'build:react-lib': {
        command: 'vp run @heyq02/react-library-template#build'
      },
      'build:vue-lib': {
        command: 'vp run @heyq02/vue-library-template#build'
      },
      'dev:react-app': {
        command: 'vp run react#dev',
        dependsOn: ['build:react-lib', 'build:node-lib']
      },
      'dev:vue-app': {
        command: 'vp run vue#dev',
        dependsOn: ['build:vue-lib', 'build:node-lib']
      },
      'build:react-app': {
        command: 'vp run react#build',
        dependsOn: ['build:react-lib', 'build:node-lib']
      },
      'build:vue-app': {
        command: 'vp run vue#build',
        dependsOn: ['build:vue-lib', 'build:node-lib']
      }
    }
  }
})
