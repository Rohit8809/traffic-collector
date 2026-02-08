

require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

let trafficData = [];

app.get('/', (req, res) => {
	    res.send("Traffic Collector Service Running");
});

/* HEALTH CHECK */
app.get('/health', (req, res) => {
	    res.status(200).json({
		            status: "UP"
		        });
});

app.post('/traffic', (req, res) => {
	    const data = {
		            location: req.body.location,
		            vehicleCount: req.body.vehicleCount,
		            timestamp: new Date()
		        };

	    trafficData.push(data);
	    res.status(201).send(data);
});

app.get('/traffic', (req, res) => {
	    res.json(trafficData);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
	    console.log(`Traffic Collector running on port ${PORT}`);
});








