import "./styles.css";
import {renderContentHome} from "./modules/home.js";
import {renderContentMenu} from "./modules/menu.js";

const content = document.querySelector("#content");

content.appendChild(renderContentMenu());