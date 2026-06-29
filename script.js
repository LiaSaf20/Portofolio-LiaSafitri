// Efek Mengetik Otomatis (Typewriter Effect)
const texts = ["Front-End Developer", "Web Designer", "Tech Enthusiast"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typewriter").textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        // Jeda sebelum kata berikutnya muncul
        setTimeout(type, 2000); 
    } else {
        setTimeout(type, 100); // Kecepatan mengetik
    }
}

const card = document.querySelector('.id-card');

document.addEventListener('mousemove', (e) => {
    // Efek mengikuti mouse yang lebih halus (slow motion)
    let xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 50;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Jalankan efek mengetik saat web diload
document.addEventListener("DOMContentLoaded", type);

// Efek Animasi Muncul saat di-Scroll (Scroll Reveal)
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Tambahkan event listener untuk mendeteksi scroll
window.addEventListener("scroll", reveal);
reveal(); // Panggil sekali di awal untuk mengecek posisi saat baru load