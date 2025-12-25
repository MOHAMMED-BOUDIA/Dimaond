window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "1s";
    document.body.style.opacity = "1";
  }, 100);
});

const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully ✔");
    form.reset();
  });
}
const sections = document.querySelectorAll("section");

function revealSections() {
  sections.forEach(section => {
    const position = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 50) {
      section.style.transform = "translateY(0)";
      section.style.opacity = "1";
      section.style.transition = "0.8s";
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);