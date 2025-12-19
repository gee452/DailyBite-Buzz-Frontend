<template>
  <div id="app">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top">
      <div class="container-fluid">
         <div class="logo">
      <img src="/img/Logo.png" alt="Daily Buzz & Bite logo" />
      
    </div>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/products">Products</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/services">Menu</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/gallery">Gallery</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/about">About</router-link></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <router-view />
  </div>
</template>

<style>

/* Navbar styling */


.nav-link {
  color: #ffffff !important; /* cream color text */
  background-color: #806044 !important;
  padding: 0.8rem 1rem !important;
}

.nav-link.router-link-active {
  font-weight: bold;
  transition: border-bottom 0.3s ease, color 0.3s ease;
}

.nav-link:hover {
  color: #5d2510 !important;
}
.logo img {
  height: 90px;

}
@media (min-width: 996px) {
  .nav-link {
   background: transparent !important;;
}
.nav-link:hover {
  color: #ede1d2 !important;
}
.nav-link:hover {
  color: #6a6f4c;
  border-bottom: 2px solid #6a6f4c; /* caramel brown highlight */
}
}

</style>
