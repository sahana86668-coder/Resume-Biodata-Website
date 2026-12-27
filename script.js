$(document).ready(function () {

    // Update copyright year automatically
    $("#year").text(new Date().getFullYear());

    // Contact form validation
    $("#contactForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {
            $("#formMessage")
                .css("color", "red")
                .text("Please enter your name.");
        } else if (email === "") {
            $("#formMessage")
                .css("color", "red")
                .text("Please enter your email address.");
        } else if (!emailPattern.test(email)) {
            $("#formMessage")
                .css("color", "red")
                .text("Please enter a valid email address.");
        } else if (message === "") {
            $("#formMessage")
                .css("color", "red")
                .text("Please enter your message.");
        } else {
            $("#formMessage")
                .css("color", "green")
                .text("Thank you, " + name + "! Your form has been submitted successfully.");

            $("#contactForm")[0].reset();
        }

    });

});