function setupEventListeners() {
     const container = document.getElementById("container");
     const registerbtn = document.getElementById("register");
     const loginbtn = document.getElementById("login");
     
     if (container && registerbtn && loginbtn) {
         registerbtn.addEventListener("click", () => {
             container.classList.add("active");
            });
            loginbtn.addEventListener("click", () => {
                container.classList.remove("active")
            })
        }
    }
export default setupEventListeners;