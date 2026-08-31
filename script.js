const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {

    question.addEventListener("click", function() {

        const faqItem = this.parentElement;
        const icon = this.querySelector(".faq-icon");

        faqItem.classList.toggle("active");

        if (faqItem.classList.contains("active")) {
            icon.textContent = "−";
        } else {
            icon.textContent = "+";
        }

    });

});
const partnerBtn = document.getElementById("partnerBtn");
const partnerModal = document.getElementById("partnerModal");
const partnerClose = document.getElementById("partnerClose");


// Button click → Popup open

partnerBtn.addEventListener("click", function () {
    partnerModal.style.display = "flex";
});


// X → Popup close

partnerClose.addEventListener("click", function () {
    partnerModal.style.display = "none";
});


// Outside click → Popup close

partnerModal.addEventListener("click", function (e) {

    if (e.target === partnerModal) {
        partnerModal.style.display = "none";
    }

});
const joinDoctorBtn = document.getElementById("joinDoctorBtn");

const cvPopup = document.getElementById("cvPopup");

const closeCVPopup = document.getElementById("closeCVPopup");


joinDoctorBtn.addEventListener("click", function () {

    cvPopup.style.display = "flex";

});


closeCVPopup.addEventListener("click", function () {

    cvPopup.style.display = "none";

});


cvPopup.addEventListener("click", function (event) {

    if (event.target === cvPopup) {

        cvPopup.style.display = "none";

    }

});
javascript
/* ================= BLOOD GROUP FILTER ================= */

const bloodFilters = document.querySelectorAll(".blood-filter");

const donorCards = document.querySelectorAll(".donor-card");


bloodFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        bloodFilters.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedGroup = button.getAttribute("data-group");


        donorCards.forEach(function(card) {

            const donorGroup = card.getAttribute("data-group");

            if (
                selectedGroup === "all" ||
                selectedGroup === donorGroup
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});



/* ================= ORGAN FILTER ================= */

const organFilters = document.querySelectorAll(".organ-filter");

const organCards = document.querySelectorAll(".organ-card");


organFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        organFilters.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedOrgan = button.getAttribute("data-organ");


        organCards.forEach(function(card) {

            const donorOrgan = card.getAttribute("data-organ");

            if (
                selectedOrgan === "all" ||
                selectedOrgan === donorOrgan
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
const openAuth = document.getElementById("openAuth");

const authPopup = document.getElementById("authPopup");

const closeAuth = document.getElementById("closeAuth");

const loginTab = document.getElementById("loginTab");

const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");

const signupForm = document.getElementById("signupForm");

const goSignup = document.getElementById("goSignup");

const goLogin = document.getElementById("goLogin");



