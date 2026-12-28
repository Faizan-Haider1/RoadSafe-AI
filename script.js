
// Welcome Message
console.log("Welcome to RoadSafe AI");


// Start Prediction Button
let startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.addEventListener("click", function() {
        alert("Welcome to RoadSafe AI Prediction System!");
    });
}


// Predict Navigation Link
let predictLink = document.getElementById("predictLink");

if (predictLink) {
    predictLink.addEventListener("click", function() {
        console.log("Opening Prediction Page");
    });
}


// Feature Card Click Events
let cards = document.querySelectorAll(".feature-card");

cards.forEach(function(card) {

    card.addEventListener("click", function() {

        alert("You selected: " + card.querySelector("h3").innerText);

    });

});


// Page Loading Event
document.addEventListener("DOMContentLoaded", function() {

    console.log("RoadSafe AI website loaded successfully");

});
