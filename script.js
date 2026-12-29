// =====================================
// FOOTER CURRENT YEAR
// =====================================

document.getElementById("year").textContent = new Date().getFullYear();

// =====================================
// NAVBAR ACTIVE LINK
// =====================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link-item");

window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// =====================================
// CLOSE MOBILE NAVBAR AFTER CLICK
// =====================================

const navbarLinks = document.querySelectorAll(".nav-link-item");
const navbarCollapse = document.getElementById("mainNavbar");

navbarLinks.forEach((link) => {
  link.addEventListener("click", function () {
    if (window.innerWidth < 992) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

      bsCollapse.hide();
    }
  });
});
