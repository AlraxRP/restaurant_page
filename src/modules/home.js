import heroImgSrc from "../imgs/heroImg.jpg";
import americanoImgSrc from "../imgs/americano.jpg";
import coldBrewImgSrc from "../imgs/coldBrew.jpg";
import chocolateDOnutImgSrc from "../imgs/donutChocolate.jpg";

function populateItems()
{
    const itemsContainer = document.createElement("div");
    itemsContainer.className = "itemsContainer";

    const productList = [
        {name: "Chocolate donut", srcImg: chocolateDOnutImgSrc},
        {name: "Cold brew", srcImg: coldBrewImgSrc},
        {name: "Americano", srcImg: americanoImgSrc}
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