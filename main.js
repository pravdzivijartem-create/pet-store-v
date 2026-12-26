const quests = document.querySelectorAll(".faq-quest");
quests.forEach(quest => {
    quest.addEventListener("click", () => {
        quest.parentElement.classList.toggle("active");
    })
})

const open = document.getElementById("open");
const close = document.getElementById("close");
const modal = document.getElementById("backdrop");

open.addEventListener("click", () => {
    modal.style.display = "block";
})

close.addEventListener("click", () => {
    modal.style.display = "none";
})


const up = document.getElementById("up");
const close2 = document.getElementById("close2");
const modal2 = document.getElementById("backdrop2");

up.addEventListener("click", () => {
    modal2.style.display = "block";
})

close2.addEventListener("click", () => {
    modal2.style.display = "none";
})

up.addEventListener("click", () => {
    modal.style.display = "none";
})


const login = document.getElementById("login");

login.addEventListener("click", () => {
    modal.style.display = "block";
})

login.addEventListener("click", () => {
    modal2.style.display = "none";
})


const open3 = document.getElementById("open3");
const close3 = document.getElementById("close3");
const modal3 = document.getElementById("backdrop3");

open3.addEventListener("click", () => {
    modal3.style.display = "block";
})

close3.addEventListener("click", () => {
    modal3.style.display = "none";
})