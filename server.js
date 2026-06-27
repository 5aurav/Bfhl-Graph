const express = require('express');
const cors = require('cors');
const bfhlRoute = require('./routes/bfhl');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/bfhl', bfhlRoute);

app.get('/', (req, res) => {
  res.json({ message: 'BFHL API is running.' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
