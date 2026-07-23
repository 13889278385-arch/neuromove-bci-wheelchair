const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll('.site-header nav a[href^="#"]')];

const navigationItems = navLinks
  .map((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    return section ? { link, section } : null;
  })
  .filter(Boolean);

function setActiveNavigation(activeLink) {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveNavigation() {
  if (!navigationItems.length) return;

  const headerHeight = header ? header.offsetHeight : 0;
  const readingLine = window.scrollY + headerHeight + window.innerHeight * 0.22;
  let currentItem = navigationItems[0];

  navigationItems.forEach((item) => {
    if (item.section.offsetTop <= readingLine) currentItem = item;
  });

  const pageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (pageBottom) currentItem = navigationItems[navigationItems.length - 1];

  setActiveNavigation(currentItem.link);
}

let scrollFrame = null;
function requestNavigationUpdate() {
  if (scrollFrame !== null) return;
  scrollFrame = window.requestAnimationFrame(() => {
    updateActiveNavigation();
    scrollFrame = null;
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setActiveNavigation(link));
});

window.addEventListener("scroll", requestNavigationUpdate, { passive: true });
window.addEventListener("resize", requestNavigationUpdate);
window.addEventListener("hashchange", requestNavigationUpdate);
updateActiveNavigation();
