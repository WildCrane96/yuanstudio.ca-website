/* 寫真音樂播放器：點播放才載入音訊（assets/music/track.js），不自動播放。
   切頁音樂會停（靜態站限制）；進度/音量/循環記在 sessionStorage，
   進下一頁以呼吸光提示點播放續播，不承諾無縫連續。 */
(function () {
  if (document.querySelector(".music-player")) return;
  var TRACK_SRC = "assets/music/track.js?v=20261230z61";
  var KEY = "yuanstudio-music";
  var saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }

  var box = document.createElement("div");
  box.className = "music-player";
  box.setAttribute("aria-label", "音樂播放器");
  box.innerHTML =
    '<div class="mp-row">' +
      '<button type="button" class="mp-play" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6.5,5 6.5,19 17.5,12" fill="currentColor"/></svg></button>' +
      '<div class="mp-meta"><div class="mp-title">Meditation Impromptu 01</div>' +
      '<div class="mp-sub">Kevin MacLeod · 鋼琴</div></div>' +
      '<button type="button" class="mp-icon mp-loop" aria-label="循環播放" title="循環播放">↻</button>' +
      '<button type="button" class="mp-icon mp-toggle" aria-label="展開播放器" title="音量與曲目說明">⋯</button>' +
    '</div>' +
    '<div class="mp-progress"><span class="mp-time mp-cur">0:00</span>' +
      '<input type="range" class="mp-seek" min="0" max="1000" value="0" aria-label="播放進度">' +
      '<span class="mp-time mp-dur">3:33</span></div>' +
    '<div class="mp-more">' +
      '<div class="mp-vol"><span>音量</span><input type="range" class="mp-volume" min="0" max="100" value="80" aria-label="音量"></div>' +
      '<p class="mp-credit">&ldquo;Meditation Impromptu 01&rdquo; Kevin MacLeod (<a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100163" target="_blank" rel="noopener">incompetech.com</a>)<br>' +
      'Licensed under Creative Commons: By Attribution 4.0<br>' +
      '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">creativecommons.org/licenses/by/4.0</a> · 已壓縮音質</p>' +
    '</div>';
  document.body.appendChild(box);

  var playBtn = box.querySelector(".mp-play");
  var loopBtn = box.querySelector(".mp-loop");
  var toggleBtn = box.querySelector(".mp-toggle");
  var seek = box.querySelector(".mp-seek");
  var curEl = box.querySelector(".mp-cur");
  var durEl = box.querySelector(".mp-dur");
  var vol = box.querySelector(".mp-volume");
  var sub = box.querySelector(".mp-sub");

  var audio = new Audio();
  audio.preload = "none";
  audio.loop = saved.loop !== false;
  audio.volume = typeof saved.volume === "number" ? saved.volume : 0.8;
  vol.value = Math.round(audio.volume * 100);
  loopBtn.classList.toggle("on", audio.loop);

  var loaded = false, loading = false, seeking = false;
  var resumeAt = typeof saved.time === "number" && saved.time > 3 ? saved.time : 0;
  if (saved.playing && resumeAt) {
    box.classList.add("resume");
    sub.textContent = "點播放續播 · Kevin MacLeod";
  }

  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ":" + (r < 10 ? "0" : "") + r;
  }
  function save() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        time: audio.currentTime || resumeAt || 0,
        playing: !audio.paused && !audio.ended,
        volume: audio.volume,
        loop: audio.loop
      }));
    } catch (e) {}
  }
  function paint() {
    var d = audio.duration || 212.8;
    var t = loaded ? (audio.currentTime || 0) : (resumeAt || 0);
    if (!seeking) seek.value = d ? Math.round(t / d * 1000) : 0;
    seek.style.setProperty("--mp-fill", (d ? t / d * 100 : 0) + "%");
    curEl.textContent = fmt(t);
    durEl.textContent = fmt(d);
  }
  function setPlayingUI() {
    var playing = !audio.paused && !audio.ended;
    playBtn.innerHTML = playing ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6.5,5 6.5,19 17.5,12" fill="currentColor"/></svg>';
    playBtn.setAttribute("aria-label", playing ? "暫停" : "播放");
    if (playing) { box.classList.remove("resume"); sub.textContent = "Kevin MacLeod · 鋼琴"; }
  }
  function loadAndPlay() {
    if (loaded) { audio.play(); return; }
    if (loading) return;
    loading = true;
    playBtn.disabled = true;
    sub.textContent = "載入中…";
    var s = document.createElement("script");
    s.src = TRACK_SRC;
    s.onload = function () {
      loaded = true; loading = false; playBtn.disabled = false;
      audio.src = window.__musicData;
      if (resumeAt) {
        audio.addEventListener("loadedmetadata", function once() {
          audio.removeEventListener("loadedmetadata", once);
          try { audio.currentTime = Math.min(resumeAt, (audio.duration || resumeAt) - 1); } catch (e) {}
          paint();
        });
      }
      audio.play();
    };
    s.onerror = function () {
      loading = false; playBtn.disabled = false;
      sub.textContent = "載入失敗，再點一次";
    };
    document.body.appendChild(s);
  }

  playBtn.addEventListener("click", function () {
    if (!loaded) { loadAndPlay(); return; }
    if (audio.paused || audio.ended) audio.play(); else audio.pause();
  });
  loopBtn.addEventListener("click", function () {
    audio.loop = !audio.loop;
    loopBtn.classList.toggle("on", audio.loop);
    save();
  });
  toggleBtn.addEventListener("click", function () {
    box.classList.toggle("open");
    toggleBtn.setAttribute("aria-label", box.classList.contains("open") ? "收起播放器" : "展開播放器");
  });
  seek.addEventListener("input", function () {
    seeking = true;
    var d = audio.duration || 212.8;
    seek.style.setProperty("--mp-fill", (seek.value / 10) + "%");
    curEl.textContent = fmt(seek.value / 1000 * d);
  });
  seek.addEventListener("change", function () {
    var d = audio.duration || 212.8;
    resumeAt = seek.value / 1000 * d;
    if (loaded) { try { audio.currentTime = resumeAt; } catch (e) {} }
    seeking = false;
    paint(); save();
  });
  vol.addEventListener("input", function () {
    audio.volume = vol.value / 100;
    save();
  });

  audio.addEventListener("play", function () { setPlayingUI(); save(); });
  audio.addEventListener("pause", function () { setPlayingUI(); save(); });
  audio.addEventListener("ended", function () { setPlayingUI(); resumeAt = 0; save(); paint(); });
  audio.addEventListener("timeupdate", function () { paint(); save(); });
  audio.addEventListener("loadedmetadata", paint);
  window.addEventListener("pagehide", save);
  /* 返回修復：bfcache 恢復舊頁時 body 可能殘留 leaving/returning，
     播放器淡出狀態卡住看不見；pageshow 時主動清掉並與 sessionStorage 重新同步。 */
  function restore() {
    document.body.classList.remove("leaving", "returning");
    var w = document.querySelector(".wrap");
    if (w) w.classList.remove("leaving", "return-zoom");
    box.classList.add("mp-restored");
    var s2 = {};
    try { s2 = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    if (audio.paused || audio.ended) {
      if (typeof s2.time === "number" && s2.time > 3) resumeAt = s2.time;
      if (typeof s2.volume === "number") { audio.volume = s2.volume; vol.value = Math.round(s2.volume * 100); }
      if (typeof s2.loop === "boolean") { audio.loop = s2.loop; loopBtn.classList.toggle("on", audio.loop); }
      if (s2.playing && resumeAt) {
        box.classList.add("resume");
        sub.textContent = "點播放續播 · Kevin MacLeod";
      } else if (!s2.playing) {
        box.classList.remove("resume");
        sub.textContent = "Kevin MacLeod · 鋼琴";
      }
    }
    setPlayingUI();
    paint();
  }
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { restore(); return; }
    /* 一般載入：等入場淡入播完再兜底確保可見，不打斷動態 */
    setTimeout(function () {
      if (!document.body.classList.contains("leaving")) restore();
    }, 2100);
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !document.body.classList.contains("leaving")) restore();
  });
  /* z108 手機：播放器可拖動懸浮。按住播放器空白處（標題/邊框）拖到任意位置，
     鬆手停住；按鈕、進度條、音量、連結不觸發拖動，拖完不誤觸點擊。
     初始位置左下（雙封面在下方留白區、內頁左下），不擋名字；桌面不啟用。 */
  (function () {
    var mq = window.matchMedia("(max-width:760px)");
    var POS_KEY = KEY + "-pos-left"; /* 2027-01-01 播放器改左下，舊拖動位置作廢 */
    function clampPos(x, y) {
      var w = box.offsetWidth, h = box.offsetHeight;
      return {
        x: Math.max(4, Math.min(x, window.innerWidth - w - 4)),
        y: Math.max(4, Math.min(y, window.innerHeight - h - 4))
      };
    }
    function place(x, y) {
      var p = clampPos(x, y);
      box.style.left = p.x + "px";
      box.style.top = p.y + "px";
      box.style.right = "auto";
      box.style.bottom = "auto";
      box.style.margin = "0";
      return p;
    }
    /* 還原上次拖到的位置（同一瀏覽會話內切頁也停在那兒） */
    try {
      var pos = JSON.parse(sessionStorage.getItem(POS_KEY) || "null");
      if (pos && mq.matches && typeof pos.x === "number") {
        requestAnimationFrame(function () { place(pos.x, pos.y); });
      }
    } catch (e) {}

    var drag = null, suppressClick = false;
    box.addEventListener("pointerdown", function (e) {
      if (!mq.matches) return;
      /* 小方塊只有播放箭頭：按住箭頭可拖，輕點才是播放/暫停（拖完抑制點擊） */
      if (e.target.closest("input,a")) return;
      if (e.target.closest("button") && !e.target.closest(".mp-play")) return;
      var r = box.getBoundingClientRect();
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top, moved: false };
    });
    box.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        box.classList.add("mp-dragging");
        try { box.setPointerCapture(drag.id); } catch (err) {}
      }
      e.preventDefault();
      place(drag.ox + dx, drag.oy + dy);
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 350);
        var r = box.getBoundingClientRect();
        try { sessionStorage.setItem(POS_KEY, JSON.stringify({ x: r.left, y: r.top })); } catch (err) {}
      }
      box.classList.remove("mp-dragging");
      drag = null;
    }
    box.addEventListener("pointerup", endDrag);
    box.addEventListener("pointercancel", endDrag);
    box.addEventListener("click", function (e) {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    window.addEventListener("resize", function () {
      if (!mq.matches || !box.style.left) return;
      var r = box.getBoundingClientRect();
      place(r.left, r.top);
    });
  })();
  paint();
})();
