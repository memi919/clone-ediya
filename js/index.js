// $(document).ready(function () {
//    alert('안녕')
//   });

$(document).ready(function () {
    $('.navmenu').mouseenter(function () {
        $('.menuB > li > ul').stop().slideDown(150);
        $('.menubg').stop().slideDown(150);
    });

    $('.navmenu').mouseleave(function () {
        $('.menuB > li > ul').stop().slideUp(150);
        $('.menubg').stop().slideUp(150);
    });

    $(function(){
    $(window).scroll(function(){
            if($(window).scrollTop() >= 200){
            $('.top-bar').hide()
        }else {
            $('.top-bar').show()
        }
    })
})

});