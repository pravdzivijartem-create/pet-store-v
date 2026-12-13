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