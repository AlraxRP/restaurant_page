import "./styles.css";
import {renderContentHome} from "./modules/home.js";
import {renderContentMenu} from "./modules/menu.js";
import {renderContentContact} from "./modules/contact.js";

const content = document.querySelector("#content");

content.appendChild(renderContentContact());