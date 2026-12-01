jq1(document).ready(function() {
    let slide = 1;
    jq1("#next").click(function() {
        slide++;

        if (slide > 5) {
            slide = 1;
        }

        jq1("#slider").text("Slide " + slide);

    });
    jq1(".widget").click(function() {

        jq1(".widget").removeClass("active");

        jq1(this).addClass("active");

    });

});
jq2(document).ready(function() {
    jq2("#open").click(function() {
        jq2("#modal").fadeIn();
    });
    jq2("#close").click(function() {
        jq2("#modal").fadeOut();
    });
    jq2(".widget").hover(
        function() {
            jq2(this).attr("data-tooltip", jq2(this).attr("title"));
        },
        function() {
            jq2(this).removeAttr("data-tooltip");
        }
    );
});