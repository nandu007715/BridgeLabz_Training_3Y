$(document).ready(function() {
    $("#search").keyup(function() {
        let value = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function() {
            let text = $(this).text();
            if (text.toLowerCase().includes(value)) {

                $(this).show();
                if (value !== "") {
                    $(this).css({
                        "background": "yellow",
                        "font-weight": "bold"
                    });
                } else {
                    $(this).css({
                        "background": "",
                        "font-weight": ""
                    });
                }
                count++;
            } else {
                $(this).hide();
            }
        });
        $("#count").text("Courses Found: " + count);
    });
    $("#clear").click(function() {
        $("#search").val("");
        $(".course").show().css({
            "background": "",
            "font-weight": ""
        });
        $("#count").text("Courses Found: " + $(".course").length);
    });
});