$(document).ready(function() {
    $(".question").click(function() {
        $(this).next(".answer").toggle();
    });
    $(".question").hover(
        function() {
            $(this).css("color", "red");
        },
        function() {
            $(this).css("color", "black");
        }
    );

    $(".question").dblclick(function() {
        $(".answer").slideUp();
    });
    $(".answer").append('<br><input type="text" placeholder="Your feedback">');
    $(".answer input").focus(function() {
        $(this).closest(".faq").find(".question")
            .css("background", "yellow");
    });
    $(".answer input").blur(function() {
        $(this).closest(".faq").find(".question")
            .css("background", "white");
    });

});