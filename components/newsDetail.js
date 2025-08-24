export function createNewsDetail(newsItem) {
  const detail = document.createElement("div");
  detail.id = "detail-new";

  const img = document.createElement("img");
  img.src = newsItem.urlToImage || "assets/images/default.png";
  img.alt = newsItem.title;

  detail.appendChild(img);

  const textContainer = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = newsItem.title;
  textContainer.appendChild(title);

  const author = document.createElement("p");
  author.textContent = `Author : ${newsItem.author || "Uknown"}`;
  textContainer.appendChild(author);

  const description = document.createElement("p");
  description.textContent = newsItem.description;
  textContainer.appendChild(description);

  const content = document.createElement("p");
  content.textContent = newsItem.content;
  textContainer.appendChild(content);

  detail.appendChild(textContainer);

  detail.addEventListener("click", () => {
    window.location.hash = `#home`;
    sessionStorage.setItem("selectedNews", JSON.stringify(newsItem));
  });
  return detail;
}
