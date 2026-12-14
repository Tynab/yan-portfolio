import React, { useId, useMemo } from "react";

// Đổi mọi id trong SVG (gradient, mask...) sang id riêng của lần render này: cùng một icon xuất hiện nhiều lần
// trên một trang (vd. Python ở nhiều repo) thì id không trùng nhau.
function withUniqueIds(body, prefix) {
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  return ids.reduce(
    (result, id) =>
      result
        .split(`id="${id}"`)
        .join(`id="${prefix}${id}"`)
        .split(`#${id}"`)
        .join(`#${prefix}${id}"`)
        .split(`#${id})`)
        .join(`#${prefix}${id})`),
    body
  );
}

// Tóm tắt: Vẽ icon Iconify từ dữ liệu SVG sinh sẵn (scripts/generate-iconify-icons.mjs), không cần script CDN.
// Kích thước giống Iconify 1.x với data-inline="false": cao 1em (theo font-size), rộng theo tỉ lệ icon.
function IconifyIcon({ icon, data, style }) {
  const prefix = `i${useId().replace(/[^a-zA-Z0-9_-]/g, "")}-`;
  const entry = data[icon];
  const body = useMemo(
    () => (entry ? withUniqueIds(entry.body, prefix) : ""),
    [entry, prefix]
  );
  if (!entry) return null;

  return (
    <svg
      className="iconify"
      data-icon={icon}
      xmlns="http://www.w3.org/2000/svg"
      width={entry.width}
      height="1em"
      viewBox={entry.viewBox}
      preserveAspectRatio="xMidYMid meet"
      style={style}
      aria-hidden="true"
      focusable="false"
      // Dữ liệu SVG lấy từ package @iconify-json lúc sinh file, không phải nội dung người dùng nhập.
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

export default IconifyIcon;
