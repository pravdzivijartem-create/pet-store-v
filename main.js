const quests = document.querySelectorAll(".faq-quest");
quests.forEach(quest =>{
    quest.addEventListener("click", ()=>{
        quest.parentElement.classList.toggle("active");
    })
})