$(document).ready(function() {
    $(".manager").click(function() {
        $(this).nextUntil(".department")
            .filter(".report").toggleClass("highlight");
    });
    $(".employee.report").hover(
        function() {
            $(this).next(".contact").show();
        },
        function() {
            $(this).next(".contact").hide();
        }
    );
    $(".department").click(function() {
        $(this).nextUntil(".department")
            .filter(".employee").css("background", "lightgreen");
    });
    $("#random").click(function() {
        $(".employee").removeClass("highlight");

        let random = $(".employee").eq(
            Math.floor(Math.random() * $(".employee").length)
        );

        random.siblings(".employee").addClass("highlight");
        random.addClass("highlight");
    });
    $("#collapse").click(function() {
        $("#team").parent().find(".department, .employee, .contact")
            .toggle();
    });
});