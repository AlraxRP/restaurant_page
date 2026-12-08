export let menuDiv = document.createElement("div");

import glazedDonut from "./glazed-donut.jpeg";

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
    {product: "Chocolate", description: "Chocolate flavored donut covered with sprinkles", price: "1.99", src: glazedDonut},
    {product: "Cream-filled doughnuts", description: "Donut coated with sugar glazed", price: "3.99", src: glazedDonut},
    {product: "Cinnamon sugar", description: "Donut coated with sugar glazed", price: "1.99", src: glazedDonut},
    {product: "Chocolate froasted", description: "Donut coated with sugar glazed", price: "2.99", src: glazedDonut},
    {product: "Vanilla froasted", description: "Donut coated with sugar glazed", price: "2.99", src: glazedDonut},
    {product: "Strawberry froasted", description: "Donut coated with sugar glazed", price: "2.99", src: glazedDonut}
];

let contentHotDrinks = [
    {product: "American", description: "Vanilla flavored donut coated with sugar glazed", price: "1.99", src: glazedDonut},
    {product: "Latte", description: "Chocolate flavored donut covered with sprinkles", price: "1.99", src: glazedDonut},
    {product: "Mocha", description: "Donut coated with sugar glazed", price: "3.99", src: glazedDonut},
    {product: "Hot chocolate", description: "Donut coated with sugar glazed", price: "1.99", src: glazedDonut},
    {product: "Vanilla moka", description: "Donut coated with sugar glazed", price: "2.99", src: glazedDonut},
];

let contentColdDrinks = [
    {product: "Cold brew", description: "Vanilla flavored donut coated with sugar glazed", price: "1.99", src: glazedDonut},
    {product: "Frapuccino mocha", description: "Chocolate flavored donut covered with sprinkles", price: "1.99", src: glazedDonut},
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

