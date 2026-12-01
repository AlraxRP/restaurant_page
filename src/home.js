export let homeDiv = document.createElement("div");

import moonsDonuts from "./moons-donut.jpeg"; 
import glazedDonut from "./glazed-donut.jpeg";
import chocolateDonut from "./chocolate-donut.jpeg";
import hotChocolate from "./hot-chocolate.jpeg";

let headlineDiv = document.createElement("div");
headlineDiv.className = "headlineDiv";

let headlineText = document.createElement("div");

let slogan = document.createElement("p");
slogan.textContent = "Satisfy your hunger!"
slogan.className = "slogan";

let subText = document.createElement("p");
subText.textContent = "Best donuts in Raccoon City since 1938."
subText.className = "subText";

let imgHeadline = document.createElement("img");
imgHeadline.src = moonsDonuts;


let menuFavoritesDiv = document.createElement("div");
menuFavoritesDiv.className = "menuFavoritesDiv";

let menuFavoritesTitle = document.createElement("h2");
menuFavoritesTitle.textContent = "Fan favorites";

let productContainer = document.createElement("div");
productContainer.className= "productContainer";


let cardProduct = document.createElement("div");
cardProduct.className = "cardProduct";

let imgProduct = document.createElement("img");
imgProduct.src = glazedDonut;

let productName = document.createElement("p");
productName.textContent = "Glazed donut";

headlineText.appendChild(slogan);
headlineText.appendChild(subText);

headlineDiv.appendChild(headlineText);
headlineDiv.appendChild(imgHeadline);

cardProduct.appendChild(imgProduct.cloneNode(true));
cardProduct.appendChild(productName.cloneNode(true));

productContainer.appendChild(cardProduct.cloneNode(true));

cardProduct.replaceChildren();
imgProduct.src = chocolateDonut;
productName.textContent = "Chocolate donut";

cardProduct.appendChild(imgProduct.cloneNode(true));
cardProduct.appendChild(productName.cloneNode(true));

productContainer.appendChild(cardProduct.cloneNode(true));

cardProduct.replaceChildren();
imgProduct.src = hotChocolate;
productName.textContent = "Hot chocolate";

cardProduct.appendChild(imgProduct.cloneNode(true));
cardProduct.appendChild(productName.cloneNode(true));

productContainer.appendChild(cardProduct.cloneNode(true));


menuFavoritesDiv.appendChild(menuFavoritesTitle);
menuFavoritesDiv.appendChild(productContainer);

homeDiv.appendChild(headlineDiv);
homeDiv.appendChild(menuFavoritesDiv);
