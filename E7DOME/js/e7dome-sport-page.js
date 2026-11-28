/**
 * Shared controller for the 4 sport pages:
 * basketball.html (cate=1), bowling.html (cate=2), badminton.html (cate=3), climbimg.html (cate=4)
 */
(function (global) {
  'use strict';

  function initSportPage(cateNo) {
    var db = global.E7Store.loadDB();
    var facs = db.facilities.filter(function (f) {
      return parseInt(f.CATE_NO, 10) === parseInt(cateNo, 10) && parseInt(f.FAC_STATUS, 10) === 1;
    }).slice(0, 3);

    // 1. Render facility thumbnails (.site_select)
    var selectContainer = $('.site_select');
    selectContainer.find('.site_item').remove();
    facs.forEach(function (f) {
      var html =
        '<div class="site_item" data-fac-no="' + f.FAC_NO + '">' +
          '<input type="hidden" value="' + f.FAC_NO + '">' +
          '<div class="site_item_img">' +
            '<img src="' + global.E7Store.escapeHtml(global.E7Store.getFacImgSrc(f.FAC_IMG1)) + '" alt="' + global.E7Store.escapeHtml(f.FAC_NAME) + '">' +
          '</div>' +
          '<div class="site_button">' +
            global.E7Store.escapeHtml(f.FAC_NAME) +
            '<div class="button_border"></div>' +
          '</div>' +
        '</div>';
      selectContainer.append(html);
    });

    function renderFacInfo(facNo) {
      var target = facs.find(function (f) { return f.FAC_NO === parseInt(facNo, 10); }) || facs[0];
      if (!target) return;
      $('.info_name').html(
        '<div class="info_cap">' +
          '<h3>' + global.E7Store.escapeHtml(target.FAC_NAME) + '</h3>' +
          '<p class="info_desc">' + global.E7Store.escapeHtml(target.FAC_DESC) + '</p>' +
          '<p>費用：' + target.FAC_POINTS + '點/小時</p>' +
          '<p>建議人數：' + target.FAC_MEM + '人</p>' +
        '</div>'
      );
    }

    selectContainer.on('click', '.site_item', function () {
      var facNo = parseInt($(this).data('fac-no'), 10);
      renderFacInfo(facNo);
      var idx = facs.findIndex(function (f) { return f.FAC_NO === facNo; });
      if (idx >= 0 && $('.sport_slider').hasClass('slick-initialized')) {
        $('.sport_slider').slick('slickGoTo', idx);
      }
    });

    if (facs.length > 0) {
      renderFacInfo(facs[0].FAC_NO);
    }

    // 2. Render facility image slider (.sport_slider)
    var slider = $('.sport_slider');
    slider.empty();
    facs.forEach(function (f) {
      slider.append(
        '<li class="slider_li">' +
          '<img src="' + global.E7Store.escapeHtml(global.E7Store.getFacImgSrc(f.FAC_IMG1)) + '" alt="' + global.E7Store.escapeHtml(f.FAC_NAME) + '">' +
        '</li>'
      );
    });
    if (slider.length && typeof slider.slick === 'function') {
      slider.slick({
        dots: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 2500,
        focusOnSelect: true
      });
    }

    // 3. Render facility evaluation tabs & reviews
    var labelCap = $('.assess_label_cap');
    labelCap.empty();
    facs.forEach(function (f, i) {
      labelCap.append(
        '<input type="radio" id="fac_tab_' + f.FAC_NO + '" name="check_site" value="' + f.FAC_NO + '"' + (i === 0 ? ' checked' : '') + '>' +
        '<label for="fac_tab_' + f.FAC_NO + '" class="site_label" data-fac-no="' + f.FAC_NO + '">' + global.E7Store.escapeHtml(f.FAC_NAME) + '</label>'
      );
    });

    function renderReviews(facNo) {
      var currentDb = global.E7Store.loadDB();
      var reviews = currentDb.bookings.filter(function (b) {
        return parseInt(b.FAC_NO, 10) === parseInt(facNo, 10) && b.BOO_RANK != null;
      });
      var tbody = $('#bookin_list');
      tbody.empty();
      if (reviews.length === 0) {
        tbody.append('<tr class="sport_tr"><td class="sport_td" colspan="4" style="text-align:center;">尚無評價紀錄</td></tr>');
        return;
      }
      reviews.forEach(function (r) {
        var mem = currentDb.members.find(function (m) { return m.MEM_NO === r.MEM_NO; }) || {};
        var stars = '';
        for (var s = 0; s < parseInt(r.BOO_RANK, 10); s++) stars += '★';
        tbody.append(
          '<tr class="sport_tr">' +
            '<td class="sport_memPic sport_td"><img class="memPic" src="' + global.E7Store.escapeHtml(global.E7Store.getMemberImgSrc(mem.MEM_IMG)) + '" alt=""></td>' +
            '<td class="sport_td">' + global.E7Store.escapeHtml(mem.MEM_NAME || '會員') + '</td>' +
            '<td class="sport_td"><span class="rank">' + stars + '</span> ' + global.E7Store.escapeHtml(r.BOO_NOTE || '') + '</td>' +
            '<td class="sport_td">' + global.E7Store.escapeHtml(r.BOO_NOTETIME || r.BOO_DATE) + '</td>' +
          '</tr>'
        );
      });
    }

    labelCap.on('click', '.site_label', function () {
      var facNo = parseInt($(this).data('fac-no'), 10);
      renderReviews(facNo);
    });

    if (facs.length > 0) {
      renderReviews(facs[0].FAC_NO);
    }

    // 4. Render related upcoming teams for this category
    var teamList = $('.teamGroup');
    var teams = global.E7Store.getEnrichedTeams(cateNo).slice(0, 3);
    teams.forEach(function (t) {
      teamList.append(global.E7Store.renderTeamCardHTML(t));
    });

    function initMobileTeamSlick() {
      if ($(window).width() < 767 && !teamList.hasClass('slick-initialized') && typeof teamList.slick === 'function') {
        teamList.slick({
          dots: true,
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          autoplay: true,
          autoplaySpeed: 2000,
          focusOnSelect: true
        });
      }
    }
    initMobileTeamSlick();
    $(window).on('resize', initMobileTeamSlick);

    // 5. CTA buttons
    $('.group').on('click', function () {
      global.E7Store.setSelectedCate(cateNo);
      window.location.href = 'group.html';
    });
    $('.reservation').on('click', function () {
      global.E7Store.setSelectedCate(cateNo);
      window.location.href = 'booking.html';
    });
    $('.teamItem.all a').attr('href', 'group.html').on('click', function () {
      global.E7Store.setSelectedCate(cateNo);
    });
  }

  global.initSportPage = initSportPage;
})(window);
