$(document).ready(function() {
    $(".product").click(function() {
        $(this).toggleClass("highlight");
    });
    $(".product").hover(
        function() {
            $(this).find(".details").show();
        },
        function() {
            $(this).find(".details").hide();
        }
    );

    $(".favorite").click(function(event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        if ($(this).closest(".product").data("stock") === "no") {
            alert("Product is out of stock!");
        }
    });
});