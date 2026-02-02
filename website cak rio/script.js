// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 50){
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ================= TESTIMONI FINAL ================= */
let selectedRating = 0;
let testimonialSwiper;

document.addEventListener("DOMContentLoaded", () => {
  testimonialSwiper = new Swiper(".testimonial-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints:{
      768:{ slidesPerView:2 },
      992:{ slidesPerView:3 }
    }
  });

  const data = JSON.parse(localStorage.getItem("testimonials")) || [];
  data.reverse().forEach(showTestimonial);

  document.querySelectorAll(".rating-input span").forEach((star, i) => {
    star.addEventListener("click", () => {
      selectedRating = i + 1;
      document.querySelectorAll(".rating-input span")
        .forEach((s, idx) => s.classList.toggle("active", idx < selectedRating));
    });
  });
});

function addTestimonial(){
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if(!name || !message || selectedRating === 0){
    alert("Lengkapi nama, ulasan, dan rating ⭐");
    return;
  }

  const testimonial = { name, message, rating: selectedRating };
  const data = JSON.parse(localStorage.getItem("testimonials")) || [];
  data.push(testimonial);
  localStorage.setItem("testimonials", JSON.stringify(data));

  showTestimonial(testimonial, true);
  resetForm();
}

function showTestimonial({name, message, rating}, prepend=false){
  const slide = `
    <div class="swiper-slide">
      <div class="testimonial-card">
        <h6>${name}</h6>
        <div class="testimonial-stars">${"★".repeat(rating)}${"☆".repeat(5-rating)}</div>
        <p>"${message}"</p>
      </div>
    </div>
  `;

  prepend
    ? testimonialSwiper.prependSlide(slide)
    : testimonialSwiper.appendSlide(slide);
}

function resetForm(){
  document.getElementById("name").value="";
  document.getElementById("message").value="";
  selectedRating=0;
  document.querySelectorAll(".rating-input span").forEach(s=>s.classList.remove("active"));
}
