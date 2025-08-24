export function createNew(onSubmit) {
  const form = document.createElement("form");
  form.id = "news-form";

  const title = createInput("title", "Title");
  const author = createInput("author", "Author");
  const image = createInput("urlToImage", "Image (URL)", "url");
  const description = createInput("description", "Description");
  const content = createTextarea("content", "Content");

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Create the new";

  form.append(title, author, image, description, content, submitBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newNews = {
      title: title.querySelector("input").value,
      author: author.querySelector("input").value,
      urlToImage: image.querySelector("input").value,
      description: description.querySelector("input").value,
      content: content.querySelector("textarea").value,
    };
    onSubmit(newNews);
    form.reset();
  });

  return form;
}

function createInput(name, labelText, type = "text") {
  const wrapper = document.createElement("div");
  const label = document.createElement("label");
  const input = document.createElement("input");

  label.textContent = labelText;
  label.htmlFor = name;

  input.type = type;
  input.id = name;
  input.name = name;
  input.required = true;

  wrapper.appendChild(label);
  wrapper.appendChild(input);

  return wrapper;
}

function createTextarea(name, labelText) {
  const wrapper = document.createElement("div");
  const label = document.createElement("label");
  const textarea = document.createElement("textarea");

  label.textContent = labelText;
  label.htmlFor = name;

  textarea.id = name;
  textarea.name = name;
  textarea.required = true;

  wrapper.appendChild(label);
  wrapper.appendChild(textarea);

  return wrapper;
}
