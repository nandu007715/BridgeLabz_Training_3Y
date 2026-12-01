$(document).ready(function() {
    $("#subscribe").click(function() {
        $("#message").text("Successfully Subscribed!");
    });
    $("#unsubscribe").click(function() {
        $("#message").text("Successfully Unsubscribed!");
    });
    $("#add").click(function() {

        let topic = $("#newTopic").val();

        if (topic !== "") {
            $("#topics").append(
                '<p class="topic">' + $("<div>").text(topic).html() +
                ' <button class="remove">Remove</button></p>'
            );

            $("#newTopic").val("");
            $("#message").text("New topic added!");
        }
    });
    $("#topics").on("click", ".remove", function() {
        $(this).closest(".topic").remove();
        $("#message").text("Topic removed!");
    });
    $("#topics").off("click", ".remove");

    $("#topics").on("click", ".remove", function() {
        $(this).closest(".topic").remove();
        $("#message").text("Topic removed!");
    });

});