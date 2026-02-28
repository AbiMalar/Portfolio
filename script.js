// Typing Animation
const words = ["Full Stack Developer", "Automation Enthusiast", "Problem Solver"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];
    
    if (isDeleting) {
        document.getElementById("typing").textContent = currentWord.substring(0, j--);
        if (j < 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    } else {
        document.getElementById("typing").textContent = currentWord.substring(0, j++);
        if (j > currentWord.length) {
            isDeleting = true;
        }
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Skill Bar Animation on Scroll
window.addEventListener("scroll", () => {
    document.querySelectorAll(".progress").forEach(bar => {
        let position = bar.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.3;
        if(position < screenPosition){
            bar.style.width = bar.getAttribute("data-width");
        }
    });
});