// Green version pricing logic – maybe a slightly different formula
async function getPrice(params) {
  const base = params.base || 100;
  const multiplier = params.multiplier || 1.5;
  const discount = params.discount || 5;
  const price = base * multiplier - discount;
  return { version: 'green', price };
}

module.exports = {
  getPrice
};
