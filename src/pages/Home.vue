<template>
  <section class="hero-section">

    <!-- Hero content -->
    <div class="hero-content">
      <div class="hero-text">
        <h1>Welcome to Daily Buzz & Bite</h1>
        <p>Your daily dose of energy, brewed fresh and served with love.</p>
        <button class="cta-btn">Order Now</button>
      </div>

      <!-- Right-side image -->
      <div class="hero-image">
        <img 
  src="/img/coffee-beans-splash-burst-aromatic-energy.png" 
  srcset="
    /img/mobile-coffee-beans-splash-burst-aromatic-energy.png 480w,
    /img/tablet-coffee-beans-splash-burst-aromatic-energy.png 768w,
    /img/coffee-beans-splash-burst-aromatic-energy.png 1200w"
  sizes="(max-width: 480px) 100vw, (max-width: 768px) 60vw, 33vw"
  alt="Coffee beans splash" 
/>

      </div>
    </div>
  </section>
</template>

<script >
import { API_URL } from "@/config";

export default {
  data() {
    return {
      products: []
    };
  },
  mounted() {
    fetch(`${API_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        this.products = data;
      })
      .catch(err => console.error(err));
  }
};
</script>

<style scoped>
.hero-section {
  height: 100vh;
  width: 100vw;
  background-color: #412f26; 
  display: flex;
  flex-direction: column;
  position: relative;
  color: #ffffff;
  padding: 1rem 3rem;
  overflow-x: hidden;
}

.logo {
  position: absolute;
  top: 1rem;
  left: 2rem;
}


.hero-content {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  margin-top: 3rem; /* pushes content below logo */
}

.hero-text {
  max-width: 500px;
}

.hero-text h1 {
  font-size: 3rem;
  font-weight: 700;
}

.hero-text p {
  font-size: 1.2rem;
  margin: 1rem 0 2rem;
}

.cta-btn {
  background-color: #806044;
  color: #ede1d2;
  border: none;
  padding: 0.8rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
}

.cta-btn:hover {
  background-color: #6a6f4c;
}

</style>

