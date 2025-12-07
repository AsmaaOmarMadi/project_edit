import { expect } from "chai";
import { shuffleArray } from "../src/Shuffle.js";

describe("shuffleArray", () => {
  it("should shuffle the array", () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(arr);
    expect(shuffled).to.have.members(arr);
    expect(shuffled).to.not.deep.equal(arr); // احتمالي لكن غالبًا مختلف
  });
});
