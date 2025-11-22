import '@/assets/reset.css'
import '@/assets/font/iconfont.css'
import Vue from 'vue'
import App from '@/App.vue'
import router from '@/router/index.js'
import store from '@/store/index.js'
import axios from 'axios'
import * as echarts from 'echarts'
window.document.title = '积点实时监控系统'
axios.defaults.baseURL = ''
Vue.config.productionTip = true
Vue.prototype.$http = axios
Vue.prototype.$echarts = echarts

new Vue({
  router,
  store,
  render: (h) => h(App)
}).$mount('#app')
