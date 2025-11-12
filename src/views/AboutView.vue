<template>
  <div class="about">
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






    <!-- <div class="pic">
      <img :src="imgUrl" alt="" class="pic2">
    </div>
    <div class="about">
      <h1> What Are We All About? </h1>
      <p> Capture Words offers framed posters of famous anime quotes that are motivating and amusing to everyone. Capture Words also offers all different sizes of frames and this will be convenient for everyone, whether they would like a large frame to hang in wall of their homes or office, or a small frame to put by their bedside table. </p>
      <p> We also have amazing deals where you can get 2 to 3 framed posters at a very low price and these deals are only available on every public holiday, where we open from 09:00 and close very early at 13:00. We also have voucher cards that you can use to purchase someone a lovely gift and to have these cards you can buy them online or go to your nearest Capture Words store to buy them. </p>
    </div>
  </div>
  <div class="hours">
    <table border="2">
      <thead>
        <tr>
          <th colspan="8" class="col"> Trading Hours </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="space"><b> Weekdays </b></td>
          <td> <b> Mondays </b> </td>
          <td> <b> Tuesdays </b> </td>
          <td> <b> Wednesdays </b> </td>
          <td> <b> Thursdays </b> </td>
          <td> <b> Fridays </b> </td>
          <td> <b> Saturdays </b> </td>
          <td> <b> Sundays </b> </td>
        </tr>
        <tr>
          <td class="space"><b> Time </b></td>
          <td> <b> 08:00 - 18:00 </b> </td>
          <td> <b> 08:00 - 18:00 </b> </td>
          <td> <b> 08:00 - 18:00 </b> </td>
          <td> <b> 08:00 - 18:00 </b> </td>
          <td> <b> 08:00 - 18:00 </b> </td>
          <td> <b> 09:00 - 16:00 </b> </td>
          <td> Closed </td>
        </tr>
      </tbody>
    </table>
    <div class="about2">
      <h1> More About Us </h1>
      <p> <b> History: </b> Our company was founded by Yonela Mangele and his closest friend Lilitha Simangala on National Anime Day (April 15th) in 2024. Yonela was always fond of motivational quotes, especially those said in anime and he always envisioned of starting a company that offered products with captivating quotes imprinted on them.  </p>
      <p> <b> Our Mission:</b> We strive to have a respective relationship with customers, suppliers and our amazing employees. We also work on making sure that a customer's satisfaction is met, providing them with the best of products and most importantly, providing a safe and a healthy environment to our employees. </p>
    </div> -->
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
  .about {
    background-color: pink;
    min-height: 100vh;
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
  
  
  
  
  
  
  
  /* .pic {
    padding: 1ch;
    height: 300px;
  }

  .about {
    padding: 3ch;
    background-color: #383838;
    border-radius: 2ch;
  }
  
  .about2 {
    margin: 2ch;
    margin-top: 8ch;
    padding: 3ch;
    background-color: #383838;
    border-radius: 2ch;
  }
  
  .middle {
    margin: 1ch;
    height: 318px;
    display: flex;
    justify-content: space-evenly;
  }
  
  h1 {
    text-align: center;
    font-family: "Rubik Glitch", system-ui;
  }
  
  .pic2 {
    height: 300px;
    width: 450px;
    border: 5px solid white;
    border-radius: 2ch;
  }
  
  .about {
    align-content: center;
  }
  
  .hours {
    margin-top: 80px;
  }
  
  table {
    margin: auto;
    margin-top: 10ch;
    background-color: #484848;
  }
  
  th, td {
    border: 2px solid white;
    text-align: center;
  }
  
  .col {
    text-align: center;
  }
  
  .space {
    padding: 7px;
  } */
</style>