/**
 * E7DOME Client-Side Mock Database & State Store (localStorage-backed)
 * Replaces the original 2018 PHP + MySQL backend for static GitHub Pages deployment.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'e7dome_demo_db_v2';
  var SESSION_KEY = 'e7dome_demo_session_v2';
  var ADMIN_SESSION_KEY = 'e7dome_demo_admin_v2';
  var CATE_SESSION_KEY = 'e7dome_selected_cate';

  function formatDateOffset(offsetDays) {
    var d = new Date();
    d.setDate(d.getDate() + offsetDays);
    var yyyy = d.getFullYear();
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    return yyyy + '-' + mm + '-' + dd;
  }

  function formatDateTimeNow() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    var hh = ('0' + d.getHours()).slice(-2);
    var mi = ('0' + d.getMinutes()).slice(-2);
    var ss = ('0' + d.getSeconds()).slice(-2);
    return yyyy + '-' + mm + '-' + dd + ' ' + hh + ':' + mi + ':' + ss;
  }

  function formatMonthShort(dateStr) {
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var parts = (dateStr || '').split('-');
    var idx = parseInt(parts[1], 10) - 1;
    return months[idx] || 'Jan';
  }

  function formatSlashDate(dateStr) {
    return (dateStr || '').replace(/-/g, '/');
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getBooTimeLabel(code) {
    var map = { 1: '上午', 2: '下午', 3: '晚上' };
    return map[parseInt(code, 10)] || '晚上';
  }

  function getBooTimeClock(code) {
    var map = { 1: '10:00', 2: '14:00', 3: '16:00' };
    return map[parseInt(code, 10)] || '16:00';
  }

  function getCardMethodLabel(code) {
    var map = { 1: '信用卡', 2: '超商繳費', 3: '第三方支付' };
    return map[parseInt(code, 10)] || '信用卡';
  }

  function getCateName(code) {
    var map = { 1: '籃球場', 2: '保齡球場', 3: '羽球場', 4: '攀岩場' };
    return map[parseInt(code, 10)] || '運動場';
  }

  function createInitialDB() {
    return {
      members: [
        { MEM_NO: 1, MEM_ID: 'e7demo', MEM_PSW: '1234', MEM_NAME: '小七隊長', MEM_PHONE: '0912345678', MEM_POINTS: 5000, MEM_IMG: 'westbrook.png', MEM_STATUS: 0 },
        { MEM_NO: 2, MEM_ID: 'wesley', MEM_PSW: '1234', MEM_NAME: 'Wesley', MEM_PHONE: '0922334455', MEM_POINTS: 3200, MEM_IMG: 'aviti.png', MEM_STATUS: 0 },
        { MEM_NO: 3, MEM_ID: 'curry30', MEM_PSW: '1234', MEM_NAME: '阿哲', MEM_PHONE: '0933445566', MEM_POINTS: 4500, MEM_IMG: 'pic.jpg', MEM_STATUS: 0 },
        { MEM_NO: 4, MEM_ID: 'yuna88', MEM_PSW: '1234', MEM_NAME: '禾朵', MEM_PHONE: '0955667788', MEM_POINTS: 2800, MEM_IMG: '禾朵.jpg', MEM_STATUS: 0 }
      ],
      admins: [
        { ADMIN_NO: 1, ADMIN_ID: 'admin', ADMIN_PSW: 'admin', ADMIN_NAME: '總管理員', ADMIN_PERM: 0, ADMIN_STATUS: 0 },
        { ADMIN_NO: 2, ADMIN_ID: 'staff01', ADMIN_PSW: '1234', ADMIN_NAME: '場館專員', ADMIN_PERM: 1, ADMIN_STATUS: 0 }
      ],
      facilities: [
        // 1: 籃球場
        {
          FAC_NO: 1, CATE_NO: 1, FAC_NAME: '星幻籃球場 A',
          FAC_DESC: '採用 NBA 競賽級楓木地板搭配環場 LED 計分系統，提供最佳抓地力與吸震緩衝，適合全場五對五激戰。',
          FAC_POINTS: 500, FAC_MEM: 20, FAC_IMG1: 'fac-bask.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 2, CATE_NO: 1, FAC_NAME: '科技全場 B',
          FAC_DESC: '配備高速動態攝影與投籃軌跡分析螢幕，空調恆溫 22 度，無論晴雨都能享受職業級籃球體驗。',
          FAC_POINTS: 600, FAC_MEM: 24, FAC_IMG1: '01basketball.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 3, CATE_NO: 1, FAC_NAME: '街頭鬥牛場 C',
          FAC_DESC: '專屬三對三鬥牛半場，搭配霓虹燈效與重低音環繞音響，下班揪團熱血開打首選！',
          FAC_POINTS: 400, FAC_MEM: 12, FAC_IMG1: 'basketball-ring.jpg', FAC_STATUS: 1
        },
        // 2: 保齡球場
        {
          FAC_NO: 4, CATE_NO: 2, FAC_NAME: '霓虹球道 A',
          FAC_DESC: '國際比賽規格全自動球道，搭配酷炫夜光雷射燈光與互動式觸控計分螢幕，全倒超有成就感！',
          FAC_POINTS: 450, FAC_MEM: 10, FAC_IMG1: 'fac-bowling.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 5, CATE_NO: 2, FAC_NAME: '光影球道 B',
          FAC_DESC: '寬敞沙發休憩區搭配高速自動排瓶機，免費提供各磅數專業球具與球鞋租借服務。',
          FAC_POINTS: 500, FAC_MEM: 12, FAC_IMG1: '04bowling.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 6, CATE_NO: 2, FAC_NAME: '派對尊榮球道 C',
          FAC_DESC: '獨立包廂式雙球道設計，適合團體聚會、生日派對與公司聯誼，歡樂不中斷。',
          FAC_POINTS: 650, FAC_MEM: 16, FAC_IMG1: 'bowlingball.png', FAC_STATUS: 1
        },
        // 3: 羽球場
        {
          FAC_NO: 7, CATE_NO: 3, FAC_NAME: '標準競賽場 A',
          FAC_DESC: 'BWF 認證防滑 PVC 地墊搭配防眩光側照燈光，挑高 12 公尺無視覺干擾，殺球暢快淋漓。',
          FAC_POINTS: 350, FAC_MEM: 8, FAC_IMG1: 'fac-bad.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 8, CATE_NO: 3, FAC_NAME: '雙打訓練場 B',
          FAC_DESC: '專為雙打與進階球友打造的優質場地，備有自動發球機與即時步伐回放系統。',
          FAC_POINTS: 300, FAC_MEM: 8, FAC_IMG1: '02badminton.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 9, CATE_NO: 3, FAC_NAME: '親子休閒場 C',
          FAC_DESC: '友善舒適的室內羽球空間，空氣流通涼爽，新手與親子同樂最推薦的入門球場。',
          FAC_POINTS: 250, FAC_MEM: 6, FAC_IMG1: 'text1.jpg', FAC_STATUS: 1
        },
        // 4: 攀岩場
        {
          FAC_NO: 10, CATE_NO: 4, FAC_NAME: '極限抱石牆 A',
          FAC_DESC: '每週定期換線的國際級抱石館，多角度地形與超厚安全軟墊，挑戰你的核心與爆發力！',
          FAC_POINTS: 400, FAC_MEM: 12, FAC_IMG1: 'fac-climb.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 11, CATE_NO: 4, FAC_NAME: '高空先鋒道 B',
          FAC_DESC: '15 公尺高空上攀與先鋒攀登牆面，配置自動確保機與專業教練現場指導，安全又刺激。',
          FAC_POINTS: 550, FAC_MEM: 10, FAC_IMG1: '03climbling.jpg', FAC_STATUS: 1
        },
        {
          FAC_NO: 12, CATE_NO: 4, FAC_NAME: '新手體驗岩壁 C',
          FAC_DESC: '專為初次接觸攀岩設計的友善路線，含基礎安全裝備借用，輕鬆跨出垂直冒險第一步。',
          FAC_POINTS: 300, FAC_MEM: 10, FAC_IMG1: 'rockclimb.jpg', FAC_STATUS: 1
        }
      ],
      bookings: [
        // Upcoming bookings with teams
        { BOO_NO: 101, FAC_NO: 1, MEM_NO: 1, BOO_DATETIME: formatDateOffset(-1) + ' 10:00:00', BOO_DATE: formatDateOffset(1), BOO_TIME: 3, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 102, FAC_NO: 4, MEM_NO: 2, BOO_DATETIME: formatDateOffset(-1) + ' 11:20:00', BOO_DATE: formatDateOffset(2), BOO_TIME: 2, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 103, FAC_NO: 7, MEM_NO: 3, BOO_DATETIME: formatDateOffset(-2) + ' 09:15:00', BOO_DATE: formatDateOffset(2), BOO_TIME: 1, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 104, FAC_NO: 10, MEM_NO: 4, BOO_DATETIME: formatDateOffset(-1) + ' 14:30:00', BOO_DATE: formatDateOffset(3), BOO_TIME: 2, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 105, FAC_NO: 2, MEM_NO: 3, BOO_DATETIME: formatDateOffset(-1) + ' 16:00:00', BOO_DATE: formatDateOffset(3), BOO_TIME: 3, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 106, FAC_NO: 5, MEM_NO: 4, BOO_DATETIME: formatDateOffset(-1) + ' 18:10:00', BOO_DATE: formatDateOffset(4), BOO_TIME: 3, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 107, FAC_NO: 8, MEM_NO: 2, BOO_DATETIME: formatDateOffset(0) + ' 08:30:00', BOO_DATE: formatDateOffset(4), BOO_TIME: 1, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        { BOO_NO: 108, FAC_NO: 11, MEM_NO: 1, BOO_DATETIME: formatDateOffset(0) + ' 09:00:00', BOO_DATE: formatDateOffset(5), BOO_TIME: 1, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        // Demo user booking WITHOUT a team yet (so they can test "揪團去" from memberbooking)
        { BOO_NO: 109, FAC_NO: 3, MEM_NO: 1, BOO_DATETIME: formatDateOffset(0) + ' 10:15:00', BOO_DATE: formatDateOffset(2), BOO_TIME: 1, BOO_STATUS: 1, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: null, BOO_NOTE: null, BOO_NOTETIME: null },
        // Past bookings with facility ratings & reviews!
        { BOO_NO: 91, FAC_NO: 1, MEM_NO: 2, BOO_DATETIME: formatDateOffset(-10) + ' 12:00:00', BOO_DATE: formatDateOffset(-5), BOO_TIME: 3, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '楓木地板超好跑，冷氣很強打全場完全不悶熱，推推！', BOO_NOTETIME: formatDateOffset(-4) },
        { BOO_NO: 92, FAC_NO: 1, MEM_NO: 3, BOO_DATETIME: formatDateOffset(-9) + ' 15:00:00', BOO_DATE: formatDateOffset(-4), BOO_TIME: 2, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '燈光明亮而且籃框彈性很標準，已經回訪三次了！', BOO_NOTETIME: formatDateOffset(-3) },
        { BOO_NO: 93, FAC_NO: 2, MEM_NO: 4, BOO_DATETIME: formatDateOffset(-8) + ' 10:00:00', BOO_DATE: formatDateOffset(-3), BOO_TIME: 1, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 4, BOO_NOTE: '投籃數據分析螢幕超酷，跟朋友PK命中率玩到不想走。', BOO_NOTETIME: formatDateOffset(-2) },
        { BOO_NO: 94, FAC_NO: 3, MEM_NO: 1, BOO_DATETIME: formatDateOffset(-7) + ' 19:00:00', BOO_DATE: formatDateOffset(-2), BOO_TIME: 3, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '三對三鬥牛超有氣氛，音樂跟燈光很燃！', BOO_NOTETIME: formatDateOffset(-1) },
        { BOO_NO: 95, FAC_NO: 4, MEM_NO: 3, BOO_DATETIME: formatDateOffset(-10) + ' 14:00:00', BOO_DATE: formatDateOffset(-5), BOO_TIME: 2, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '夜光球道超級酷炫，拍照超好看，球道很順！', BOO_NOTETIME: formatDateOffset(-4) },
        { BOO_NO: 96, FAC_NO: 5, MEM_NO: 1, BOO_DATETIME: formatDateOffset(-6) + ' 11:00:00', BOO_DATE: formatDateOffset(-3), BOO_TIME: 2, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 4, BOO_NOTE: '球具選擇很多，沙發區也很乾淨舒適。', BOO_NOTETIME: formatDateOffset(-2) },
        { BOO_NO: 97, FAC_NO: 7, MEM_NO: 4, BOO_DATETIME: formatDateOffset(-8) + ' 09:00:00', BOO_DATE: formatDateOffset(-4), BOO_TIME: 1, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '側邊燈光完全不刺眼，挑高空間打高遠球非常舒服！', BOO_NOTETIME: formatDateOffset(-3) },
        { BOO_NO: 98, FAC_NO: 8, MEM_NO: 2, BOO_DATETIME: formatDateOffset(-7) + ' 17:00:00', BOO_DATE: formatDateOffset(-3), BOO_TIME: 3, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '地墊抓地力超好，雙打跑動很安心。', BOO_NOTETIME: formatDateOffset(-2) },
        { BOO_NO: 99, FAC_NO: 10, MEM_NO: 2, BOO_DATETIME: formatDateOffset(-9) + ' 13:00:00', BOO_DATE: formatDateOffset(-4), BOO_TIME: 2, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '抱石路線設計很有趣，從 V0 到 V6 都有，新手也能玩得開心！', BOO_NOTETIME: formatDateOffset(-3) },
        { BOO_NO: 100, FAC_NO: 11, MEM_NO: 3, BOO_DATETIME: formatDateOffset(-6) + ' 16:00:00', BOO_DATE: formatDateOffset(-2), BOO_TIME: 2, BOO_STATUS: 3, BOO_QRCODE: 'images/qrcode.png', BOO_RANK: 5, BOO_NOTE: '15 公尺高空牆爬上去超震撼，教練指導非常細心！', BOO_NOTETIME: formatDateOffset(-1) }
      ],
      teams: [
        { TEAM_NO: 1, BOO_NO: 101, MEM_NO: 1, TEAM_NAME: '中大籃球火', TEAM_MEM: 10, TEAM_INFO: '週五晚上五對五全場友善交流，不限程度歡迎熱愛籃球的朋友一起流汗！', TEAM_IMG: 'fac-bask.jpg' },
        { TEAM_NO: 2, BOO_NO: 102, MEM_NO: 2, TEAM_NAME: '全倒俱樂部', TEAM_MEM: 6, TEAM_INFO: '霓虹球道歡樂保齡球團！新手也能輕鬆拿 Strike，賽後一起聚餐交流。', TEAM_IMG: 'fac-bowling.jpg' },
        { TEAM_NO: 3, BOO_NO: 103, MEM_NO: 3, TEAM_NAME: '晨間羽球雙打', TEAM_MEM: 8, TEAM_INFO: '早起運動精神好！雙打輪轉制，自備球拍即可，現場備有比賽級羽毛球。', TEAM_IMG: 'fac-bad.jpg' },
        { TEAM_NO: 4, BOO_NO: 104, MEM_NO: 4, TEAM_NAME: '蜘蛛人抱石團', TEAM_MEM: 8, TEAM_INFO: '一起來攻略新開路線！歡迎零基礎新手加入，互相幫忙看腳點超好玩。', TEAM_IMG: 'fac-climb.jpg' },
        { TEAM_NO: 5, BOO_NO: 105, MEM_NO: 3, TEAM_NAME: '三分射手訓練', TEAM_MEM: 8, TEAM_INFO: '科技全場實測投籃命中率，歡迎喜歡外線投射與跑戰術的球友報隊！', TEAM_IMG: 'basketball-ring.jpg' },
        { TEAM_NO: 6, BOO_NO: 106, MEM_NO: 4, TEAM_NAME: '星光保齡球夜', TEAM_MEM: 8, TEAM_INFO: '下班舒壓保齡球團，輕鬆玩無壓力，來認識新朋友吧！', TEAM_IMG: 'bg4.png' },
        { TEAM_NO: 7, BOO_NO: 107, MEM_NO: 2, TEAM_NAME: '羽球熱血殺球', TEAM_MEM: 6, TEAM_INFO: '中階雙打切磋局，重視節奏與拉吊跑動，歡迎高手來過招！', TEAM_IMG: 'bf7ae6a81a6017fe9238534fafea2f9f.jpg' },
        { TEAM_NO: 8, BOO_NO: 108, MEM_NO: 1, TEAM_NAME: '高空攀登挑戰', TEAM_MEM: 6, TEAM_INFO: '挑戰 15 公尺高空先鋒道，克服懼高症、突破自我極限！', TEAM_IMG: 'rockclimb.jpg' }
      ],
      team_mems: [
        { TEAM_MEM_NO: 1, TEAM_NO: 1, MEM_NO: 2 },
        { TEAM_MEM_NO: 2, TEAM_NO: 1, MEM_NO: 3 },
        { TEAM_MEM_NO: 3, TEAM_NO: 2, MEM_NO: 1 },
        { TEAM_MEM_NO: 4, TEAM_NO: 2, MEM_NO: 4 },
        { TEAM_MEM_NO: 5, TEAM_NO: 3, MEM_NO: 1 },
        { TEAM_MEM_NO: 6, TEAM_NO: 3, MEM_NO: 4 },
        { TEAM_MEM_NO: 7, TEAM_NO: 4, MEM_NO: 2 },
        { TEAM_MEM_NO: 8, TEAM_NO: 5, MEM_NO: 2 },
        { TEAM_MEM_NO: 9, TEAM_NO: 6, MEM_NO: 3 }
      ],
      team_keeps: [
        { TEAM_NO: 4, MEM_NO: 1 },
        { TEAM_NO: 5, MEM_NO: 1 }
      ],
      team_msgs: [
        { MSG_NO: 1, TEAM_NO: 1, MEM_NO: 2, MSG_INFO: '請問需要自己帶球嗎？第一次來 E7DOME 好期待！', MSG_DATE: formatDateOffset(-1) + ' 18:20:00' },
        { MSG_NO: 2, TEAM_NO: 1, MEM_NO: 1, MSG_INFO: '館內都有免費提供室內比賽球喔，穿乾淨室內球鞋來就好！', MSG_DATE: formatDateOffset(-1) + ' 18:35:00' },
        { MSG_NO: 3, TEAM_NO: 1, MEM_NO: 3, MSG_INFO: '已報名＋1，到時候一起熱血打全場！', MSG_DATE: formatDateOffset(0) + ' 09:10:00' },
        { MSG_NO: 4, TEAM_NO: 2, MEM_NO: 1, MSG_INFO: '終於有機會來打霓虹球道了，球鞋現場可以租嗎？', MSG_DATE: formatDateOffset(-1) + ' 20:05:00' },
        { MSG_NO: 5, TEAM_NO: 2, MEM_NO: 2, MSG_INFO: '可以喔！只要帶襪子來就可以了～', MSG_DATE: formatDateOffset(-1) + ' 20:12:00' }
      ],
      pointcards: [
        { CARD_NO: 1, CARD_PRICE: 500, CARD_POINTS: 550, CARD_STATUS: 1 },
        { CARD_NO: 2, CARD_PRICE: 1000, CARD_POINTS: 1200, CARD_STATUS: 1 },
        { CARD_NO: 3, CARD_PRICE: 3000, CARD_POINTS: 4000, CARD_STATUS: 1 }
      ],
      card_orders: [
        { ORDER_NO: 1001, CARD_NO: 2, MEM_NO: 1, ORDER_DATETIME: formatDateOffset(-12), CARD_PRICE: 1000, CARD_POINTS: 1200, CARD_METHOD: 1 },
        { ORDER_NO: 1002, CARD_NO: 3, MEM_NO: 1, ORDER_DATETIME: formatDateOffset(-5), CARD_PRICE: 3000, CARD_POINTS: 4000, CARD_METHOD: 3 },
        { ORDER_NO: 1003, CARD_NO: 1, MEM_NO: 2, ORDER_DATETIME: formatDateOffset(-3), CARD_PRICE: 500, CARD_POINTS: 550, CARD_METHOD: 2 },
        { ORDER_NO: 1004, CARD_NO: 2, MEM_NO: 3, ORDER_DATETIME: formatDateOffset(-1), CARD_PRICE: 1000, CARD_POINTS: 1200, CARD_METHOD: 1 }
      ],
      qa: [
        { KEY_WORD_NO: 1, KEY_WORD: '預約', ANSWER: '點選上方「預約場地」即可選擇籃球、保齡球、羽球或攀岩場，挑選未來 7 天與上午/下午/晚上時段就能立即預約！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 2, KEY_WORD: '點數', ANSWER: 'E7DOME 採點數預約制，新會員註冊即贈 5000 點！點數無使用期限，也能到「儲值點數」享最高 75 折加贈優惠。', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 3, KEY_WORD: '儲值', ANSWER: '前往「儲值點數」頁面即可透過信用卡、超商繳費或 LINE Pay 購買點數，儲值越多送越多！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 4, KEY_WORD: '揪團', ANSWER: '想找運動夥伴嗎？可以直接到「運動揪團」加入現有團，或在預約完成後點擊「來去揪團」當主揪！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 5, KEY_WORD: '時間', ANSWER: 'E7DOME 每日營業時間為 06:00 - 23:00，線上預約開放上午(10:00)、下午(14:00)、晚上(16:00)三個主要場次。', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 6, KEY_WORD: '地址', ANSWER: '本館位於桃園市中壢區中大路 300 號，館內提供免費機車停車位，歡迎搭乘大眾運輸或騎車前來！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 7, KEY_WORD: '場地', ANSWER: '我們擁有 4 大主題場館：籃球場、保齡球場、羽球場、攀岩場，共有 12 座專業室內場地，歡迎到「場地介紹」看看！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 8, KEY_WORD: '籃球', ANSWER: '星幻籃球場與科技全場採用 NBA 等級楓木地板與恆溫空調，每時段 400～600 點，可容納 12～24 人。', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 9, KEY_WORD: '保齡球', ANSWER: '霓虹與光影保齡球道備有全自動計分與炫彩燈光，免費提供球具，每時段 450～650 點！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 10, KEY_WORD: '羽球', ANSWER: '羽球場採 BWF 認證防滑地墊與防眩光側照燈，每時段 250～350 點，非常適合雙打切磋或親子同樂！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 11, KEY_WORD: '攀岩', ANSWER: '館內設有極限抱石牆與 15 公尺高空先鋒道，配備專業安全裝備與教練指導，新手也能輕鬆體驗！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 12, KEY_WORD: '你好', ANSWER: '嗨！歡迎來到 E7DOME 科技運動中心！你可以問我關於「預約」、「揪團」、「點數」、「場地」或「營業時間」的問題喔！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 13, KEY_WORD: '電話', ANSWER: '客服專線為 03-9876543，服務時間 06:00 - 23:00，歡迎隨時來電洽詢！', UNSOLVED_QUESTION: null },
        { KEY_WORD_NO: 14, KEY_WORD: null, ANSWER: null, UNSOLVED_QUESTION: '請問館內有淋浴間嗎？' },
        { KEY_WORD_NO: 15, KEY_WORD: null, ANSWER: null, UNSOLVED_QUESTION: '可以包場辦公司運動會嗎？' }
      ]
    };
  }

  function loadDB() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      // Fallback to default
    }
    var initial = createInitialDB();
    saveDB(initial);
    return initial;
  }

  function saveDB(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  }

  function resetDB() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(ADMIN_SESSION_KEY);
    return loadDB();
  }

  function getCurrentMember() {
    try {
      var memNo = localStorage.getItem(SESSION_KEY);
      if (!memNo) return null;
      var db = loadDB();
      var num = parseInt(memNo, 10);
      for (var i = 0; i < db.members.length; i++) {
        if (db.members[i].MEM_NO === num) return db.members[i];
      }
    } catch (e) {}
    return null;
  }

  function ensureDemoMember() {
    var mem = getCurrentMember();
    if (mem) return mem;
    var db = loadDB();
    if (db.members.length > 0) {
      localStorage.setItem(SESSION_KEY, String(db.members[0].MEM_NO));
      return db.members[0];
    }
    return null;
  }

  function loginMember(memId, memPsw) {
    var db = loadDB();
    for (var i = 0; i < db.members.length; i++) {
      var m = db.members[i];
      if (m.MEM_ID === memId && m.MEM_PSW === memPsw) {
        if (parseInt(m.MEM_STATUS, 10) === 1) {
          return { ok: false, status: '停權' };
        }
        localStorage.setItem(SESSION_KEY, String(m.MEM_NO));
        return { ok: true, member: m };
      }
    }
    return { ok: false, status: 'NG' };
  }

  function logoutMember() {
    localStorage.removeItem(SESSION_KEY);
  }

  function registerMember(data) {
    var db = loadDB();
    for (var i = 0; i < db.members.length; i++) {
      if (db.members[i].MEM_ID === data.MEM_ID) {
        return { ok: false, message: '帳號已存在' };
      }
    }
    var maxNo = db.members.reduce(function (acc, m) { return Math.max(acc, m.MEM_NO); }, 0);
    var newMem = {
      MEM_NO: maxNo + 1,
      MEM_ID: data.MEM_ID,
      MEM_PSW: data.MEM_PSW,
      MEM_NAME: data.MEM_NAME,
      MEM_PHONE: data.MEM_PHONE,
      MEM_POINTS: 5000,
      MEM_IMG: 'pic.jpg',
      MEM_STATUS: 0
    };
    db.members.push(newMem);
    saveDB(db);
    localStorage.setItem(SESSION_KEY, String(newMem.MEM_NO));
    return { ok: true, member: newMem };
  }

  function getCurrentAdmin() {
    try {
      var adminNo = localStorage.getItem(ADMIN_SESSION_KEY);
      var db = loadDB();
      if (adminNo) {
        var num = parseInt(adminNo, 10);
        for (var i = 0; i < db.admins.length; i++) {
          if (db.admins[i].ADMIN_NO === num) return db.admins[i];
        }
      }
      // Default to super admin for direct UI viewing
      return db.admins[0];
    } catch (e) {
      return { ADMIN_NO: 1, ADMIN_ID: 'admin', ADMIN_NAME: '總管理員', ADMIN_PERM: 0, ADMIN_STATUS: 0 };
    }
  }

  function loginAdmin(adminId, adminPsw) {
    var db = loadDB();
    for (var i = 0; i < db.admins.length; i++) {
      var a = db.admins[i];
      if (a.ADMIN_ID === adminId && a.ADMIN_PSW === adminPsw) {
        if (parseInt(a.ADMIN_STATUS, 10) === 1) {
          return { ok: false, message: '此管理員已停權' };
        }
        localStorage.setItem(ADMIN_SESSION_KEY, String(a.ADMIN_NO));
        return { ok: true, admin: a };
      }
    }
    return { ok: false, message: '帳號密碼錯誤' };
  }

  function logoutAdmin() {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }

  function setSelectedCate(cateNo) {
    try {
      sessionStorage.setItem(CATE_SESSION_KEY, String(cateNo));
    } catch (e) {}
  }

  function getSelectedCate(defaultVal) {
    try {
      var v = sessionStorage.getItem(CATE_SESSION_KEY);
      if (v) return parseInt(v, 10);
    } catch (e) {}
    return defaultVal;
  }

  function clearSelectedCate() {
    try {
      sessionStorage.removeItem(CATE_SESSION_KEY);
    } catch (e) {}
  }

  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  // Helpers that join relational mock tables just like the original SQL queries
  function getEnrichedTeams(filterCateNo) {
    var db = loadDB();
    var today = formatDateOffset(0);
    return db.teams.map(function (t) {
      var booking = db.bookings.find(function (b) { return b.BOO_NO === t.BOO_NO; }) || {};
      var facility = db.facilities.find(function (f) { return f.FAC_NO === booking.FAC_NO; }) || {};
      var leader = db.members.find(function (m) { return m.MEM_NO === t.MEM_NO; }) || {};
      var memList = db.team_mems
        .filter(function (tm) { return tm.TEAM_NO === t.TEAM_NO; })
        .map(function (tm) {
          var m = db.members.find(function (mm) { return mm.MEM_NO === tm.MEM_NO; });
          return m ? Object.assign({}, tm, m) : tm;
        });
      return Object.assign({}, t, {
        BOO_DATE: booking.BOO_DATE || formatDateOffset(1),
        BOO_DATETIME: booking.BOO_DATETIME || (formatDateOffset(1) + ' 10:00:00'),
        BOO_TIME: booking.BOO_TIME || 1,
        BOO_STATUS: booking.BOO_STATUS || 1,
        FAC_NO: facility.FAC_NO || 1,
        FAC_NAME: facility.FAC_NAME || '星幻籃球場 A',
        FAC_MEM: facility.FAC_MEM || 20,
        CATE_NO: facility.CATE_NO || 1,
        MEM_NAME: leader.MEM_NAME || '小七隊長',
        MEM_IMG: leader.MEM_IMG || 'pic.jpg',
        members: memList,
        currentCount: memList.length + 1
      });
    }).filter(function (t) {
      if (t.BOO_STATUS === 2) return false;
      if (t.BOO_DATE < today) return false;
      if (filterCateNo && parseInt(t.CATE_NO, 10) !== parseInt(filterCateNo, 10)) return false;
      return true;
    });
  }

  function getTeamById(teamNo) {
    var db = loadDB();
    var num = parseInt(teamNo, 10);
    var t = db.teams.find(function (x) { return x.TEAM_NO === num; });
    if (!t) return null;
    var booking = db.bookings.find(function (b) { return b.BOO_NO === t.BOO_NO; }) || {};
    var facility = db.facilities.find(function (f) { return f.FAC_NO === booking.FAC_NO; }) || {};
    var leader = db.members.find(function (m) { return m.MEM_NO === t.MEM_NO; }) || {};
    var memList = db.team_mems
      .filter(function (tm) { return tm.TEAM_NO === t.TEAM_NO; })
      .map(function (tm) {
        var m = db.members.find(function (mm) { return mm.MEM_NO === tm.MEM_NO; });
        return m ? Object.assign({}, tm, m) : tm;
      });
    var msgs = db.team_msgs
      .filter(function (msg) { return msg.TEAM_NO === t.TEAM_NO; })
      .map(function (msg) {
        var m = db.members.find(function (mm) { return mm.MEM_NO === msg.MEM_NO; }) || {};
        return Object.assign({}, msg, {
          MEM_NAME: m.MEM_NAME || '會員',
          MEM_IMG: m.MEM_IMG || 'pic.jpg'
        });
      });
    return Object.assign({}, t, {
      BOO_DATE: booking.BOO_DATE || formatDateOffset(1),
      BOO_DATETIME: booking.BOO_DATETIME || (formatDateOffset(1) + ' 10:00:00'),
      BOO_TIME: booking.BOO_TIME || 1,
      FAC_NO: facility.FAC_NO || 1,
      FAC_NAME: facility.FAC_NAME || '星幻籃球場 A',
      FAC_MEM: facility.FAC_MEM || 20,
      CATE_NO: facility.CATE_NO || 1,
      MEM_NAME: leader.MEM_NAME || '小七隊長',
      MEM_IMG: leader.MEM_IMG || 'pic.jpg',
      members: memList,
      currentCount: memList.length + 1,
      messages: msgs
    });
  }

  function renderTeamCardHTML(t, extraClasses) {
    var imgSrc = (t.TEAM_IMG || '').indexOf('data:') === 0
      ? t.TEAM_IMG
      : ('images/team_pic/' + (t.TEAM_IMG || 'fac-bask.jpg'));
    var day = (t.BOO_DATE || '').slice(8, 10);
    var month = formatMonthShort(t.BOO_DATE);
    return (
      '<li class="teamItem ' + (extraClasses || '') + '">' +
        '<a href="groupInfo.html?TEAM_NO=' + t.TEAM_NO + '">' +
          '<div class="teamOne">' +
            '<div class="teamDate_top">' +
              '<div class="dateGroup">' +
                '<div class="teamDay">' + escapeHtml(day) + '</div>' +
                '<div class="teamMonth">' + escapeHtml(month) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="teamPic">' +
              '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(t.TEAM_NAME) + '">' +
            '</div>' +
            '<div class="teamInfo">' +
              '<div class="teamMore">' +
                '<div class="morebg">更多資訊</div>' +
                '<div class="moreSkew">&gt;</div>' +
              '</div>' +
              '<div class="teamName">' + escapeHtml(t.TEAM_NAME) + '</div>' +
              '<div class="teamDate">' + escapeHtml(formatSlashDate(t.BOO_DATE)) + '</div>' +
              '<div class="teamMem">' +
                '揪團人數 ' +
                '<span>' + t.currentCount + '</span>/<span>' + t.TEAM_MEM + '</span>人' +
              '</div>' +
              '<div class="teamTxt">' + escapeHtml(t.TEAM_INFO) + '</div>' +
            '</div>' +
          '</div>' +
        '</a>' +
      '</li>'
    );
  }

  function getMemberImgSrc(img) {
    if (!img) return 'images/member_pic/pic.jpg';
    if (img.indexOf('data:') === 0 || img.indexOf('http') === 0) return img;
    return 'images/member_pic/' + img;
  }

  function getFacImgSrc(img) {
    if (!img) return 'images/fac_img/fac-bask.jpg';
    if (img.indexOf('data:') === 0 || img.indexOf('http') === 0) return img;
    return 'images/fac_img/' + img;
  }

  function answerBotQuestion(content) {
    var text = (content || '').trim();
    if (!text) return '請輸入您的問題';
    var db = loadDB();
    var matched = db.qa.filter(function (row) {
      return row.KEY_WORD && row.ANSWER && text.indexOf(row.KEY_WORD) !== -1;
    });
    if (matched.length > 0) {
      return matched.map(function (r) { return r.ANSWER; }).join('<br>');
    }
    var maxNo = db.qa.reduce(function (acc, q) { return Math.max(acc, q.KEY_WORD_NO); }, 0);
    db.qa.push({
      KEY_WORD_NO: maxNo + 1,
      KEY_WORD: null,
      ANSWER: null,
      UNSOLVED_QUESTION: text
    });
    saveDB(db);
    var fallbacks = [
      '可以詢問E7DOME團隊:>（試試問我「預約」、「場地」、「點數」、「揪團」或「營業時間」）',
      '稍等我去詢問！（目前已記錄至後台待回答問題，也可以先問我「籃球」、「保齡球」、「羽球」、「攀岩」）',
      '跟著我一起動DOME！試試輸入關鍵字：「預約」、「儲值」、「地址」、「電話」'
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  global.E7Store = {
    loadDB: loadDB,
    saveDB: saveDB,
    resetDB: resetDB,
    formatDateOffset: formatDateOffset,
    formatDateTimeNow: formatDateTimeNow,
    formatMonthShort: formatMonthShort,
    formatSlashDate: formatSlashDate,
    escapeHtml: escapeHtml,
    getBooTimeLabel: getBooTimeLabel,
    getBooTimeClock: getBooTimeClock,
    getCardMethodLabel: getCardMethodLabel,
    getCateName: getCateName,
    getCurrentMember: getCurrentMember,
    ensureDemoMember: ensureDemoMember,
    loginMember: loginMember,
    logoutMember: logoutMember,
    registerMember: registerMember,
    getCurrentAdmin: getCurrentAdmin,
    loginAdmin: loginAdmin,
    logoutAdmin: logoutAdmin,
    setSelectedCate: setSelectedCate,
    getSelectedCate: getSelectedCate,
    clearSelectedCate: clearSelectedCate,
    getQueryParam: getQueryParam,
    getEnrichedTeams: getEnrichedTeams,
    getTeamById: getTeamById,
    renderTeamCardHTML: renderTeamCardHTML,
    getMemberImgSrc: getMemberImgSrc,
    getFacImgSrc: getFacImgSrc,
    answerBotQuestion: answerBotQuestion
  };
})(window);
