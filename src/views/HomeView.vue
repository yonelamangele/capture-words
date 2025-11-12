<template>
  <div class="home">
    <div id="nav1">
        <ul class="nav nav-pills" id="navbar">
            <div class="cw-logo">
                <img :src="logoUrl" alt="logo" class="logo"/>
            </div>
            
            <!-- Desktop Menu -->
            <div class="nav-items">
                <li class="nav-item" @click="closeMenu"><a class="nav-link" href="/"> Home </a></li>
                <li class="nav-item" @click="closeMenu"><a class="nav-link" href="/about"> About Us </a></li>
                <li class="nav-item" @click="closeMenu"><a class="nav-link" href="/productsView"> Products </a></li>
                <li class="nav-item" @click="closeMenu"><a class="nav-link" href="/contactView"> Contact Us </a></li>
            </div>
            
            <!-- Shopping Cart Icon -->
            <span class="material-symbols-outlined cart"> shopping_cart </span>
            
            <!-- Menu Toggle Icons -->
            <span class="material-symbols-outlined open" @click="toggleMenu" id="menuIcon" v-if="!isMenuOpen"> menu </span>
            <span class="material-symbols-outlined close" @click="closeMenu" id="closingIcon" v-else> close </span>
        </ul>
    </div>

    <!-- Mobile Dropdown Nav -->
    <div id="nav2" v-show="isMenuOpen">
        <ul id="navbar2">
            <div class="nav-items2">
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/"> Home </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/about"> About Us </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/productsView"> Products </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/contactView"> Contact Us </a> </li>
            </div>
        </ul>
    </div>

    <section class="face">
      <div class="para">
        <h3> Hello There! We're Capture Words, a world of powerful anime quotes <br> where you can capture words of your interest to customize your home, your office or any of your personal spaces. <br> Explore our amazing deals and have fun. </h3>
      </div>
    </section>

    <section class="products">

    </section>
    
    <section class="quote">

    </section>
  </div>
  </template>

<script>
  export default {
    data() {
      return {
        logoUrl: 'https://yonelamangele.github.io/Capstone-Project/images/logo.png',
        isMenuOpen: false
      }
    },
    
    methods: {
      toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
      },
      closeMenu() {
        this.isMenuOpen = false;
      }
    }
  }
</script>

<style scoped>
  .home {
    position: relative;
    background-image: url('https://yonelamangele.github.io/github-images/61uhdFY6m1L.jpg');
    background-size: cover;
    background-position: center;
    min-height: 100vh;
    z-index: 1;
    color: white;
  }

  .home::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5); /* Adjust the 0.5 for more/less dimming */
    z-index: -1;
  }

  #nav1 {
    font-family: "Rubik Glitch", system-ui;
    padding: 0 1em
  }
  
  #nav2 {
    font-family: "Rubik Glitch", system-ui;
    position: fixed;
    z-index: 9999;
  }

  #nav2:before {
    position: absolute
  }

  a {
    font-size: 1.6cqi;
    color: #ffffff;
  }
  
  .cw-logo {
    margin: 0 1em;
  }
  
  .logo {
    height: 10cqi;
    min-height: 5em;
  }
  
  #navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  #navbar2 {
    list-style: none;
    padding-left: 0;
  }
    
  .nav-items {
    display: flex;
    padding-right: 1.5cqi;
    place-items: center;
  }
  
  .nav-items2 {
    display: none
  }
  
  .nav-items2 li {
    width: 100%;
    text-align: center;
  }

  .cart {
    place-content: center;
    color: #ffffff;
    font-size: 2rem;
    cursor: pointer;
    margin: 0 1rem;
  }

  .open {
    place-content: center;
    margin-right: 8px;
    color: #ffffff;
    font-size: 2rem;
    cursor: pointer;
    margin: 0 1rem;
    display: none
  }

  .close {
    place-content: center;
    margin-right: 8px;
    color: #ffffff;
    font-size: 2rem;
    cursor: pointer;
    display: none
  }

  @media screen and (max-width: 600px) {
    #navbar {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .nav-items {
      display: none;
    }

    .nav-items2 {
      display: block;
    }
    
    .open {
      display: block;
      position: absolute;
      right: 0.05em;
      cursor: pointer;
      margin: 0 0 0 1rem
    }
        
    .close {
      display: block;
      position: absolute;
      right: 0.05em;
      cursor: pointer;
      margin: 0 0 0 1rem
    }

    .cart {
      display: none
    }
    
    a {
      font-size: 1em
    }
  }

  @media screen and (max-width: 396px) {
    #nav2 {
      display: block;
    }
        
    .nav-items2 {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }




  h3 {
    text-align: center;
    font-family: "Rubik Glitch", system-ui;
    font-size: larger;
  }
  
  @keyframes swing {
    20% {
      transform: rotate3d(0,0,1,10deg);
    }
    40% {
      transform: rotate3d(0,0,1,-10deg);
    }
    60% {
      transform: rotate3d(0,0,1,5deg);
    }
    80% {
      transform: rotate3d(0,0,1,-5deg);
    }
    to {
      transform: rotate3d(0,0,1,0deg);
    }
  }
  
  .para {
    animation: swing ease-in-out 8s;
    transform-origin: center -20px;
  }
  
</style>