/**
 * E7DOME Shared Frontend Header & Member Login Modal
 * Replaces header.php + member.php + login.js across all static HTML pages.
 */
(function (global) {
  'use strict';

  function renderHeader(targetSelector) {
    var container = document.querySelector(targetSelector || '#site-header');
    if (!container) return;

    var mem = global.E7Store.getCurrentMember();
    var isLoggedIn = !!mem;
    var picHref = isLoggedIn ? 'memberinfo.html' : '#';
    var picStyle = isLoggedIn ? 'display:block;' : '';
    var picSrc = isLoggedIn ? global.E7Store.getMemberImgSrc(mem.MEM_IMG) : 'images/member_pic/pic.jpg';
    var linkText = isLoggedIn ? '' : '登入';

    var html =
      '<header>' +
        '<div class="wrapper">' +
          '<div class="humberger_btn">' +
            '<div class="humberger_line top"></div>' +
            '<div class="humberger_line mid"></div>' +
            '<div class="humberger_line bot"></div>' +
          '</div>' +
          '<div class="logo">' +
            '<a href="index.html"><img src="images/e7logo.png" alt="E7DOME logo"></a>' +
          '</div>' +
          '<div class="login">' +
            '<div id="bar">' +
              '<a href="' + picHref + '" id="pic_a" style="' + picStyle + '">' +
                '<img src="' + global.E7Store.escapeHtml(picSrc) + '" id="m_pic" alt="member">' +
              '</a>' +
              '<a href="javascript:void(0)" id="link_member">' + linkText + '</a>' +
              '<div class="headerdropdown">' +
                '<ul class="downlink-ww">' +
                  '<li class="downlink-w"><a class="downlink" href="memberinfo.html">會員中心</a></li>' +
                  '<li class="downlink-w"><a class="downlink" href="membergroup.html">揪團</a></li>' +
                  '<li class="downlink-w"><a class="downlink" href="points_buy.html">儲值</a></li>' +
                  '<li class="downlink-w"><a class="downlink" href="javascript:void(0)" id="e7_logout_link"><input id="memberout" type="button" value="登出"></a></li>' +
                '</ul>' +
              '</div>' +
            '</div>' +
            '<div id="sing_in">' +
              '<div id="sing_wrap">' +
                '<img src="images/basketball.png" alt="" class="tennis_img">' +
                '<p>會員登入</p><span id="close_1"><img src="images/member_pic/close.png" alt="close"></span>' +
                '<table id="table_login">' +
                  '<tr><td><input id="MEM_ID" type="text" name="MEM_ID" required placeholder="帳號 (體驗帳號: e7demo)" autocomplete="off"></td></tr>' +
                  '<tr><td><input id="MEM_PSW" type="password" name="MEM_PSW" required placeholder="密碼 (體驗密碼: 1234)" autocomplete="off"></td></tr>' +
                  '<tr><td><a id="link_enroll" href="mem_enroll.html">馬上註冊</a> &nbsp;|&nbsp; <a href="javascript:void(0)" id="demo_quick_login" style="color:#FFB405;font-size:14px;">一鍵體驗登入</a></td></tr>' +
                  '<tr><td><input id="login_btn" type="button" value="登入"></td></tr>' +
                '</table>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<ul>' +
            '<li><a href="site_info.html">場地介紹</a></li>' +
            '<li><a href="booking.html">預約場地</a></li>' +
            '<li><a href="group.html">運動揪團</a></li>' +
            '<li><a href="about.html">關於我們</a></li>' +
            '<li><a href="chat-robot.html">諮詢專區</a></li>' +
            '<li class="buy_hidden"><a href="points_buy.html">儲值點數</a></li>' +
          '</ul>' +
        '</div>' +
      '</header>';

    container.outerHTML = html;
    bindHeaderEvents();
  }

  function showLoginForm() {
    var link = document.getElementById('link_member');
    var modal = document.getElementById('sing_in');
    if (modal && (!link || link.innerHTML === '登入' || !global.E7Store.getCurrentMember())) {
      modal.style.display = 'block';
    }
  }

  function closeLoginForm() {
    var modal = document.getElementById('sing_in');
    if (modal) modal.style.display = 'none';
    var idEl = document.getElementById('MEM_ID');
    var pswEl = document.getElementById('MEM_PSW');
    if (idEl) idEl.value = '';
    if (pswEl) pswEl.value = '';
  }

  function submitLogin() {
    var idEl = document.getElementById('MEM_ID');
    var pswEl = document.getElementById('MEM_PSW');
    var memId = idEl ? idEl.value.trim() : '';
    var memPsw = pswEl ? pswEl.value.trim() : '';
    var res = global.E7Store.loginMember(memId, memPsw);
    if (!res.ok) {
      if (res.status === '停權') {
        alert('此會員已遭停權');
      } else {
        alert('帳密錯誤（提示：體驗帳號 e7demo / 密碼 1234）');
      }
      return;
    }
    closeLoginForm();
    window.location.reload();
  }

  function bindHeaderEvents() {
    var burger = document.querySelector('.humberger_btn');
    if (burger) {
      burger.addEventListener('click', function () {
        this.classList.toggle('active');
      });
    }

    var linkMember = document.getElementById('link_member');
    if (linkMember) {
      linkMember.addEventListener('click', showLoginForm);
    }

    var loginBtn = document.getElementById('login_btn');
    if (loginBtn) {
      loginBtn.addEventListener('click', submitLogin);
    }

    var pswInput = document.getElementById('MEM_PSW');
    if (pswInput) {
      pswInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') submitLogin();
      });
    }

    var quickBtn = document.getElementById('demo_quick_login');
    if (quickBtn) {
      quickBtn.addEventListener('click', function () {
        var res = global.E7Store.loginMember('e7demo', '1234');
        if (res.ok) {
          closeLoginForm();
          window.location.reload();
        } else {
          alert('體驗帳號目前處於停權狀態，請到後台解除停權或註冊新帳號。');
        }
      });
    }

    var closeBtn = document.getElementById('close_1');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeLoginForm);
    }

    var logoutBtn = document.getElementById('memberout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function (e) {
        e.preventDefault();
        global.E7Store.logoutMember();
        window.location.href = 'index.html';
      });
    }

    var bar = document.getElementById('bar');
    var dropdown = document.querySelector('.headerdropdown');
    if (bar && dropdown) {
      bar.addEventListener('mouseover', function () {
        if (document.body.clientWidth > 992) {
          var isLoggedIn = !!global.E7Store.getCurrentMember();
          dropdown.style.display = isLoggedIn ? 'block' : 'none';
        }
      });
      bar.addEventListener('mouseout', function () {
        dropdown.style.display = 'none';
      });
    }
  }

  function renderMemberSidebar(activeKey) {
    var mem = global.E7Store.ensureDemoMember();
    var picSrc = global.E7Store.getMemberImgSrc(mem.MEM_IMG);
    var items = [
      { key: 'info', label: '個人資料', href: 'memberinfo.html' },
      { key: 'booking', label: '預約紀錄', href: 'memberbooking.html' },
      { key: 'points', label: '儲值紀錄', href: 'memberpoints.html' },
      { key: 'group', label: '我的揪團', href: 'membergroup.html' }
    ];

    var navHtml = items.map(function (it) {
      var activeAttr = it.key === activeKey ? ' id="meminfo_active"' : '';
      var href = it.key === activeKey ? '#' : it.href;
      return '<li' + activeAttr + '><a href="' + href + '"><span class="line"></span>' + it.label + '</a></li>';
    }).join('');

    var html =
      '<form id="file">' +
        '<div class="pic_wrap">' +
          '<label>' +
            '<input type="file" name="upfile" id="upfile" accept="image/*">' +
            '<img id="show_pic" class="pic" src="' + global.E7Store.escapeHtml(picSrc) + '" alt="avatar">' +
            '<div class="change_pic">變更大頭照</div>' +
          '</label>' +
        '</div>' +
        '<input id="member_pic" type="submit" value="確認上傳">' +
      '</form>' +
      '<div id="show_name">' +
        '<span><img src="images/member_pic/photography-portrait-mode.png" alt="">' + global.E7Store.escapeHtml(mem.MEM_ID) + '</span>' +
        '<span><img src="images/member_pic/coin.png" alt=""><em id="sidebar_points" style="font-style:normal;">' + mem.MEM_POINTS + '</em></span>' +
        '<span><img src="images/member_pic/smartphone.png" alt=""><em id="sidebar_phone" style="font-style:normal;">' + global.E7Store.escapeHtml(mem.MEM_PHONE) + '</em></span>' +
      '</div>' +
      '<div class="phone_show">' +
        '<span><img src="images/member_pic/coin.png" alt="">' + mem.MEM_POINTS + '</span>' +
        '<span><input class="sidebar_logout_btn" id="btn_logout" type="button" value="登出"></span>' +
      '</div>' +
      '<ul class="m_item">' +
        navHtml +
        '<li class="computer_logout"><input class="sidebar_logout_btn" id="btn_logout_pc" type="button" value="登出"></li>' +
      '</ul>';

    var sidebar = document.querySelector('.member_item');
    if (sidebar) {
      sidebar.innerHTML = html;
      var pendingDataUrl = null;
      var upfile = document.getElementById('upfile');
      if (upfile) {
        upfile.addEventListener('change', function (e) {
          var file = e.target.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function () {
            pendingDataUrl = reader.result;
            var img = document.getElementById('show_pic');
            if (img) img.src = pendingDataUrl;
          };
          reader.readAsDataURL(file);
        });
      }
      var form = document.getElementById('file');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!pendingDataUrl) {
            alert('請先選擇要上傳的圖片');
            return;
          }
          var db = global.E7Store.loadDB();
          var target = db.members.find(function (m) { return m.MEM_NO === mem.MEM_NO; });
          if (target) {
            target.MEM_IMG = pendingDataUrl;
            global.E7Store.saveDB(db);
            alert('大頭照已更新！');
            window.location.reload();
          }
        });
      }
      var logouts = sidebar.querySelectorAll('.sidebar_logout_btn');
      for (var i = 0; i < logouts.length; i++) {
        logouts[i].addEventListener('click', function () {
          global.E7Store.logoutMember();
          window.location.href = 'index.html';
        });
      }
    }
    return mem;
  }

  function renderAdminSidebar(activeHref) {
    var nav = document.querySelector('.back_nav');
    if (!nav) return;
    var admin = global.E7Store.getCurrentAdmin();
    var links = [
      { href: 'back_book.html', label: '預約訂單管理' },
      { href: 'back_card.html', label: '點數卡商品管理' },
      { href: 'back_card_order01.html', label: '儲值紀錄' },
      { href: 'back_fac.html', label: '場地管理' },
      { href: 'back_mem.html', label: '會員管理' },
      { href: 'back_robot_1.html', label: '聊天機器人維護' }
    ];
    if (admin && parseInt(admin.ADMIN_PERM, 10) === 0) {
      links.push({ href: 'back_admin.html', label: '管理員管理' });
    }

    var liHtml = links.map(function (l) {
      var style = l.href === activeHref ? ' style="color:#0052B2;text-decoration:underline;"' : '';
      return '<li><a href="' + l.href + '" class="hover-a"' + style + '>' + l.label + '</a></li>';
    }).join('');

    nav.innerHTML =
      '<div class="bcak_logo">' +
        '<a href="../index.html" title="返回入口頁"><img src="images/e7logo.png" alt="E7DOME"></a>' +
        '<h1>後台管理系統</h1>' +
      '</div>' +
      '<ul>' +
        liHtml +
        '<li><a href="index.html" class="hover-a" style="font-size:15px;">前往前台首頁</a></li>' +
        '<li><div class="lout"><input type="button" value="登出" class="loutbtn" id="admin_logout_btn"></div></li>' +
      '</ul>';

    var btn = document.getElementById('admin_logout_btn');
    if (btn) {
      btn.addEventListener('click', function () {
        global.E7Store.logoutAdmin();
        window.location.href = 'back_login.html';
      });
    }
  }

  global.showLoginForm = showLoginForm;
  global.E7UI = {
    renderHeader: renderHeader,
    renderMemberSidebar: renderMemberSidebar,
    renderAdminSidebar: renderAdminSidebar,
    showLoginForm: showLoginForm,
    closeLoginForm: closeLoginForm
  };
})(window);
