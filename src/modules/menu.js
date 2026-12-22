const products = [
    {name: "Chocolate", description: "glazed donut", price: "1.99", category: "Bakery"},
    {name: "Strawberry", description: "glazed donut", price: "1.99", category: "Bakery"},
    {name: "Vanilla", description: "glazed donut", price: "1.99", category: "Bakery"},
    {name: "", description: "glazed donut", price: "1.99", category: "Bakery"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Bakery"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Cold drinks"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Cold drinks"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Cold drinks"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Hot drinks"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Hot drinks"},
    {name: "glaxed", description: "glazed donut", price: "1.99", category: "Hot drinks"},
];

function getProductCategories(productsList)
{
    return productsList.filter((value, index, self) => {
        return self.findIndex(item => item.category === value.category) === index;
    }).map( product => product.category);
}

function createSidebarlist()
{
    const buttonList = document.createElement("ul");
    buttonList.className = "buttonList";

    getProductCategories(products).forEach(element => {
        const li = document.createElement("li");
        const liButton = document.createElement("button");

        liButton.textContent = element;

        li.appendChild(liButton);
        buttonList.appendChild(li);
    });

    return buttonList;
}

export function renderContentMenu()
{
    const container = document.createElement("div");
    container.className = "contentContainerMenu";

    const sideBarContainer = document.createElement("div");
    sideBarContainer.className = "sideBarContainer";


    const productsContainer = document.createElement("div");
    productsContainer.className = "productsContainer";

    products.forEach(item => {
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
    

    container.appendChild(sideBarContainer);
    sideBarContainer.appendChild(createSidebarlist());

    container.appendChild(productsContainer);


    return container;
}