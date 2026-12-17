
const { add, subtract } = require("./app");

test("Addition test", () => {
    expect(add(10, 20)).toBe(30);
});

test("Subtraction test", () => {
    expect(subtract(20, 10)).toBe(10);
});
