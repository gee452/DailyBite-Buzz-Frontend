<template>
  <div class="about">
  <section class="about-section container my-5">
    <!-- About Heading -->
    <h2 class="mb-4 text-center">About Us</h2>

    <!-- About Content -->
    <div class="about-content text-center mb-5">
      <p>
        Welcome to our café! We’re passionate about delivering the best coffee,
        pastries, and brunch specials in town. Our mission is to provide a
        warm and welcoming environment for all our guests.
      </p>
      <p>
        Founded in 2025, we combine tradition and innovation to create an
        unforgettable dining experience.
      </p>
    </div>

    <!-- Contact Section -->
    <h2 class="mb-4 text-center">Contact Us</h2>

    <div class="contact-form mx-auto" style="max-width: 600px;">
      <form @submit.prevent="submitForm">
        <div class="mb-3">
          <label for="name" class="form-label">Name</label>
          <input
            type="text"
            id="name"
            v-model="contact.name"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input
            type="email"
            id="email"
            v-model="contact.email"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label for="message" class="form-label">Message</label>
          <textarea
            id="message"
            v-model="contact.message"
            class="form-control"
            rows="4"
            required
          ></textarea>
        </div>

        <button type="submit" class="btn btn-primary w-100">
          Send Message
        </button>
      </form>

      <div v-if="submitted" class="alert alert-success mt-3">
        Thank you! Your message has been sent.
      </div>
    </div>

    <div class="foot">
     <footer class="footer text-center py-4">
  <div class="social-links">
    <a href="https://facebook.com" target="_blank">
      <img src="/img/social_12942327.png" alt="Facebook" class="social-icon" />
    </a>
    <a href="https://tiktok.com" target="_blank">
      <img src="/img/tik-tok_3046121.png" alt="Twitter" class="social-icon" />
    </a>
    <a href="https://instagram.com" target="_blank">
      <img src="/img/instagram_174855.png" alt="Instagram" class="social-icon" />
    </a>
  </div>
  <p class="mt-3">&copy; 2025 Your Cafe Name. All Rights Reserved.</p>
</footer>
</div>
  </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const contact = ref({
  name: "",
  email: "",
  message: "",
});

const submitted = ref(false);

async function submitForm() {
  try {
    await axios.post("http://localhost:5000/api/contact", contact.value);
    submitted.value = true;
    contact.value = { name: "", email: "", message: "" };
  } catch (err) {
    console.error("Failed to send message:", err);
    alert("Oops! Something went wrong. Please try again.");
  }
}
</script>

<style scoped>
h2{
  font-weight: bolder;
  font-size: 2.4rem;
  color: #412f26;

}
.about{
  height: 100vh;
  width: 100vw;
  overflow-x: hidden;
  background-color:#cbb89d;
  }
.about-section {
  padding-top: 5rem;
  padding-bottom: 5rem;
}

.about-content p {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}
.contact-form{
  background: url("/img/top-view-coffee-grains-green-background.png") repeat center center/cover;
 
}
.contact-form .form-control {
  border-radius: 5px;  
  }

.btn-primary {
  background-color: #6a6f4c;
  border-color: #6a6f4c;
}

.btn-primary:hover {
  background-color: #565b3e;
  border-color: #565b3e;
}
.foot{
  display: flex;
  margin-top: 10%;
  padding: 1rem 10rem;
  background-color: #5d2510;
}
.footer {
  
  color: #fff;
  margin-bottom: 0%;
  
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.social-icon {
  width: 30px;
  height: 30px;
  transition: transform 0.3s ease;
}

.social-icon:hover {
  transform: scale(1.2);
}

</style>
