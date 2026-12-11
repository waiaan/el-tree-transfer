import Vue from 'vue'
import App from './App.vue'
import 'element-ui/lib/theme-chalk/index.css'
import { Button, Tree, Input } from 'element-ui'

Vue.config.productionTip = false

Vue.prototype.$ELEMENT = { size: 'mini' }
Vue.use(Button).use(Tree).use(Input)

new Vue({
  render: h => h(App)
}).$mount('#app')
