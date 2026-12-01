$(document).ready(function() {
    $("#add").click(function() {
        $("#posts").append(
            '<div class="post"><h3>New Blog Post</h3><p>New content added.</p></div>'
        );

    });
    $("#featured").click(function() {
        $("#posts").prepend(
            '<div class="post"><h3>Featured Post</h3><p>Important article.</p></div>'
        );

    });
    $("#remove").click(function() {
        $("#posts .post").last().remove();
    });
    $("#add").click(function() {

        let heading = $("#posts .post").last().find("h3");
        heading.before("<span>NEW TAG </span>");
        heading.after("<span> FEATURED TAG</span>");

    });
    $("#posts").on("DOMNodeInserted", ".post", function() {
        if ($(this).text().toLowerCase().includes("javascript")) {
            $(this).addClass("highlight");
        }
    });
    $(".post").each(function() {
        if ($(this).text().toLowerCase().includes("javascript")) {
            $(this).addClass("highlight");
        }
    });
});