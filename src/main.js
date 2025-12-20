import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { API_URL } from "@/config";

fetch(`${API_URL}/products`)
  .then(res => res.json())
  .then(data => {
    this.products = data;
  });


import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

import './style.css'
createApp(App).use(router).mount('#app')
