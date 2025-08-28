// Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode"); 
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// Load theme from localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

// search bar menu

function myFunction() {
  var input, filter, ul, li, a, i;
  input = document.getElementById("mySearch");
  filter = input.value.toUpperCase();
  ul = document.getElementById("myMenu");
  li = ul.getElementsByTagName("li");
  for (i = 0; i < li.length; i++) {
    a = li[i].getElementsByTagName("a")[0];
    if (a.innerHTML.toUpperCase().indexOf(filter) > -1) {
      li[i].style.display = "";
    } else {
      li[i].style.display = "none";
    }
  }
}

// Image One

let slideIndexOne = 1;
showSlidesOne(slideIndexOne);

function plusSlidesOne(n) {
  showSlidesOne(slideIndexOne += n);
}

function currentSlideOne(n) {
  showSlidesOne(slideIndexOne = n);
}

function showSlidesOne(n) {
  let i;
  let slides = document.getElementsByClassName("mySlidesOne");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndexOne = 1}    
  if (n < 1) {slideIndexOne = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" activeOne", "");
  }
  slides[slideIndexOne-1].style.display = "block";  
  dots[slideIndexOne-1].className += " activeOne";
}


// Image Two

let slideIndexTwo = 1;
showSlidesTwo(slideIndexTwo);

function plusSlidesTwo(n) {
  showSlidesTwo(slideIndexTwo += n);
}

function currentSlideTwo(n) {
  showSlidesTwo(slideIndexTwo = n);
}

function showSlidesTwo(n) {
  let i;
  let slides = document.getElementsByClassName("mySlidesTwo");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndexTwo = 1}
  if (n < 1) {slideIndexTwo = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" activeTwo", "");
  }
  slides[slideIndexTwo-1].style.display = "block";
  dots[slideIndexTwo-1].className += " activeTwo";
  captionText.innerHTML = dots[slideIndexTwo-1].alt;
}

// Modal
const modal = document.getElementById("modal-box");
const openModal = document.getElementById("open-modal");
const closeModal = document.querySelector(".close");

openModal.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; }

// Accordion
document.querySelectorAll(".accordion-header").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    let content = btn.nextElementSibling;
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
});

// Tabs
const tabs = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});





