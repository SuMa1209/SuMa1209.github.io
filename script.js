//   1. 作品カードの矢印ボタン
//   2. 作品カードの自動スクロール（ループ）
//   3. スクロールで表示
//   4. スマホ用メニューの開け閉め

(function () {
  var ARROW_SCROLL_AMOUNT = 340;   // 矢印ボタンを押下したときの移動範囲（px）
  var AUTO_SCROLL_SPEED = 1;       // 自動スクロールの速さ
  var TOUCH_RESUME_DELAY = 2000;   // スマホ用スクロール再開時間
  var FADE_IN_THRESHOLD = 0.15;    // 表示

  // 1. 作品カードの矢印ボタン
  function setupArrowButtons() {
    // カードが並んでいる入れ物を探す
    var track = document.getElementById('works-track');

    // 矢印ボタンを全部探して、それぞれにクリックの動きを付ける
    var buttons = document.querySelectorAll('.carousel-arrows button');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        // data-direction の数字（-1 か 1）に ARROW_SCROLL_AMOUNT をかけた分だけ、横にスクロールする
        var direction = Number(button.dataset.direction);
        track.scrollBy({ left: direction * ARROW_SCROLL_AMOUNT, behavior: 'smooth' });
      });
    });
  }

  // 2. 作品カードの自動スクロール（ループ）
  function setupAutoScroll() {
    var track = document.getElementById('works-track');
    var carousel = document.querySelector('.works-carousel');

    var isPaused = false;

    Array.from(track.children).forEach(function (card) {
      track.appendChild(card.cloneNode(true));
    });

    // 1コマごとに、少しずつ右へ動かす関数
    function moveOneStep() {
      if (!isPaused) {
        track.scrollLeft += AUTO_SCROLL_SPEED;   // 右に少しスクロール

        // 1組分動いたら、先頭に戻る
        var halfWidth = track.scrollWidth / 2;
        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      // 次のコマでもう一度この関数を呼ぶ（これで動き続ける）
      requestAnimationFrame(moveOneStep);
    }
    moveOneStep();

    // カーソルを乗せるときは止める
    carousel.addEventListener('mouseenter', function () { isPaused = true; });
    carousel.addEventListener('mouseleave', function () { isPaused = false; });

    // スマホ用の止める
    carousel.addEventListener('touchstart', function () { isPaused = true; });
    carousel.addEventListener('touchend', function () {
      setTimeout(function () { isPaused = false; }, TOUCH_RESUME_DELAY);
    });
  }

  // 3. スクロールで画面に入ったら表示  
  function setupFadeIn() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {                     
          entry.target.classList.add('is-visible');      
        }
      });
    }, { threshold: FADE_IN_THRESHOLD });

    // .fade-in が付いている要素を全部見張る
    document.querySelectorAll('.fade-in').forEach(function (element) {
      observer.observe(element);
    });
  }

  // 4. スマホ用メニューの開け閉め
  function setupMobileMenu() {
    var header = document.querySelector('header');
    var menuButton = document.getElementById('menu-button');

    // メニューを閉じる関数
    function closeMenu() {
      header.classList.remove('is-open');   
      menuButton.textContent = '☰';         
    }

    // ☰ ボタンを押したとき
    menuButton.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-open');
      menuButton.textContent = isOpen ? '✕' : '☰';   
    });

    document.querySelectorAll('nav a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }


  // ==================================================
  // 最後に、1〜4 を動かす
  // ==================================================
  setupArrowButtons();
  setupAutoScroll();
  setupFadeIn();
  setupMobileMenu();

})();
