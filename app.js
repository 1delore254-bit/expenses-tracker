// validateAmount.js
function validateAmount(req, res, next) {
  const { amount } = req.body;

  if (amount === undefined) {
    return res.status(400).json({ error: "Amount is required" });
  }

  if (typeof amount !== "number" || isNaN(amount)) {
    return res.status(400).json({ error: "Amount must be a number" });
  }

  if (amount <= 0) {
    return res.status(400).json({ error: "Amount must be greater than zero" });
  }

  next(); // move to the next step if all checks pass
}

module.exports = validateAmount;