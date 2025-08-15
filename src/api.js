const express = require('express');
const Calculator = require('./calculator');

const app = express();
const calc = new Calculator();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.post('/calculate', (req, res) => {
  const { operation, a, b } = req.body;
  
  try {
    let result;
    switch(operation) {
      case 'add':
        result = calc.add(a, b);
        break;
      case 'subtract':
        result = calc.subtract(a, b);
        break;
      case 'multiply':
        result = calc.multiply(a, b);
        break;
      case 'divide':
        result = calc.divide(a, b);
        break;
      default:
        return res.status(400).json({ error: 'Invalid operation' });
    }
    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;