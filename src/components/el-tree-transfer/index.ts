import Vue from 'vue'
import ElTreeTransfer from './index.vue'

export default {
  install(instance: typeof Vue) {
    instance.component('ElTreeTransfer', ElTreeTransfer)
  }
}
export { ElTreeTransfer }
