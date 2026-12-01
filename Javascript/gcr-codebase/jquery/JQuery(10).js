$(document).ready(function() {
    let emails = ["test@gmail.com", "admin@gmail.com"];
    $("#register").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;
        if (name === "") {

            $("#name").css("border", "2px solid red");
            valid = false;

        } else {

            $("#name").css("border", "2px solid green");
        }
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email) ||
            emails.includes(email.toLowerCase())) {

            $("#email").css("border", "2px solid red");
            valid = false;

        } else {

            $("#email").css("border", "2px solid green");
        }

        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;

        } else {
            $("#password").css("border", "2px solid green");
        }
        if (valid) {
            $("#message")
                .text("Registration Successful!")
                .attr("class", "success");

            emails.push(email.toLowerCase());
            $("#register")[0].reset();

        } else {
            $("#message")
                .text("Please enter valid details!")
                .attr("class", "error");

        }
    });

});