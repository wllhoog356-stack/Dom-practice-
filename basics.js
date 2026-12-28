
// JavaScript DOM Manipulation
// Answers to Questions 1–25

// 1. innerText
document.getElementById("mainTitle").innerText =
    "Welcome to JavaScript DOM";

// 2. textContent
document.getElementById("introText").textContent =
    "Practice DOM manipulation today.";

// 3. innerHTML
document.getElementById("messageBox").innerHTML =
    "<strong>Learning JavaScript is fun!</strong>";


document.getElementById("learnLink")
    .setAttribute("class", "highlight");

const linkHref = document.getElementById("learnLink")
    .getAttribute("href");

document.getElementById("linkText").innerText = linkHref;


document.getElementById("aboutText").style.color = "blue";


document.getElementById("noticeBox")
    .style.backgroundColor = "lightgreen";

const courseCards =
    document.getElementsByClassName("card");

for (let i = 0; i < courseCards.length; i++) {
    courseCards[i].style.border = "3px dashed black";
}




const h2Headings =
    document.getElementsByTagName("h2");

for (let i = 0; i < h2Headings.length; i++) {
    h2Headings[i].style.fontStyle = "italic";
}



document.querySelector("li.skill").style.color = "red";


document.querySelectorAll("li.skill").forEach(function(skill) {
    skill.style.margin = "10px";
});


const pythonSkill = document.createElement("li");

pythonSkill.textContent = "Python";

document.getElementById("skillList")
    .appendChild(pythonSkill);


const noteBox = document.getElementById("noteBox");
const oldNote = document.getElementById("oldNote");

noteBox.removeChild(oldNote);





const gitSkill = document.createElement("li");

gitSkill.textContent = "Git";

const skillList = document.getElementById("skillList");
const cssSkill = document.getElementById("cssSkill");

skillList.insertBefore(gitSkill, cssSkill);

// 16. Read innerHTML
const messageHTML =
    document.getElementById("messageBox").innerHTML;

document.getElementById("linkText").textContent = messageHTML;

// 17. Remove underline
document.getElementById("learnLink")
    .style.textDecoration = "none";

// 18. Select first paragraph
document.querySelector("p").textContent =
    "Welcome, web developers!";

// 19. Select all cards
document.querySelectorAll("div.card").forEach(function(card) {
    card.style.backgroundColor = "lightblue";
});

// 20. Set paragraph margin
const allParagraphs =
    document.getElementsByTagName("p");

for (let i = 0; i < allParagraphs.length; i++) {
    allParagraphs[i].style.margin = "10px";
}

// 21. Create paragraph and append
const aboutParagraph = document.createElement("p");

aboutParagraph.textContent =
    "We offer beginner-friendly courses.";

document.getElementById("aboutSection")
    .appendChild(aboutParagraph);

// 22. remove()
document.getElementById("jsSkill").remove();

// 23. Remove first card
document.querySelector(".card").remove();

// 24. replaceChild()
const webDesignSkill = document.createElement("li");

webDesignSkill.textContent = "Web Design";

const htmlSkill = document.getElementById("htmlSkill");

skillList.replaceChild(webDesignSkill, htmlSkill);

// 25. insertBefore()
// Marka hore geli Important update

const importantParagraph = document.createElement("p");

importantParagraph.textContent = "Important update!";

const updateBox = document.getElementById("updateBox");
const oldMessage = document.getElementById("oldMessage");

updateBox.insertBefore(importantParagraph, oldMessage);

// Kadib Question 14: Replace oldMessage

const newRegistrationMessage = document.createElement("p");

newRegistrationMessage.textContent =
    "Registration is now open.";

updateBox.replaceChild(newRegistrationMessage, oldMessage);
