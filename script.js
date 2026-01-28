function toggleMenu(){
  document.querySelector(".nav-links").classList.toggle("active");
  document.querySelector(".hamburger").classList.toggle("active");
}

const sections=document.querySelectorAll("section");
window.addEventListener("scroll",()=>{
    sections.forEach(sec=>{
        const pos=sec.getBoundingClientRect().top;
        if(pos<window.innerHeight-100){ sec.classList.add("show"); }
    });
});
const steps = document.querySelectorAll(".journey-step");

window.addEventListener("scroll", () => {

  steps.forEach(step => {

    const pos = step.getBoundingClientRect().top;
    const screen = window.innerHeight;

    /* REVEAL ANIMATION */
    if (pos < screen - 120) {
      step.classList.add("show");
    }

    /* PARALLAX (only image moves, not whole card) */
    const img = step.querySelector("img");
    const speed = 0.15;

    img.style.transform = `translateY(${pos * speed}px)`;
  });

});

const fades = document.querySelectorAll(".fade-up");

window.addEventListener("scroll",()=>{
fades.forEach(el=>{
const pos=el.getBoundingClientRect().top;
if(pos<window.innerHeight-100){
el.classList.add("show");
}
});
});