$(document).ready(function() {
    $("#hide").click(function() {
        $(".banner").first().hide();
    });
    $("#show").click(function() {
        $(".banner").show();
    });
    $("#up").click(function() {
        $(".banner").slideUp();
    });
    $("#down").click(function() {
        $(".banner").slideDown();
    });
    $("#fadeout").click(function() {
        $(".banner").fadeOut();
    });
    $("#fadein").click(function() {
        $(".banner").fadeIn();
    });
    let index = 0;
    $(".banner").hide().eq(0).show();

    setInterval(function() {
        $(".banner").eq(index).fadeOut(500, function() {
            index = (index + 1) % $(".banner").length;
            $(".banner").eq(index).fadeIn(500);
        });
    }, 5000);
});