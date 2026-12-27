import birdImg from "../imgs/bird.jpg";
import bunnyImg from "../imgs/bunny.jpeg";
import catImg from "../imgs/cat.jpg";

export function renderContentContact()
{
    const contacts = [
        {name: "Leon Redfield", phone: "123456", email: "leonRedfield@mail.com", srcImg: birdImg},
        {name: "Chris Valentine", phone: "847393", email: "ChrisVal@mail.com", srcImg: bunnyImg},
        {name: "Sherry Muller", phone: "947234", email: "SherryM21@mail.com", srcImg: catImg},
    ];

    const container = document.createElement("div");
    container.className = "contactContainer";

    contacts.forEach(contact => {
        const contactCard = document.createElement("div");
        contactCard.className = "contactCard";

        const imgContact = document.createElement("img");
        imgContact.className = "imgContact";
        
        const infoContainer = document.createElement("div");
        infoContainer.className = "infoContainer";

        const contactName = document.createElement("p");
        contactName.className = "contactName";

        const contactPhone = document.createElement("p");
        contactPhone.className = "contactPhone";

        const contactEmail = document.createElement("p");
        contactEmail.className = contactEmail;

        imgContact.src = contact.srcImg;
        contactName.textContent = contact.name;
        contactPhone.textContent = contact.phone;
        contactEmail.textContent = contact.email;

        infoContainer.appendChild(contactName);
        infoContainer.appendChild(contactPhone);
        infoContainer.appendChild(contactEmail);

        contactCard.appendChild(imgContact);
        contactCard.appendChild(infoContainer);

        container.appendChild(contactCard);
    });

    return container;
}