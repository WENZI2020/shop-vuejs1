import Vue from 'vue'
import VueRouter from 'vue-router'
import home from '@/views/home.vue'
import about from '@/views/about.vue'
Vue.use(VueRouter)

export default new VueRouter({
  routes: [{
    path: '/',
    redirect: '/home'
  }, {
    name: 'home',
    path: '/home',
    component: home
  }, {
    name: 'about',
    path: '/about',
    component: about
  }]
})
