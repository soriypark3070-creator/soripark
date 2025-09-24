$(function () {
  let con01 = $("#con01").offset().top;
  let con02 = $("#con02").offset().top;
  let con03 = $("#con03").offset().top;
  let con04 = $("#con04").offset().top;
  console.log(con01, con02, con03, con04);

  $(window).on("scroll", function () {
    let scroll = $(this).scrollTop();
    console.log(scroll);

    if (scroll >= con02) {
      $("header").addClass("on");
    }

    if (scroll >= con01 && scroll < con02) {
      //  console.log("cono01입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(0).addClass("on");
    } else if (scroll >= con02 && scroll < con03) {
      //  console.log("cono02입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(1).addClass("on");
      $("#con02").addClass("on");
    } else if (scroll >= con03 && scroll < con04) {
      //  console.log("cono03입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else {
      //  ("cono04입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(3).addClass("on");
    }
  });
  $("header li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    // console.log(target);
    $("html, body").animate({ scrollTop: target });
  });
  $("#navi li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");

    let target = $("section").eq(i).offset().top;
    // console.log(target);
    $("html, body").animate({ scrollTop: target });
  });
  $(window).on("scroll", function () {
    let one = $("#con01 .one");
    if ($(window).scrollTop() + $(window).height() > one.offset().top) {
      one.addClass("active");
    }
  });
  $(window).trigger("scroll"); // 페이지 로드 시 바로 적용
});
