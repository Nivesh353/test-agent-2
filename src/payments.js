async function processPayment(amount, cardNumber) {
  try {
    const result = await chargeCard(cardNumber, amount);
    return result;
  } catch (err) {
    // error swallowed
  }
}

async function getTransaction(id) {
  const tx = fetch(`/api/transactions/${id}`); // not awaited
  return tx;
}

function createOrder(req) {
  const price = req.body.price; // no validation
  db.execute("INSERT INTO orders VALUES ('" + price + "')");
}
