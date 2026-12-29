let currentIndex = 0;
const slides = document.querySelectorAll('.menu-img');
const slider = document.getElementById('slider');
const dotsContainer = document.getElementById('dotsContainer');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

// Create dots dynamically based on the number of slides
if (dotsContainer) {
    dotsContainer.innerHTML = ""; // Clear existing dots
    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.onclick = () => showSlide(i);
        dotsContainer.appendChild(dot);
    });
}
const dots = document.querySelectorAll('.dot');

// Function to handle moving the slides on the board
function showSlide(index) {
    // Wrap around logic
    if (index >= slides.length) currentIndex = 0;
    else if (index < 0) currentIndex = slides.length - 1;
    else currentIndex = index;

    // FIX FOR LTR: movement is negative to go from left to right
    const percentage = -(currentIndex * 100);
    if (slider) {
        slider.style.transform = `translateX(${percentage}%)`;
    }
    
    // Update active dot status
    if (dots.length > 0) {
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }
}

// Function to move by step (prev/next on board)
function moveSlide(step) { showSlide(currentIndex + step); }

// --- Lightbox (Full Screen) Functions ---

function openLightbox(index) {
    currentIndex = index; // Set current index to the image that was clicked
    lightbox.style.display = "flex";
    updateLightbox();
}

function updateLightbox() {
    if (lightboxImg && slides[currentIndex]) {
        lightboxImg.src = slides[currentIndex].src;
    }
}

// Function to navigate inside the Full Screen Lightbox
function changeLightboxSlide(step) {
    currentIndex += step;
    
    // Wrap around for Lightbox
    if (currentIndex >= slides.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    
    updateLightbox();
    showSlide(currentIndex); // Keep the background slider synchronized
}

function closeLightbox() {
    lightbox.style.display = "none";
}

// Close lightbox on click outside the image
if (lightbox) {
    window.onclick = function(event) { 
        if (event.target == lightbox) closeLightbox(); 
    }
}

// Keyboard Support
document.onkeydown = (e) => {
    // If lightbox is open
    if (lightbox && lightbox.style.display === "flex") {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") changeLightboxSlide(-1); // Next on Lightbox
        if (e.key === "ArrowRight") changeLightboxSlide(1); // Previous on Lightbox
    } else {
        // Normal board slider keyboard navigation
        if (e.key === "ArrowLeft") moveSlide(-1);
        if (e.key === "ArrowRight") moveSlide(1);
    }
};
//---------------------------------------------------------------
// start sign in
 const loginForm = document.getElementById('loginForm');
    const logoutSection = document.getElementById('logoutSection');

    // عند الضغط على زر دخول
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // منع الصفحة من التحميل (عشان ده تجريبي)
        
        // إخفاء نموذج الدخول وإظهار قسم الخروج
        loginForm.classList.add('hidden');
        logoutSection.classList.remove('hidden');
    });

    // دالة تسجيل الخروج (اللي استدعيناها في الـ HTML بـ onclick)
    function toggleView() {
        logoutSection.classList.add('hidden');
        loginForm.classList.remove('hidden');
    }
    
// Start on the first slide
showSlide(0);

document.addEventListener("DOMContentLoaded", () => {

  const items = document.querySelectorAll(".scroll-item");

  function reveal() {
    items.forEach((item) => {
      const windowHeight = window.innerHeight;
      const elementTop = item.getBoundingClientRect().top;

      if (elementTop < windowHeight - 100) {
        item.classList.add("show");
      }
    });
  }

  // أول ما الصفحة تفتح
  reveal();

  // أثناء السكروول
  window.addEventListener("scroll", reveal);

});
document.addEventListener('DOMContentLoaded', function () {
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = width;
    }, 200);
  });
});
