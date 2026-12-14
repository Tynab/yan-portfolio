// Tóm tắt: Test chuyển link hash cũ ("#/projects") sang path thật trước khi render.
import { legacyHashTarget, redirectLegacyHashRoute } from "./legacyHashRoute";

describe("legacyHashTarget", () => {
  it("chuyển route hash cũ sang path", () => {
    expect(legacyHashTarget("#/projects")).toBe("/projects");
    expect(legacyHashTarget("#/")).toBe("/");
  });

  it("giữ query của URL hoặc query nằm trong hash", () => {
    expect(legacyHashTarget("#/contact", "?ref=cv")).toBe("/contact?ref=cv");
    expect(legacyHashTarget("#/contact?ref=cv", "?x=1")).toBe(
      "/contact?ref=cv"
    );
  });

  it("bỏ qua hash không phải route (anchor trong trang) và hash rỗng", () => {
    expect(legacyHashTarget("#main-content")).toBeNull();
    expect(legacyHashTarget("")).toBeNull();
  });
});

test("redirectLegacyHashRoute gọi history.replaceState với path mới", () => {
  const history = { replaceState: vi.fn() };
  const target = redirectLegacyHashRoute(
    { hash: "#/education", search: "" },
    history
  );
  expect(target).toBe("/education");
  expect(history.replaceState).toHaveBeenCalledWith(null, "", "/education");
});

test("redirectLegacyHashRoute không đổi URL khi không có route hash", () => {
  const history = { replaceState: vi.fn() };
  expect(redirectLegacyHashRoute({ hash: "", search: "" }, history)).toBeNull();
  expect(history.replaceState).not.toHaveBeenCalled();
});
