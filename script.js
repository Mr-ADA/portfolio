// Fade sections in as they enter the viewport and out as they leave it.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    target.classList.toggle("show", isIntersecting);
  });
});

document.querySelectorAll(".hidden").forEach((element) => {
  revealObserver.observe(element);
});
