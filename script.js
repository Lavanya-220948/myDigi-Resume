$(document).ready(function(){

    //  Navbar scroll effect
    $(window).scroll(function(){
        if($(this).scrollTop() > 50){
            $(".navbar").addClass("scrolled");
        } else {
            $(".navbar").removeClass("scrolled");
        }
    });

    //  Fade-in on scroll
    $(window).on("scroll", function(){
        $(".fade-in").each(function(){
            var position = $(this).offset().top;
            var scroll = $(window).scrollTop();
            var windowHeight = $(window).height();

            if(scroll + windowHeight > position + 50){
                $(this).addClass("show");
            }
        });
    });

    //  Card click animation
    $(".card").click(function(){
        $(this).toggleClass("shadow-lg");
    });

    //  Button ripple effect
    $(".btn").click(function(e){
        let x = e.pageX - $(this).offset().left;
        let y = e.pageY - $(this).offset().top;

        let ripple = $("<span class='ripple'></span>");
        ripple.css({
            top: y,
            left: x
        });

        $(this).append(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });

    //  Progress bar animation on scroll
    $(window).scroll(function(){
        $(".progress-bar").each(function(){
            let value = $(this).attr("style");
            $(this).css("width", value);
        });
    });

    //  Tooltip activation
    $('[data-bs-toggle="tooltip"]').tooltip();

});

