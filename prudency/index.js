const aboutElem=document.querySelector('.about-js');
const visionElem=document.querySelector('.vision-js');
const missionElem=document.querySelector('.mission-js');
const valueElem=document.querySelector('.value-js');
const toggleElem=document.querySelector('.thumnail');
const ulListElem=document.querySelector('.nav-ul-div');
const registerElem=document.querySelector('.reg-js');
const messageElem=document.querySelector('.link-js');
const slides=document.querySelectorAll('.slides img');
const Conditions =document.querySelector('.term');
const Getloan =document.querySelector('.loan');
// const prevSlide=document.querySelectorAll('.prev-js');
// const nextSlide=document.querySelectorAll('.next-js');

visionElem.addEventListener('click',()=>{
  window.location.assign('vision.html')
});

Getloan.addEventListener('click',()=>{
  window.location.assign('loan.html')
});


Conditions.addEventListener('click',()=>{
  window.location.assign('terms.html')
});

missionElem.addEventListener('click',()=>{
  window.location.assign('mission.html')
});
valueElem.addEventListener('click',()=>{
  window.location.assign('values.html')
});
aboutElem.addEventListener('click',()=>{
  window.location.assign('about.html')
});
registerElem.addEventListener('click',()=>{
  window.location.assign('registration.html')
})

toggleElem.addEventListener('click',()=>{
  ulListElem.classList.toggle("hideNav");
});


let slideIndex=0;
let intervalId=null;

document.addEventListener('DOMContentLoaded', initailizeSlider);
// initailizeSlider();
function initailizeSlider(){
  if(slides.length >= 0){
    slides[slideIndex].classList.add('displaySlide');
  intervalId=setInterval(nextSlide, 5000);
  }
  
}
function showSlide(index){
  if(index >=slides.length){
    slideIndex = 0;
  }else if(index <= 0){
    slideIndex = slides.length - 1;
  }
   slides.forEach(slide =>{
     slide.classList.remove('displaySlide');
    });
   slides[slideIndex].classList.add('displaySlide');
}

function prevSlide(){
  slideIndex--;
  showSlide(slideIndex);
}

function nextSlide(){
  slideIndex++;
  showSlide(slideIndex);
}


