export let menuDiv = document.createElement("div");

import glazedDonut from "./glazed-donut.jpeg";
import chocolate from "./chocolate-donut.jpeg";
import creamFilledDoughnuts from "./cream-filled-doughnuts.jpg";
import cinnamonSugar from "./cinnamon-sugar.jpeg";
import chocolateFrosted from "./chocolate-frosted.jpg";
import vanillaFrosted from "./vanilla-frosted.jpg";
import strawberryFrosted from "./strawberry-frosted.jpeg";
import americano from "./americano.jpeg";
import latte from "./latte.jpeg";
import mocha from "./mocha.jpeg";
import hotChocolate from "./hot-chocolate.jpeg";
import vanillaMocha from "./vanilla-mocha.jpeg";
import coldBrew from "./cold-brew.jpg";
import frapuccinoMocha from "./frapuccino-mocha.jpeg";

let menuHeadline = document.createElement("h1");
menuHeadline.textContent = "Menu";

let sidebar = document.createElement("div");
sidebar.className = "sidebar";

let content = document.createElement("div");
content.className = "content"; 


let navSidebar = document.createElement("nav");
let ul = document.createElement("ul");

let navItems = [
    {name: "Donuts"},
    {name: "Hot Drinks"},
    {name: "Cold Drinks"}
];

navItems.forEach(item => {
    let li = document.createElement("li");
    let button = document.createElement("button");

    button.textContent = item.name;
    button.dataset.category = item.name;
    button.addEventListener("click", () => {
        content.replaceChildren();
        displayProducts(productList[button.dataset.category]);
    });
    
    li.appendChild(button);
    ul.appendChild(li);
});

navSidebar.appendChild(ul);
sidebar.appendChild(navSidebar);


let contentDonuts = [
    {product: "Glazed", description: "Vanilla flavored donut coated with sugar glazed", price: "1.99", src: glazedDonut},
    {product: "Chocolate", description: "Chocolate flavored donut covered with sprinkles", price: "1.99", src: chocolate},
    {product: "Cream-filled doughnuts", description: "Yeast dough packed with vanilla cream and dusted with powdered sugar", price: "3.99", src: creamFilledDoughnuts},
    {product: "Cinnamon sugar", description: "Donut coated with sugar and cinnamon", price: "1.99", src: cinnamonSugar},
    {product: "Chocolate frosted", description: "Donut topped with smooth chocolate frosting", price: "2.99", src: chocolateFrosted},
    {product: "Vanilla frosted", description: "Donut topped with smooth vanilla frosting with sprinkles", price: "2.99", src: vanillaFrosted},
    {product: "Strawberry frosted", description: "Donut topped with smooth strawberry frosting", price: "2.99", src: strawberryFrosted}
];

let contentHotDrinks = [
    {product: "Americano", description: "Rich espresso topped with hot water for a smooth, bold cup with a clean finish.", price: "1.99", src: americano},
    {product: "Latte", description: "Double shot of rich espresso combined with silky steamed milk and a light layer of foam.", price: "1.99", src: latte},
    {product: "Mocha", description: "Rich espresso, smooth chocolate, with milk topped with whipped cream.", price: "3.99", src: mocha},
    {product: "Hot chocolate", description: "Velvety steamed milk with rich cocoa, topped with marshmallows.", price: "1.99", src: hotChocolate},
    {product: "Vanilla mocha", description: "Rich espresso, smooth chocolate, and sweet vanilla steamed with milk.", price: "2.99", src: vanillaMocha},
];

let contentColdDrinks = [
    {product: "Cold brew", description: "Coffe slow-steeped for up to 24 hours in cold water. Served over ice.", price: "3.99", src: coldBrew},
    {product: "Frapuccino mocha", description: "Rosty blend of rich chocolate, bold coffee, milk, and ice, topped with whipped cream and chocolate.", price: "4.99", src: frapuccinoMocha},
];

function displayProducts(productList)
{
    productList.forEach(item => {
        let card = document.createElement("div");
        let productImg = document.createElement("img");
        let productName = document.createElement("p");

        productImg.src = item.src;
        productName.textContent = item.product;

        card.appendChild(productImg);
        card.appendChild(productName);

        content.appendChild(card);
    });
}

let productList = {
    "Donuts" : contentDonuts,
    "Hot Drinks": contentHotDrinks,
    "Cold Drinks": contentColdDrinks
};

menuDiv.appendChild(menuHeadline);
menuDiv.appendChild(sidebar);
menuDiv.appendChild(content);

