let factorialResult = 0;
let seriesResult = 0;

const factorial = (n) => {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

const sumOfSeries = (n, a, b) => {
  return (n / 2) * (2 * a + (n - 1) * b);
};

const submitFactorial = (e) => {
  e.preventDefault();

  const n = Number(document.getElementById("n-factorial").value);
  console.log(n);
  factorialResult = factorial(n);
  document.getElementById("factorial-result").innerText = factorialResult;
  updateResult();
};

const submitSeries = (e) => {
  e.preventDefault();

  const n = Number(document.getElementById("n-series").value);
  const a = Number(document.getElementById("a-series").value);
  const b = Number(document.getElementById("b-series").value);
  seriesResult = sumOfSeries(n, a, b);

  document.getElementById("series-result").innerText = seriesResult;
  updateResult();
};

const updateResult = () => {
  document.getElementById("total").innerText = factorialResult + seriesResult;
};
