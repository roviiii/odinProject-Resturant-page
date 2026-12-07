import "./style.css";
import createHomePage from "./components/main.js";
import createMenuPage from "./components/menu.js";
import createAboutPage from "./components/about.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector(".nav_home_btn");
const menuBtn = document.querySelector(".nav_menu_btn");
const aboutBtn = document.querySelector(".nav_about_btn");

let currentPage = null;

function showPage(createPage) {
  if (createPage === currentPage) return;

  currentPage = createPage;
  content.replaceChildren();
  content.append(createPage());
}

homeBtn.addEventListener("click", () => showPage(createHomePage));
menuBtn.addEventListener("click", () => showPage(createMenuPage));
aboutBtn.addEventListener("click", () => showPage(createAboutPage));

showPage(createHomePage);