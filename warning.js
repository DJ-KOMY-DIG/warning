'use strict'

const audio = new Audio("Warning.mp3");

// 最大化
const maximizeWindow = () => {
  // 画面の幅と高さ
  const screenWidth = window.screen.width;
  const screenHeight = window.screen.height;

  console.log(screenWidth);

  // ウィンドウを画面の左上 (0, 0) に移動
  window.moveTo(0, 0);

  // ウィンドウのサイズを画面の幅と高さに設定
  window.resizeTo(screenWidth, screenHeight);
}

// 点滅処理
window.addEventListener("load", () => {
  setInterval(function() {
    document.querySelectorAll(".warning").forEach((e) => {
      e.style.visibility = e.style.visibility == "hidden" ? "visible" : "hidden";
    });
  }, 600);
});

// 最大化
// maximizeWindow();

// audio.play();

// audio.addEventListener('error', function(e) {
//   console.error('エラーが発生しました:', e);
// });

