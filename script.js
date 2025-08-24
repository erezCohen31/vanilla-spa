import { createNavbar } from "./components/navbar.js";
import { showNews } from "./pages/homeNews.js";
import { showNewsForm } from "./pages/addNew.js";
import { showNewsDetail } from "./pages/detail.js";
import { getNews } from "./api.js";

const defaultNavItems = [
  { href: "home", text: "Home" },
  { href: "create", text: "Create a new card" },
];

const root = document.getElementById("root");
const main = document.createElement("div");
main.id = "main-content";

const nav = createNavbar(defaultNavItems);
root.prepend(nav);
root.appendChild(main);

let sampleNews = [];

async function initNews() {
  localStorage.clear();
  const storedNews = localStorage.getItem("news");
  if (storedNews) {
    sampleNews = JSON.parse(storedNews);
  } else {
    sampleNews = await getNews();
    localStorage.setItem("news", JSON.stringify(sampleNews));
  }

  loadPage(window.location.hash || "#home");
}

function updateNewsStorage(newsArray) {
  localStorage.setItem("news", JSON.stringify(newsArray));
}

function loadPage(page = "#home") {
  main.innerHTML = "";
  let content;

  switch (true) {
    case page === "#home":
      content = showNews(sampleNews);
      break;

    case page === "#create":
      content = showNewsForm((newNews) => {
        sampleNews.push(newNews);
        updateNewsStorage(sampleNews);
        window.location.hash = "#home";
      });
      break;

    case page.startsWith("#detail-"):
      const key = decodeURIComponent(page.replace("#detail-", ""));
      console.log(key);

      const newsItem = sampleNews.find((n) => n.id === key || n.title === key);

      if (newsItem) {
        content = showNewsDetail(newsItem);
      } else {
        content = document.createElement("div");
        content.textContent = "News not found";
      }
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

await initNews();
