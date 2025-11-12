<template>
    <nav id="nav1">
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
    </nav>

    
    <!-- Mobile Dropdown Nav -->
    <nav id="nav2" v-show="isMenuOpen">
        <ul id="navbar2">
            <div class="nav-items2">
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/"> Home </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/about"> About Us </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/productsView"> Products </a> </li>
                <li class="nav-item" @click="closeMenu"> <a class="nav-link" href="/contactView"> Contact Us </a> </li>
            </div>
        </ul>
    </nav>
</template>

<script>
    export default {
        data() {
            return {
                logoUrl: 'https://yonelamangele.github.io/github-images/Black_And_White_Modern_Typographic_Simple_Virus_Apparel_Logo__1_-removebg-preview.png',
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
    nav {
        font-family: "Rubik Glitch", system-ui;
        position: absolute;
        z-index: 2;
    }
    
    a {
        font-size: 1.6cqi;
        color: #9B3922;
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
    }

    #navbar2 {
        list-style: none;
    /* place-items: center; */
        padding-left: 0;
    }

    .nav-items {
        display: flex;
        padding-right: 1.5cqi;
        flex-direction: row;
        place-items: center;
    }

    .nav-items2 { 
        display: none;
        width: 100%;
    }

    .nav-items2 li {
        width: 100%;
        text-align: center;
    }

    .cart {
        place-content: center;
        color: #9B3922;
        font-size: 2rem;
        cursor: pointer;
        margin: 0 1rem;
    }

    .open {
        place-content: center;
        margin-right: 8px;
        color: #9B3922;
        font-size: 2rem;
        cursor: pointer;
        margin: 0 1rem;
        display: none
    }

    .close {
        place-content: center;
        margin-right: 8px;
        color: #9B3922;
        font-size: 2rem;
        cursor: pointer;
        margin: 0 1rem;
        display: none
    }

    

    /* #menuIcon {
        display: none;
    }

    #closingIcon {
        
    } */

    @media screen and (max-width: 600px) {
        #navbar {
            /* place-content: center; */
        }

        .nav-items {
            display: none;
        }

        .open {
            display: block
        }
        
        .close {
            display: block
        }

        .cart {
            display: none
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
</style>