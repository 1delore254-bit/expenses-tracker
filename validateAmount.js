// validateAmount.js
function validateAmount(req, res, next) {
  const { amount } = req.body;

  // Check if amount is missing
  if (amount === undefined) {
    return res.status(400).json({ error: "Amount is required" });
  }

  // Check if amount is a number
  if (typeof amount !== "number" || isNaN(amount)) {
    return res.status(400).json({ error: "Amount must be a number" });
  }

  // Check if amount is positive
  if (amount <= 0) {
    return res.status(400).json({ error: "Amount must be greater than zero" });
  }

  // If all checks pass, move on
  next();
}

module.exports = validateAmount;
