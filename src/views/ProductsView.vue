<template>
    <div class="product">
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
    
    
    
    
    
    
    
    
    
    </div>
    <!-- <h1> Our Products </h1>
    <card-comp>
        <template #productsSlot>
            <section>
                <div class="prod" v-for="product in $store.state.products" :key="product.prodID">
                    <div class="row row-cols-1 row-cols-md-2 g-4 card-proj" id="space">
                        <div class="col">
                            <div class="card">
                                <img :src="product.prodUrl" class="card-img-top" alt="">
                                <div class="card-body">
                                    <h2 class="card-title"> {{ product.prodName }} </h2>
                                    <p class="card-text"> R{{ product.prodAmount }} </p>
                                    <button>
                                        <router-link :to="{name:'singleProductView', params:{id:product.prodID}}" class="link-no-decoration" id="gang">
                                      View {{ product.prodName }}
                                    </router-link>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </template>
    </card-comp> -->
</template>

<script>
    // import CardComp from '../components/CardComp.vue'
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


        // components: {
        //     CardComp
        // },
        // methods: {
        //     getProducts() {
        //         this.$store.dispatch('getProducts')
        //     }
        // },
        // mounted() {
        //     this.getProducts()
        // }
    }
</script>

<style scoped>
    .product {
        background-color: limegreen;
        min-height: 100vh
    }
    
    #nav1 {
        font-family: "Rubik Glitch", system-ui;
        padding: 0 1em
    }

    #nav2 {
        font-family: "Rubik Glitch", system-ui;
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









    /* h1 {
        text-align: center;
        font-family: "Rubik Glitch", system-ui;
    }
    
    .card-title {
        height: 50px;
        margin-bottom: 30px;
    }
    
    section  {
        display: grid;
        grid-template-columns: repeat(5,1fr);
        place-items: center;
        height: 1000px;
        margin-bottom: 60px;
    }
    
    img {
        height: 250px
    }
    
    .prod {
        height: 500px
    }
    
    #space {
        margin-top: 10px;
        height: 451.28;
    }
    
    .col {
        width: 242.66px;
        height: 326.61px
    }
    
    .card-body {
        background-color: #383838;
        color: white;
        text-align: center;
        font-family: "Rubik Glitch", system-ui;
        height: 210.8px;
    }
    
    #gang {
        color: #383838;
    }
    
    button {
        border-radius: 8px;
    }
    
    button:hover {
        background-color: #383838;
    }
    
    #gang:hover {
        color: white;
    } */
</style>