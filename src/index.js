import "./styles.css";
import {renderContentHome} from "./modules/home.js";
import {renderContentMenu} from "./modules/menu.js";
import {renderContentContact} from "./modules/contact.js";

const tabs = {
    Home: renderContentHome,
    Menu: renderContentMenu,
    Contact: renderContentContact,
}

const content = document.querySelector("#content");

const navButtons = document.querySelectorAll("nav button");

navButtons.forEach(btn => {
    btn.addEventListener("click", ()=> {
        content.replaceChildren();
        content.appendChild(tabs[btn.dataset.tab]());
    });
});

content.appendChild(renderContentHome());