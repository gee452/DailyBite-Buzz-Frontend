<template>
  <div class="products-page">
    <section class="products-section container my-5">
      <h2 class="mb-4 text-center">Our Products</h2>

      <div class="d-flex flex-wrap justify-content-center gap-4">
      
        <div class="product-group text-center" @click="goToGallery('coffee')">
          <img src="/img/coffee-cup.jpg" alt="Hot Coffee" class="rounded-circle product-img" loading="lazy" />
          <p class="mt-2">Hot Coffee</p>
        </div>

        <div class="product-group text-center" @click="goToGallery('cold-coffee')">
          <img src="/img/matcha-latte-transparent-glass-with-flower.jpg" alt="Cold Coffee" class="rounded-circle product-img" loading="lazy" />
          <p class="mt-2">Cold Coffee</p>
        </div>

        <div class="product-group text-center" @click="goToGallery('croissants')">
          <img src="/img/french-croissants-cardboard-box-cloth.jpg" alt="Croissants" class="rounded-circle product-img" loading="lazy" />
          <p class="mt-2">Croissants</p>
        </div>

          <div class="product-group text-center" @click="goToGallery('sandwiches')">
          <img src="/img/panini-sandwich-with-ham-cheese-tomato-arugula-black-slate-background.jpg" alt="Sandwiches" class="rounded-circle product-img" />
          <p class="mt-2">Sandwiches</p>
        </div>

        <div class="product-group text-center" @click="goToGallery('cakes')">
          <img src="/img/fresh-homemade-delicious-blueberry-muffins.jpg" alt="Cakes & Muffins" class="rounded-circle product-img" />
          <p class="mt-2">Cakes & Muffins</p>
        </div>

        <div class="product-group text-center" @click="goToGallery('brunch')">
          <img src="/img/english-breakfast-toast-egg-bacon-vegetables-rustic-style-wooden-table.jpg" alt="Brunch Specials" class="rounded-circle product-img" />
          <p class="mt-2">Brunch Specials</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();


function goToGallery(slug) {
  router.push({ name: "Gallery", query: { group: slug } });
}
</script>

<style scoped>

.products-page{
  height: 100vh;
  width: 100vw;
  overflow-x: hidden;
  background-color: #cbb89d;
}

.products-section h2 {
  padding-top: 9rem;
  font-weight: bolder;
  font-size: 3rem;
}

.product-group {
  cursor: pointer;
  transition: transform 0.2s;
}

.product-group:hover {
  transform: scale(1.05);
}

.product-img {
  width: 150px;
  height: 150px;
  margin-top: 30%;
  object-fit: cover;
  border: 2px solid #6a6f4c;
  transition: border-color 0.3s;
  border-radius: 50%;
}

.product-group:hover .product-img {
  border-color: #6a6f4c;
}

@media (max-width: 576px) {
  .product-img {
    width: 100px;
    height: 100px;
  }
}
</style>

  <!-- <template>
  <div class="products-page">
    <section class="products-section container my-5">
      <h2 class="mb-4 text-center">Our Products</h2>

      <div class="d-flex flex-wrap justify-content-center gap-4">
        <div
          v-for="group in productGroups"
          :key="group.id"
          class="product-group" @click="goToGallery(group.slug)">
          <img :src="getImageUrl(group.img)" :alt="group.name" class="rounded-circle product-img" loading="lazy" />
          <p class="mt-2">{{ group.name }}</p>
        </div>
      </div>
    </section>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();
const productGroups = ref([]);

function goToGallery(slug) {
  router.push({ name: "Gallery", query: { group: slug } });
}

function getImageUrl(path) {
  return path.startsWith("http") ? path : `/img/${path.split("/").pop()}`;
}


onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/products");
    productGroups.value = res.data;
  } catch (err) {
    console.error("Failed to fetch product groups:", err);
  }
});
</script> */-->