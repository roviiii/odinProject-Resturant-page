import doughImg from "../images/dough.jpg";

export default function createAboutPage() {
  const about = document.createElement("div");
  about.classList.add("about");

  const title = document.createElement("h2");
  title.classList.add("about_title");
  title.textContent = "About Us";

  const img = document.createElement("img");
  img.src = doughImg;
  img.alt = "Hands shaping fresh bread dough";

  const info = document.createElement("div");
  info.classList.add("about_info");

  const heading = document.createElement("h3");
  heading.textContent = "Baked with love, since day one";

  const story = document.createElement("p");
  story.textContent =
    "Rovi Bakery started in a small home kitchen, with a well-loved sourdough starter and a habit of baking far more than one person could eat. What began as loaves shared with friends and neighbours slowly grew into the cozy corner you're in today.";

  const craft = document.createElement("p");
  craft.textContent =
    "We still bake the same way: in small batches, by hand, with simple ingredients and plenty of time. Every morning starts before sunrise, so everything on the counter is fresh when you walk through the door.";

  const invite = document.createElement("p");
  invite.classList.add("about_invite");
  invite.textContent = "So pull up a chair, order something warm, and stay a while.";

  info.append(heading, story, craft, invite);
  about.append(title, img, info);
  return about;
}