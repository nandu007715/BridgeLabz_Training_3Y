$(document).ready(function() {
    let hour = new Date().getHours();
    if (hour < 12) {
        $("#greeting").text("Good Morning!");
    }
    else if (hour < 17) {
        $("#greeting").text("Good Afternoon!");
    }
    else {
        $("#greeting").text("Good Evening!");
    }
    $("#change").click(function() {
        $("#greeting").text("Believe in yourself!");
    });
    $("#toggle").click(function() {
        $("#message").toggle();
    });
    $("#greeting").click(function() {
        alert("Welcome to our website!");
    });
    
});