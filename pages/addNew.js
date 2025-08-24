import { createNew } from "../components/newsForm.js";

export function showNewsForm(onSubmit) {
  const container = document.createElement("div");
  container.id = "container-form";
  const form = createNew(onSubmit);
  container.appendChild(form);
  return container;
}
