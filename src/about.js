export let aboutDiv = document.createElement("div");
aboutDiv.className = "aboutDiv";


import shopOwner from "./shopOwner.png";
import location from "./locationMap.jpeg";

let aboutHeadline = document.createElement("h1");
aboutHeadline.textContent = "About us";
aboutHeadline.className = "headlineTab";

let historyDiv = document.createElement("div");
historyDiv.className = "historyDiv"
let headerHistory = document.createElement("h2")
headerHistory.textContent = "History"
let aboutText = document.createElement("p");
aboutText.textContent = "Moon's Donuts was established in 1938 by Derek Moon. Moon's Donuts is a single-story donut shop located in Downtown Raccoon City.";
let imgShopOwner = document.createElement("img");
imgShopOwner.src = shopOwner;

let locationDiv = document.createElement("div");
locationDiv.className = "locationDiv"
let headerLocation = document.createElement("h2")
headerLocation.textContent = "Location"
let imgLocation = document.createElement("img");
imgLocation.src = location;
let locationInfo = document.createElement("p");
locationInfo.textContent = "Located in a small plaza in between Park Street and Redstone Street, along with Jim's Crabs and a small women's boutique store called Rich Cloths."


aboutDiv.appendChild(aboutHeadline);
aboutDiv.appendChild(historyDiv);
aboutDiv.appendChild(locationDiv);

historyDiv.appendChild(headerHistory);
historyDiv.appendChild(aboutText);
historyDiv.appendChild(imgShopOwner);

locationDiv.appendChild(headerLocation);
locationDiv.appendChild(imgLocation);
locationDiv.appendChild(locationInfo);
