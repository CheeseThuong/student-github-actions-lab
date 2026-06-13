function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function getLabInfo() {
  return {
    name: "GitHub Actions CI/CD Lab",
    description: "Node.js project for practicing CI/CD with GitHub Actions",
    status: "ready"
  };
}

if (require.main === module) {
  const info = getLabInfo();
  console.log(info.name);
  console.log(info.description);
  console.log(`sum(2, 3) = ${sum(2, 3)}`);
  console.log(`multiply(4, 5) = ${multiply(4, 5)}`);
}

module.exports = { sum, multiply, getLabInfo };
