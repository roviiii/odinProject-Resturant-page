

export default function createHomePage() {
  const page = document.createDocumentFragment();

  const heading = document.createElement("h1");
  heading.textContent = " Rovi Bakery ";

  const text = document.createElement("p");
  text.textContent = " Freshly baked pastries, warm coffee, and a quiet place to slow down when life is moving too fast. ";

  const additionalInfo = document.createElement("div");
  additionalInfo.classList.add("additionalInfo")

  const subSection1=document.createElement("div");
  subSection1.classList.add("subSection")
  const first_H=document.createElement("h4");
  first_H.textContent="opening times";
  const first_P=document.createElement("p");
  first_P.textContent="weekdays: 9am-5pm ";
  subSection1.append(first_H,first_P)


  const subSection2=document.createElement("div");
  subSection2.classList.add("subSection")
  const second_H=document.createElement("h4");
  second_H.textContent="address";
  const second_P=document.createElement("p");
  second_P.textContent="somewhere nice in london ";
  subSection2.append(second_H,second_P)


  additionalInfo.append(subSection1,subSection2)

  page.append(heading, text,additionalInfo);
  return page;
}