// Builds a singer card and fills it with the singer's data. The card isn't displayed yet.
function createSingerCard(singer) {
    const article = document.createElement("article");
 
    const title = document.createElement("h2");
    title.textContent = `שם: ${singer.name} | גיל: ${2026 - singer.year}`; // Shows the name and age at the top of the card
 
    const desc = document.createElement("p");
    desc.textContent = singer.description;
 
    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;
 
    article.appendChild(title);
    article.appendChild(img);
    article.appendChild(desc);
 
    return article;
}
 
// Displays a list of singers on the page: clears the old cards, then adds a card for each singer
function renderSingers(items) {
    const container = document.getElementById("singersContainer");
    container.replaceChildren();
    items.forEach((item) => {
        const card = createSingerCard(item);
        container.appendChild(card);
    });
}
 
// Colors the clicked button
function setActive(button) {
    const buttons = document.querySelectorAll("button");
    buttons.forEach((b) => {
        b.classList.remove("active");
    });
    button.classList.add("active");
}
 
 
// ===== Filter buttons =====
// Each button: highlight itself, filter the singers array, and display the result.
 
const btnAll = document.getElementById("btnAll");
btnAll.addEventListener("click", () => {
    setActive(btnAll);
    renderSingers(singers);
});
 
const btnFemale = document.getElementById("btnFemale");
btnFemale.addEventListener("click", () => {
    setActive(btnFemale);
    const females = singers.filter((singer) => singer.gender === "female");
    renderSingers(females);
});
 
const btnMale = document.getElementById("btnMale");
btnMale.addEventListener("click", () => {
    setActive(btnMale);
    const males = singers.filter((singer) => singer.gender === "male");
    renderSingers(males);
});
 
const btnUnder30 = document.getElementById("btnUnder30");
btnUnder30.addEventListener("click", () => {
    setActive(btnUnder30);
    const young = singers.filter((singer) => 2026 - singer.year < 30);
    renderSingers(young);
});
 
const btnFemaleUnder30 = document.getElementById("btnFemaleUnder30");
btnFemaleUnder30.addEventListener("click", () => {
    setActive(btnFemaleUnder30);
    const result = singers.filter((singer) => singer.gender === "female" && 2026 - singer.year < 30);
    renderSingers(result);
});
 
const btnMaleUnder30 = document.getElementById("btnMaleUnder30");
btnMaleUnder30.addEventListener("click", () => {
    setActive(btnMaleUnder30);
    const result = singers.filter((singer) => singer.gender === "male" && 2026 - singer.year < 30);
    renderSingers(result);
});
 