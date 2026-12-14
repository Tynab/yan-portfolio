// Tóm tắt: Ghi nhớ (trong bộ nhớ, theo phiên tab) splash đã hiện hay chưa, để "/" chỉ chuyển sang /splash
// một lần khi settings.isSplash bật; sau đó Home hiển thị thẳng ở "/".
let shown = false;

export function hasShownSplash() {
  return shown;
}

export function markSplashShown() {
  shown = true;
}
