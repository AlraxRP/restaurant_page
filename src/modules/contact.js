export function renderContentContact()
{
    const contacts = [
        {name: "Leon Redfield", phone: "123456", email: "leonRedfield@mail.com"},
        {name: "Chris Valentine", phone: "847393", email: "ChrisVal@mail.com"},
        {name: "Sherry Wesker", phone: "947234", email: "SherryW21@mail.com"},
    ];

    const container = document.createElement("div");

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

        imgContact.src = "";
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