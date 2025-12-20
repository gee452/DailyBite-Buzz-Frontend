<template>
  <div class="services">
  <section class="services-section container my-5">
    <h2 class="mb-5 text-center">Our Menu</h2>

    <div v-if="loading" class="text-center">Loading...</div>

    <div v-else class="d-flex flex-wrap justify-content-center gap-4">
      
      <div
        v-for="service in services"
        :key="service.id"
        class="service-card"
      >
        <img :src="getImageUrl(service.img)" :alt="service.name" class="service-img" />
        
        <div class="service-info">
          <h3 class="service-name">{{ service.name }}</h3>
          <p class="service-price">{{ service.price }}</p>
        </div>
      </div>
    </div>
  </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { API_URL } from "../config";

const services = ref([]);
const loading = ref(true);

function getImageUrl(filename) {
  return `/img/${filename}`; // frontend relative path
}

onMounted(async () => {
  try {
    const res = await axios.get(`${API_URL}/api/services`); // backend for data
    services.value = res.data;
  } catch (err) {
    console.error("Failed to fetch services:", err);
  } finally {
    loading.value = false;
  }
});
</script>



<style scoped>
.services{
    height: 100vh;
  width: 100vw;
  overflow-x: hidden;
  background-color: #cbb89d;
}
.services-section h2 {
  font-weight: bolder;
  font-size: 2.5rem;
  text-align: center;
  padding-top: 5rem;
}

.service-card {
  width: 180px;
  padding: 10px;
  border: 1px solid #6a6f4c;
  background-color: #5d2510;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  text-align: center;
  transition: transform 0.2s;
}

.service-card:hover {
  transform: scale(1.05);
   cursor: pointer;
}

.service-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  margin-bottom: 10px;
}

.service-name {
  color: #fff;
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.service-price {
  color: #ddd;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 576px) {
  .service-card {
    width: 120px;
  }
  .service-img {
    height: 100px;
  }
}
</style>
