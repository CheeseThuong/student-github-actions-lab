const { sum, multiply, getLabInfo } = require("./app");

test("sum(2, 3) should return 5", () => {
  expect(sum(2, 3)).toBe(5);
});

test("multiply(4, 5) should return 20", () => {
  expect(multiply(4, 5)).toBe(20);
});

test("getLabInfo should return ready status", () => {
  expect(getLabInfo()).toEqual(
    expect.objectContaining({
      name: "GitHub Actions CI/CD Lab",
      status: "ready"
    })
  );
});
