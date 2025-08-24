import { createNavbar } from "./components/navbar.js";
import { showNews } from "./pages/homeNews.js";
import { showNewsForm } from "./pages/addNew.js";

const defaultNavItems = [
  { href: "home", text: "Home" },
  { href: "create", text: "Create a new card" },
];

const sampleNews = [
  {
    title: "Nouvelle importante !",
    author: "Jean Dupont",
    urlToImage: "https://via.placeholder.com/120x80",
    description: "Une courte description",
    content: "Contenu complet de la news",
  },
  {
    title: "Breaking news",
    author: "Alice Martin",
    urlToImage: "https://via.placeholder.com/120x80",
    description: "Description courte",
    content: "Contenu complet",
  },
];

const root = document.getElementById("root");
const main = document.createElement("div");
main.id = "main-content";

const nav = createNavbar(defaultNavItems);
root.prepend(nav);
root.appendChild(main);

function loadPage(page = "#home") {
  main.innerHTML = "";
  let content;

  switch (page) {
    case "#home":
      content = showNews(sampleNews);
      break;

    case "#create":
      content = showNewsForm((newNews) => {
        sampleNews.push(newNews);
        window.location.hash = "#home";
      });
      break;

    default:
      content = document.createElement("div");
      content.textContent = "404 - Page not found";
      break;
  }

  main.appendChild(content);
}

window.addEventListener("hashchange", () => {
  loadPage(window.location.hash);
});

loadPage(window.location.hash);
