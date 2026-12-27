const products = [
    {name: "Chocolate donut", description: "Fluffy house-made donut with a reach chocolate glaze.", price: "2.99", category: "Bakery"},
    {name: "Strawberry donut", description: "Fluffy house-made donut with a reach strawberry glaze.", price: "22.99", category: "Bakery"},
    {name: "Vanilla donut", description: "Fluffy house-made donut with a reach vanilla glaze.", price: "2.99", category: "Bakery"},
    {name: "Apple fritter", description: "Crispy-edged,soft-centered donut dough studded with warm cinnamon apples and vanilla glaze.", price: "3.99", category: "Bakery"},
    {name: "Bagel", description: "Freshly baked, golden-toasted bagel served with whipped cream cheese.", price: "1.99", category: "Bakery"},
    {name: "Cold brew", description: "Slow-steeped cold-water coffee infusion over ice.", price: "2.99", category: "Cold drinks"},
    {name: "Frapuccino", description: "Ice-blended coffee and milk with a smooth, slushy finish and whipped cream.", price: "5.99", category: "Cold drinks"},
    {name: "Iced cofee", description: "Freshly brewed coffee poured over ice ", price: "3.99", category: "Cold drinks"},
    {name: "Americano", description: "Rich espresso diluted with hot water", price: "3.99", category: "Hot drinks"},
    {name: "Cappuccino", description: "Rich espresso topped with a balanced layer of steamed milk and a thick, airy foam cap.", price: "5.99", category: "Hot drinks"},
    {name: "Latte", description: "Espresso layered with silky steamed milk and a light crown of foam.", price: "4.99", category: "Hot drinks"},
];

function getProductCategories(productsList)
{
    return productsList.filter((value, index, self) => {
        return self.findIndex(item => item.category === value.category) === index;
    }).map( product => product.category);
}

function createSidebarlist(productsContainer)
{
    const buttonList = document.createElement("ul");
    buttonList.className = "buttonList";

    getProductCategories(products).forEach(element => {
        const li = document.createElement("li");
        const liButton = document.createElement("button");

        liButton.textContent = element;

        liButton.addEventListener("click", () => {
            showCategoryItems(productsContainer, liButton.textContent);
        });

        li.appendChild(liButton);
        buttonList.appendChild(li);
    });

    return buttonList;
}

function getCategoryItems(category)
{
    return products.filter(item => item.category == category);
}

function showCategoryItems(productsContainer, category)
{
    const itemsCategory = getCategoryItems(category)

    productsContainer.replaceChildren();

    itemsCategory.forEach(item => {
        const productCard = document.createElement("div");
        productCard.className = "productCard";

        const titleCard = document.createElement("p");
        titleCard.className = "titleCard";

        const infoCard = document.createElement("p");
        infoCard.className = "infoCard";

        const priceCard = document.createElement("p");
        priceCard.className = "priceCard";

        titleCard.textContent = item.name;
        infoCard.textContent = item.description;
        priceCard.textContent = item.price;

        productCard.appendChild(titleCard);
        productCard.appendChild(infoCard);
        productCard.appendChild(priceCard);

        productsContainer.appendChild(productCard);
    });
}

export function renderContentMenu()
{
    const container = document.createElement("div");
    container.className = "contentContainerMenu";

    const sideBarContainer = document.createElement("div");
    sideBarContainer.className = "sideBarContainer";


    const productsContainer = document.createElement("div");
    productsContainer.className = "productsContainer";


    container.appendChild(sideBarContainer);
    sideBarContainer.appendChild(createSidebarlist(productsContainer));

    container.appendChild(productsContainer);
    showCategoryItems(productsContainer, getProductCategories(products)[0]);

    return container;
}