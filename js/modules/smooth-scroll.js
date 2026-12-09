export default function smoothScroll() {
  const links_internos = document.querySelectorAll('[data-menu="suave"] a');

  function scrollSection(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    const section = document.querySelector(href);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  links_internos.forEach((i) => {
    i.addEventListener("click", scrollSection);
  });
}
