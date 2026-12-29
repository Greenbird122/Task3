const express = require('express');
const app = express();

const {requireLogin} =require('./middleware/auth');
const authRoutes = require('./routes/auth');
const deliveryRoutes =require('./routes/deliveries');
const reportRoutes = require('./routes/reports');
const farmerRoutes = require('./routes/farmers');

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

//Public
app.use('/api/auth', authRoutes);

//Proteected routes
app.use('/api/deliveries', requireLogin, deliveryRoutes);
app.use('/api/reports', requireLogin,  reportRoutes);
app.use('/api/farmers', requireLogin, farmerRoutes);

const port = 3000;

app.listen(port, ()=>{
    console.log(`Server running on: http://localhost:${port}`);
});
