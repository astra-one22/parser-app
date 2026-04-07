const express = require('express');
const cors = require('cors');
const rateLimit = require('./middlewares/rateLimitMiddleware');
const subscriptionRoutes = require('./backend/controllers/subscriptionController');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit);

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api', subscriptionRoutes);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});