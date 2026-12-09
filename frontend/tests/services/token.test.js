import { beforeEach, describe, expect, test } from "vitest";
import { isTokenValid, handleExpiredToken } from "../../src/services/token";


function makeToken(exp) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT"}));
  const payload = btoa(JSON.stringify({ sub: "123", exp}));
  return `${header}.${payload}.fakesignature`;
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);

describe("isTokenValid", () => {
  test("returns true if a token is expiring in the future", () => {
    expect(isTokenValid(makeToken(nowInSeconds() + 60))).toBe(true);
  });

  test("returns false for an expired token", () => {
    expect(isTokenValid(makeToken(nowInSeconds() - 60))).toBe(false);
  });

  test("returns false for missing or invalid token", () => {
    expect(isTokenValid(null)).toBe(false);
    expect(isTokenValid("testToken")).toBe(false);
  });
})


describe("handleExpiredToken", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("with a 401 status remove the token and dispatches auth-expired event", () => {
    localStorage.setItem("token", "abc");
    const listener = vi.fn();
    window.addEventListener("auth-expired", listener);

    handleExpiredToken({ status: 401 });

    expect(localStorage.getItem("token")).toBeNull();
    expect(listener).toHaveBeenCalledTimes(1);
    
    window.removeEventListener("auth-expired", listener);
  });
});

