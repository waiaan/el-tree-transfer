import { VueConstructor } from 'vue'
import ElTreeTransfer from './index.vue'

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
