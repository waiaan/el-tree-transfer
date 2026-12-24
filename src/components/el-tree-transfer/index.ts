import { VueConstructor } from 'vue'
import ElTreeTransfer from './index.vue' // 引入你的 .vue 组件文件

const install = function (Vue: VueConstructor) {
  if (ComponentWithInstall.installed) return

  ComponentWithInstall.installed = true

  Vue.component('ElTreeTransfer', ElTreeTransfer)
}

type TreeTransferComponent = typeof ElTreeTransfer & {
  install: typeof install
  installed: boolean
}

const ComponentWithInstall = ElTreeTransfer as TreeTransferComponent

ComponentWithInstall.install = install

if (typeof window !== 'undefined' && window.Vue) {
  ComponentWithInstall.install(window.Vue)
}

export default ComponentWithInstall

export { ElTreeTransfer }
