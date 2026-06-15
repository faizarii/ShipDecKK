// Switching Page Animation
window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
});
  
// Hamburger navbar
document.getElementById("hamburger").addEventListener("click", function () {
  document.getElementById("nav-links").classList.toggle("show");
});

// Slideshow
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-img');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

setInterval(nextSlide, 2000);

// Filter Catalog
const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.vessel-card');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    const filter = btn.getAttribute('data-filter');

    cards.forEach(card => {
      const category = card.getAttribute('data-category');

      if (filter === 'All' || filter === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Validate & Clear Form
function validateAll(){
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const number = document.getElementById("number").value.trim();
  const birthday = document.getElementById("birthday").value;
  const interest = document.getElementById("interest").value;

  const today = new Date();
  const birthDate = new Date(birthday);
  const eighteenYearsAgo = new Date();
  eighteenYearsAgo.setFullYear(today.getFullYear() - 18);

  document.getElementById("error-name").innerText = ""
  document.getElementById("error-email").innerText = ""
  document.getElementById("error-number").innerText = ""
  document.getElementById("error-birthday").innerText = ""
  document.getElementById("error-interest").innerText = ""

  let valid = true;

  if(name == ""){
    document.getElementById("error-name").innerText = "Error! Name can't be empty."
    valid = false
  } else if(name.split(" ").length < 2){
    document.getElementById("error-name").innerText = "Error! Name too short."
    valid = false
  }

  if(email == ""){
    document.getElementById("error-email").innerText = "Error! Email can't be empty."
    valid = false
  } else if(!/@[\w.-]+\.(com|id)$/.test(email)){
    document.getElementById("error-email").innerText = "Error! Email does not match the format."
    valid = false
  }

  if(number == ""){
    document.getElementById("error-number").innerText = "Error! Phone Number can't be empty."
    valid = false
  } else if(!/^(\+|0)\d{10,15}$/.test(number)){
    document.getElementById("error-number").innerText = "Error! Phone number must start with + and be 10-15 digits long.";
    valid = false
  }

  if(birthday == ""){
    document.getElementById("error-birthday").innerText = "Error! Date of Birth can't be empty."
    valid = false
  } else if (birthDate > eighteenYearsAgo) {
    document.getElementById("error-birthday").innerText = "Error! You must be at least 18 years old to subscribe.";
    valid = false;
  }

  if(interest == "none"){
    document.getElementById("error-interest").innerText = "Error! Please select an Area of Interest."
    valid = false
  }

  if(valid){
    alert("Thank You For Signing Up To Our Newsletter!")
    document.getElementById("subscribe-form").submit()
  }
}

function resetForm(){
  document.getElementById("name").value = ""
  document.getElementById("email").value = ""
  document.getElementById("number").value = ""
  document.getElementById("birthday").value = ""
  document.getElementById("interest").value = "none"

  document.getElementById("error-name").innerText= ""
  document.getElementById("error-email").innerText = ""
  document.getElementById("error-number").innerText = ""
  document.getElementById("error-birthday").innerText = ""
  document.getElementById("error-interest").innerText = ""
}
