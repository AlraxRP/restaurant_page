import heroImgSrc from "../imgs/bunny.jpeg";

function populateItems()
{
    const itemsContainer = document.createElement("div");
    itemsContainer.className = "itemsContainer";

    const productList = [
        {name: "Product 1", srcImg: heroImgSrc},
        {name: "Product 2", srcImg: heroImgSrc},
        {name: "Product 3", srcImg: heroImgSrc}
    ];

    productList.forEach(item => {
        const productCard = document.createElement("div");
        productCard.className = "productCard";

        const productTitle = document.createElement("p");
        productTitle.className = "productTitle";

        const productImg = document.createElement("img");
        productImg.className = "productImg";

        productTitle.textContent = item.name;
        productImg.src = item.srcImg;

        productCard.appendChild(productImg);
        productCard.appendChild(productTitle);

        itemsContainer.appendChild(productCard);
    });

    return itemsContainer;
}

export function renderContentHome()
{
    const container = document.createElement("div");
    container.className = "contentContainer";

    const heroContainer = document.createElement("div");
    heroContainer.className = "heroContainer";

    const heroMessage = document.createElement("p");
    heroMessage.textContent = "Satisfy your hunger."

    const heroImg = document.createElement("img");
    heroImg.src = heroImgSrc;


    const popularItemsContainer = document.createElement("div");
    popularItemsContainer.className = "popularContainer";

    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "Fan favorites";


    heroContainer.appendChild(heroMessage);
    heroContainer.appendChild(heroImg);

    popularItemsContainer.appendChild(sectionTitle);
    popularItemsContainer.appendChild(populateItems());


    container.appendChild(heroContainer);
    container.appendChild(popularItemsContainer);

    return container;
}