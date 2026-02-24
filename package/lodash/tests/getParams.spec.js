const _getParams = require("../lib/getParams");

describe("getParams", () => {
  it("get url value", () => {
    expect(_getParams("name", "https://www.baidu.com?name=yuhua")).toBe(
      "yuhua"
    );
  });

  it("sholud be empty", () => {
    expect(_getParams("name")).toBe("");
  });

  it("url value sholud be empty", () => {
    expect(_getParams("name", "https://www.baidu.com")).toBe("");
  });

  it("url value sholud be yuhua", () => {
    const originalWindow = global.window;

    global.window = {
      location: {
        href: "https://www.baidu.com?name=yuhua",
      },
    };
    expect(_getParams("name")).toBe("yuhua");

    global.window = originalWindow;
  });

  it("should return empty when window is undefined", () => {
    const originalWindow = global.window;
    delete global.window;

    expect(_getParams("name")).toBe("");

    global.window = originalWindow;
  });

  it("should return empty when window.location is missing", () => {
    const originalWindow = global.window;

    global.window = {};

    expect(_getParams("name")).toBe("");

    global.window = originalWindow;
  });
});
