import { createNewsCard } from "../components/newsCard.js";

export function showNews(newsArray) {
  const container = document.createElement("div");
  container.id = "news-container";

  newsArray.forEach((newsItem) => {
    const card = createNewsCard(newsItem);
    container.appendChild(card);
  });
  return container;
}
