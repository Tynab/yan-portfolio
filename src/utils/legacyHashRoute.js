// Tóm tắt: Chuyển link cũ dạng hash (thời HashRouter, vd. "/#/projects") sang path thật ("/projects")
// trước khi React render, để bookmark và kết quả tìm kiếm cũ vẫn vào đúng trang với BrowserRouter.

// Trả về URL mới (path + query) nếu hash là route cũ "#/..."; ngược lại trả về null.
export function legacyHashTarget(hash, search = "") {
  if (!hash || !hash.startsWith("#/")) return null;
  const route = hash.slice(1);
  // Query nằm trong hash ("#/contact?x=1") được ưu tiên, nếu không thì giữ query thật của URL.
  return route.includes("?") ? route : `${route}${search}`;
}

// Thay URL hiện tại bằng history.replaceState (không thêm mục lịch sử, không tải lại trang).
export function redirectLegacyHashRoute(
  location = window.location,
  history = window.history
) {
  const target = legacyHashTarget(location.hash, location.search);
  if (target) history.replaceState(null, "", target);
  return target;
}
