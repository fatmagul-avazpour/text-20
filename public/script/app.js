const toggleThemeBtns=document.querySelectorAll(".toggle-theme")
const subMenuBtn=document.querySelector(".submenu-open-btn")
const submenu=document.querySelector(".submenu")
const navOpenBtn=document.querySelector(".nav-icon")
const nav=document.querySelector(".nav")
const closeNavBtn=document.querySelector(".close-nav")
const overLay=document.querySelector(".overLay")
const cartIcon=document.querySelector(".cart-icon")
const cart=document.querySelector(".cart")
const closeCart=document.querySelector(".close-cart")
function changeTheme(){
     if(localStorage.theme==="dark"){
        localStorage.theme="light"
        document.documentElement.classList.remove("dark")
    }else{
        localStorage.theme="dark"
        document.documentElement.classList.add("dark")
    }
}
function closeNav(){
     nav.classList.remove("right-0")
 nav.classList.add("-right-64")
 overLay.classList.remove("overlay--visible")
}
cartIcon.addEventListener("click",()=>{
 cart.classList.remove("-left-64")
 cart.classList.add("left-0")
  overLay.classList.add("overlay--visible")
})
closeCart.addEventListener("click",()=>{
     cart.classList.remove("left-0")
 cart.classList.add("-left-64")
 overLay.classList.remove("overlay--visible")
})
toggleThemeBtns.forEach(btns=>{
    btns.addEventListener("click",changeTheme)
})
subMenuBtn.addEventListener("click",(e)=>{
    e.currentTarget.parentElement.classList.toggle("text-orange-300")
    submenu.classList.toggle("submenu--open")
   
  
})
navOpenBtn.addEventListener("click",()=>{
     nav.classList.remove("-right-64")
 nav.classList.add("right-0")
  overLay.classList.add("overlay--visible")
})
closeNavBtn.addEventListener("click",closeNav)
overLay.addEventListener("click",closeNav)
overLay.addEventListener("click",()=>{
      cart.classList.remove("left-0")
 cart.classList.add("-left-64")
 overLay.classList.remove("overlay--visible")
})