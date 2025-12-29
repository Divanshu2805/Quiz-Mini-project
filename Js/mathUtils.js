function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++)
    if (n % i === 0) return false;
  return true;
}

function hcf(a, b) {
  return b === 0 ? a : hcf(b, a % b);
}

function lcm(a, b) {
  return (a * b) / hcf(a, b);
}
