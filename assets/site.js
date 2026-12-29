"use strict";
const images = {
  "1984": ["23 APR 1984", "Landsat view of Shanghai in 1984, with farmland surrounding the urban core west of the Huangpu River"],
  "2019": ["29 JUL 2019", "Landsat view of Shanghai in 2019, with dense development on both banks of the Huangpu River"]
};
const years = document.querySelector(".figcontrols");
if (years) {
  years.hidden = false;
  for (const button of years.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      const year = button.dataset.year;
      const [date, description] = images[year];
      const photo = document.querySelector("#landsat");
      photo.src = "assets/shanghai-" + year + ".webp";
      photo.alt = description;
      document.querySelector("#capture").textContent = date;
      for (const option of years.querySelectorAll("button")) {
        option.setAttribute("aria-pressed", String(option === button));
      }
    });
  }
}
const filters = document.querySelector(".filters");
if (filters) {
  const count = document.querySelector(".count");
  const articles = Array.from(document.querySelectorAll("[data-topic]"));
  const roleSelect = document.querySelector("#author-role");
  const roleLabel = roleSelect.closest("label");
  let activeTheme = "all";
  function showTheme(theme) {
    activeTheme = theme;
    for (const article of articles) {
      const matchesTheme = theme === "all" || article.dataset.topic === theme;
      const matchesRole = roleSelect.value === "all" || article.dataset.role === roleSelect.value;
      article.hidden = !(matchesTheme && matchesRole);
    }
    for (const group of document.querySelectorAll(".publication-group")) {
      group.hidden = !group.querySelector(".paper:not([hidden])");
    }
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === theme));
    }
    const total = articles.filter(article => !article.hidden).length;
    count.textContent = total === 1 ? "1 record" : total + " records";
  }
  for (const button of filters.querySelectorAll("button")) {
    button.addEventListener("click", () => showTheme(button.dataset.filter));
  }
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.hidden) {
      roleSelect.value = "all";
      showTheme("all");
      target.scrollIntoView();
    }
  });
  showTheme("all");
  roleSelect.addEventListener("change", () => showTheme(activeTheme));
  roleLabel.hidden = false;
  filters.hidden = false;
  count.hidden = false;
}
const diagramLinks = document.querySelectorAll("[data-enlarge]");
if (diagramLinks.length && typeof HTMLDialogElement !== "undefined") {
  const dialog = document.createElement("dialog");
  dialog.className = "figure-dialog";
  dialog.setAttribute("aria-labelledby", "figure-heading");
  dialog.innerHTML = '<div class="dialog-head"><h2 id="figure-heading"></h2><button type="button">Close</button></div><img alt=""><a class="dialog-source">Open full-resolution image ↗</a>';
  document.body.append(dialog);
  const enlarged = dialog.querySelector("img");
  const closeButton = dialog.querySelector("button");
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });
  for (const link of diagramLinks) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const caption = link.closest("figure").querySelector("figcaption");
      dialog.querySelector("h2").textContent = caption.querySelector("span").textContent + " · " + caption.querySelector("a").textContent.replace(" ↗", "");
      enlarged.src = link.href;
      enlarged.alt = link.querySelector("img").alt;
      dialog.querySelector(".dialog-source").href = link.href;
      dialog.showModal();
      closeButton.focus();
    });
  }
}
