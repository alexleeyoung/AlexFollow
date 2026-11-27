// responsive navigation menu 

let menuBtn = document.getElementsByClassName('menu-btn')[0]; 
let navigation = document.getElementsByClassName('nav-items')[0]; 

menuBtn.addEventListener('click', function(){
    menuBtn.classList.toggle('active');
    navigation.classList.toggle('active');
})


// js for slider navigation 
let sliderBtn = document.querySelectorAll('.slider-btn'); 
let videoSlide = document.querySelectorAll('.video-slide');
let contents = document.querySelectorAll('.content');

let sliderNav = function(manual){
    sliderBtn.forEach(function(slb){
        slb.classList.remove('active');
    })
    
    videoSlide.forEach(function(slb){
        slb.classList.remove('active');
    })

    contents.forEach(function(slb){
        slb.classList.remove('active');
    })

    sliderBtn[manual].classList.add('active');
    videoSlide[manual].classList.add('active');
    contents[manual].classList.add('active');
}

sliderBtn.forEach(function(sb,idx){

    sb.addEventListener('click', function(){
       sliderNav(idx)
    })
})

/// who swiper 

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    
    freeMode: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      breakpoints: {
        // when window width is >= 320px
        768: {
          slidesPerView: 2,
          spaceBetween: 30
        }, 
        1040: {
            slidesPerView: 3,
            spaceBetween: 30
        }
         },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      }
    },
  });



  /// spinner 
  let video = document.getElementsByClassName("video-slide");
  
  let videos = Array.from(video)
  videos.forEach(fa)

  function fa(item){

    item.onwaiting = function(){
      document.getElementById("spinner").style.display="block"
    }
    item.onplaying = function(){
      document.getElementById("spinner").style.display="none"
    } 
    
  }
   


  /// a pic before the video hero 

let heroImg = document.getElementById('hero-img'); 
let firstV = document.getElementsByClassName("video-slide")[0];

window.addEventListener('DOMContentLoaded',function(){
  
  setTimeout(function(){
    firstV.style.display = 'block'; 
  },2000)

  setTimeout(function(){
      heroImg.style.display = 'none'; 
  },6000)
})

/* sticky navbar */ 
let header = document.getElementById('header');
window.addEventListener('scroll',function(){
    
    let value2 = window.scrollY; 
    
    if( value2 > 100){
        header.classList.add('active')

    }else {
        header.classList.remove('active')
    }
})


/* scroll Detect */ 
ScrollOut({
  targets: '.about .box-item , .v-box-item , .vision-item , .vision .submit-btn , .records-box-item,  .assist .assist-box-item'
})


/* Start Hero 3*/ 


var swiper = new Swiper(".hero3Swiper", {
  effect: "cards",
  grabCursor: true,
});


/* End Hero 3*/ 


/* Start Services page */

/// swiper for services
var swiper = new Swiper(".mySwiperServices", {
  slidesPerView: 1,
  spaceBetween: 30,
  freeMode: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  }, 
  autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      // when window width is >= 1040px
      1040: {
          slidesPerView: 3,
          spaceBetween: 30
      }
       },
  
});
/* End Services page */


/* Start buying stopgrammer swiper */ 


    var swiper = new Swiper(".swiperQuestion", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      },
      pagination: {
        el: ".swiper-pagination",
      },
    });



/* End buying stopgrammer swiper */ 

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
      e.preventDefault();

      document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
      });
  });
});


