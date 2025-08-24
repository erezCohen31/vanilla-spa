export function createNewsCard(newsItem) {
  const card = document.createElement("div");
  card.className = "news-card";

  const img = document.createElement("img");
  img.src = newsItem.urlToImage || "assets/images/default.png";
  img.alt = newsItem.title;

  card.appendChild(img);

  const textContainer = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = newsItem.title;
  textContainer.appendChild(title);

  const author = document.createElement("p");
  author.textContent = `Author : ${newsItem.author || "Uknown"}`;
  textContainer.appendChild(author);

  card.appendChild(textContainer);

  card.addEventListener("click", () => {
    window.location.hash = `#detail-${newsItem.id || newsItem.title}`;
    sessionStorage.setItem("selectedNews", JSON.stringify(newsItem));
  });

  return card;
}
