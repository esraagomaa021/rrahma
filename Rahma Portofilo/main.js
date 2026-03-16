// add class active to header on scroll
let header = document.querySelector("header");

window.onscroll = function () {
    if (window.scrollY >= 100) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
};

window.addEventListener("scroll", function(){
    let elements = document.querySelectorAll(".scroll-animation");

    elements.forEach(el => {
        let position = el.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("show");
        }
    });
});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".links a");

window.addEventListener("scroll", () => {

let current = "";

if (window.scrollY < 600) {
    current = sections[0]?.getAttribute("id") || "";
  }
   else {
sections.forEach(section => {

const sectionTop = section.offsetTop - 100;

if(scrollY >= sectionTop){
current = section.getAttribute("id");
}

});
  }
navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){
link.classList.add("active");
}

});

});

