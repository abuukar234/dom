
let title = document.getElementById("mainTitle");
title.innerText = "Welcome to JavaScript DOM";

let intro = document.getElementById("introText");
intro.textContent = "Practice DOM manipulation today.";


let message = document.getElementById("messageBox");
message.innerHTML = "<strong>Learning JavaScript is fun!</strong>";


let link = document.getElementById("learnLink");
link.setAttribute("class", "highlight");


let hrefValue = link.href;
document.getElementById("linkText").innerText = hrefValue;


let about = document.getElementById("aboutText");
about.style.color = "blue";


let notice = document.getElementById("noticeBox");
notice.style.backgroundColor = "lightgreen";


let cards = document.getElementsByClassName("card");
for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}


let headings = document.getElementsByTagName("h2");
for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}


let firstSkill = document.querySelector(".skill");
firstSkill.style.color = "red";


let skills = document.querySelectorAll(".skill");
for (let i = 0; i < skills.length; i++) {
    skills[i].style.margin = "10px";
}


let skillList = document.getElementById("skillList");
let pythonSkill = document.createElement("li");
pythonSkill.innerText = "Python";
skillList.appendChild(pythonSkill);


let noteBox = document.getElementById("noteBox");
let oldNote = document.getElementById("oldNote");
noteBox.removeChild(oldNote);


let updateBox = document.getElementById("updateBox");
let oldMessage = document.getElementById("oldMessage");
let newMessage = document.createElement("p");
newMessage.innerText = "Registration is now open.";


let cssSkill = document.getElementById("cssSkill");
let gitSkill = document.createElement("li");
gitSkill.innerText = "Git";
skillList.insertBefore(gitSkill, cssSkill);


let messageHTML = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = messageHTML;


link.style.textDecoration = "none";


let firstParagraph = document.querySelector("p");
firstParagraph.innerText = "Welcome, web developers!";

let allCards = document.querySelectorAll("div.card");
for (let i = 0; i < allCards.length; i++) {
    allCards[i].style.backgroundColor = "lightblue";
}


let paragraphs = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}


let aboutSection = document.getElementById("aboutSection");
let newParagraph = document.createElement("p");
newParagraph.innerText = "We offer beginner-friendly courses.";
aboutSection.appendChild(newParagraph);


let jsSkill = document.getElementById("jsSkill");
jsSkill.remove();


let firstCard = document.querySelector(".card");
firstCard.remove();


let htmlSkill = document.getElementById("htmlSkill");
let webDesignSkill = document.createElement("li");
webDesignSkill.innerText = "Web Design";
skillList.replaceChild(webDesignSkill, htmlSkill);


let importantMessage = document.createElement("p");
importantMessage.innerText = "Important update!";
updateBox.insertBefore(importantMessage, oldMessage);


updateBox.replaceChild(newMessage, oldMessage);