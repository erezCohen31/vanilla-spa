export function createNavbar(navItems) {
  const nav = document.createElement("nav");
  nav.id = "nav-bar";

  navItems.forEach((item) => {
    const link = createNav(item.href, item.text);
    nav.appendChild(link);
  });

  return nav;
}

function createNav(href, text) {
  const link = document.createElement("a");
  link.href = `#${href}`;
  link.textContent = text;
  return link;
}
