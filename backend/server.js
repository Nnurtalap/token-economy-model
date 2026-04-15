const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Importing routes
const tokenRoutes = require('./routes/tokens');
const walletRoutes = require('./routes/wallet');
const analyticsRoutes = require('./routes/analytics');
const transactionRoutes = require('./routes/transactions');

// Using routes
app.use('/api/tokens', tokenRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/transactions', transactionRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
