import "./style.css";
import createHomePage from "./components/main.js"

const content = document.querySelector("#content");




function clearContent(){
   content.replaceChildren();
}

function addToContent(element){
    clearContent();
    content.append(element)
}

addToContent(createHomePage());