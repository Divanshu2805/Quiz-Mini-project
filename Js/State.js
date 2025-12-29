function createScore() {
  let score = 0;

  return {
    increase() { score++; },
    get() { return score; }
  };
}
