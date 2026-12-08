export let contactDiv = document.createElement("div");
contactDiv.className ="contactDiv";

import contactA from "./shopOwner.png";
import contactB from "./contact-img.jpeg";

let contactHeadline = document.createElement("h1");
contactHeadline.textContent = "Contact";
contactHeadline.className = "contactHeadline";

let contactsContainer = document.createElement("div");
contactsContainer.className = "contactsContainer";

let contactCard = document.createElement("div");
contactCard.className = "contactCard";

let contactPic = document.createElement("img");
contactPic.src = contactA;

let contactInfo = document.createElement("div");
let contactName = document.createElement("h2");
contactName.textContent = "Derek Moon";
let contactPhone = document.createElement("p");
contactPhone.textContent = "12394333";
let contactEMail = document.createElement("p");
contactEMail.textContent = "Derek_Moon@mail.com";


contactInfo.appendChild(contactName.cloneNode(true));
contactInfo.appendChild(contactPhone.cloneNode(true));
contactInfo.appendChild(contactEMail.cloneNode(true));

contactCard.appendChild(contactPic.cloneNode(true));
contactCard.appendChild(contactInfo.cloneNode(true));

contactsContainer.appendChild(contactCard.cloneNode(true));


contactInfo.replaceChildren();
contactCard.replaceChildren();

contactPic.src = contactB;
contactName.textContent = "Jill Valentine";
contactPhone.textContent = "55593793";
contactEMail.textContent = "ValentineJill@mail.com";

contactInfo.appendChild(contactName.cloneNode(true));
contactInfo.appendChild(contactPhone.cloneNode(true));
contactInfo.appendChild(contactEMail.cloneNode(true));

contactCard.appendChild(contactPic.cloneNode(true));
contactCard.appendChild(contactInfo.cloneNode(true));

contactsContainer.appendChild(contactCard.cloneNode(true));

contactDiv.appendChild(contactHeadline);
contactDiv.appendChild(contactsContainer);