import breadImg from "../images/bread.jpg";
import cookieImg from "../images/cookie.jpg";
import croissantImg from "../images/crossant.jpg";
import brownieImg from "../images/brownie.jpg";

function item(title, desc, imgURL, alt) {
  return { title, desc, imgURL, alt };
}

const menuItems = [
  item("Our Signature Sourdough", "Our pride and joy. Naturally leavened, hand-shaped every morning, and baked until deeply golden.", breadImg, "Loaf of sourdough bread"),
  item("Brown Butter Chocolate Chip Cookie", "Crisp at the edges, gooey in the middle, and loaded with dark chocolate. Finished with a pinch of sea salt.", cookieImg, "Chocolate chip cookie"),
  item("Classic Butter Croissant", "Layer upon layer of flaky, buttery pastry, laminated by hand over three days and baked fresh each morning.", croissantImg, "Golden butter croissant"),
  item("Fudgy Dark Chocolate Brownie", "Rich, dense, and deeply chocolatey, with a crackly top. Perfect alongside a warm cup of coffee.", brownieImg, "Fudgy chocolate brownie"),
  item("Fudgy Dark Chocolate Brownie", "Rich, dense, and deeply chocolatey, with a crackly top. Perfect alongside a warm cup of coffee.", brownieImg, "Fudgy chocolate brownie")
];

function createMenuItem(menuItem) {
  const card = document.createElement("div");
  card.classList.add("menu_item");

  const img = document.createElement("img");
  img.src = menuItem.imgURL;
  img.alt = menuItem.alt;

  const info = document.createElement("div");
  info.classList.add("menu_item_info");

  const heading = document.createElement("h3");
  heading.textContent = menuItem.title;

  const desc = document.createElement("p");
  desc.textContent = menuItem.desc;

  info.append(heading, desc);
  card.append(img, info);
  return card;
}

export default function createMenuPage() {
  const menu = document.createElement("div");
  menu.classList.add("menu");

  for (const menuItem of menuItems) {
    menu.append(createMenuItem(menuItem));
  }

  return menu;
}