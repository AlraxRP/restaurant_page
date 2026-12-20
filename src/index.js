import "./styles.css";
import {renderContent} from "./modules/home.js";

const content = document.querySelector("#content");

content.appendChild(renderContent());