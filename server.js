const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const rateLimit = require('./middlewares/rateLimitMiddleware');
const subscriptionRoutes = require('./controllers/subscriptionController');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(rateLimit);

app.use('/api', subscriptionRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));