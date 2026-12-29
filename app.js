const express = require('express');
const app = express();

const {requireLogin} =require('./middleware/auth');
const authRoutes = require('./routes/auth');
const deliveryRoutes =require('./routes/deliveries');
const reportRoutes = require('./routes/reports');
const farmerRoutes = require('./routes/farmers');

app.use(express.json());

//Public
app.use('/api/auth', authRoutes);

//Proteected routes
app.use('/api/deliveries', requireLogin, deliveryRoutes);
app.use('/api/reports', requireLogin,  reportRoutes);
app.use('/api/farmers', requireLogin, farmerRoutes);

app.listen(3000, ()=>{
    console.log(`Server running on: http://localhost:${port}`);
});