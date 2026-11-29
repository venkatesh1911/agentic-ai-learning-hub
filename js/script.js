// Agentic AI Learning Hub

document.addEventListener("DOMContentLoaded", function () {

    console.log("Agentic AI Learning Hub loaded!");

    // Select all learning cards
    const cards = document.querySelectorAll(".card");

    // Restore previously completed modules
    const completedModules = JSON.parse(
        localStorage.getItem("completedModules") || "[]"
    );

    cards.forEach((card, index) => {

        // Restore completion status
        if (completedModules.includes(index)) {
            card.classList.add("completed");
        }

        // Mark module complete when clicked
        card.addEventListener("click", function () {

            card.classList.toggle("completed");

            const updatedModules = [];

            cards.forEach((item, i) => {
                if (item.classList.contains("completed")) {
                    updatedModules.push(i);
                }
            });

            // Save progress in browser
            localStorage.setItem(
                "completedModules",
                JSON.stringify(updatedModules)
            );

            console.log("Learning progress saved!");
        });

    });

});