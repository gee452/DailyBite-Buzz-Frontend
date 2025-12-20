<template>
  <div class="gallery">
  <section class="gallery-section container my-5">
    <h2 class="mb-5 text-center">Gallery</h2>

    <div v-if="loading" class="text-center">Loading...</div>

    <div v-else class="gallery-grid">
      <div v-for="item in gallery" :key="item.id" class="gallery-item">
        <img :src="getImageUrl(item.img)" :alt="item.title" class="gallery-img" />
        <p class="gallery-title">{{ item.title }}</p>
      </div>
    </div>
  </section>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { API_URL } from "../config";


const gallery = ref([]);
const loading = ref(true);

// just return relative path, Netlify serves public/ automatically
function getImageUrl(filename) {
  return `/img/${filename}`;
}

onMounted(async () => {
  try {
    const res = await axios.get(`${API_URL}/api/gallery`); // fetch data from backend
    gallery.value = res.data;
  } catch (err) {
    console.error("Failed to fetch gallery:", err);
  } finally {
    loading.value = false;
  }
});
</script>




<style scoped>
.gallery{
  height: 100vh;
  width: 100vw;
  overflow-x: hidden;
  background-color: #3e2f1c;
}
.gallery-section h2 {
  margin-top: 8rem;
  font-weight: bolder;
  font-size: 2.5rem;
  text-align: center;
  color: #ede1d2;
}

.gallery-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
}

.gallery-item {
  text-align: center;
  max-width: 200px;
}

.gallery-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.gallery-title {
  margin-top: 0.5rem;
  font-weight: 600;
  color: #ede1d2;
}

</style>
