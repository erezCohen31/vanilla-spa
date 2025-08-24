import { createNewsDetail } from "../components/newsDetail.js";

export function showNewsDetail(card) {
  const container = document.createElement("div");
  container.id = "container-detail";
  const detail = createNewsDetail(card);
  container.appendChild(detail);
  return container;
}
