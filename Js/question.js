
function generateQuestion() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const operators = ["+", "-", "*"];

  const operator = operators[Math.floor(Math.random() * operators.length)];
  let answer;

  if (operator === "+") answer = a + b;
  else if (operator === "-") answer = a - b;
  else answer = a * b;

  return {
    question: `${a} ${operator} ${b} = ?`,
    answer
  }
    

}

function generateOptions(correct) {
  const options = [correct];

  for (let i = 0; i < 3; i++) {
    options.push(correct + Math.floor(Math.random() * 5 + 1));
  }

  return options
    .map(o => o)
    .sort(() => Math.random() - 0.5);
}
