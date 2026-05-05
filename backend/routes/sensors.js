const express = require('express');
const SensorData = require('../models/SensorData');
const auth = require('../middleware/auth');

const router = express.Router();

// Get latest sensor data for user
router.get('/latest', auth, async (req, res) => {
  try {
    const sensorData = await SensorData.findOne({ userId: req.userId }).sort({ timestamp: -1 });
    
    if (!sensorData) {
      // Return dummy data if no data exists
      return res.json({
        temperature: 28.5,
        humidity: 65,
        mq2Gas: 4095,
        mq4Methane: 1365,
        pulse: 1365,
        timestamp: new Date()
      });
    }

    res.json(sensorData);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get sensor data history
router.get('/history', auth, async (req, res) => {
  try {
    const sensorData = await SensorData.find({ userId: req.userId })
      .sort({ timestamp: -1 })
      .limit(50);

    res.json(sensorData);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Add sensor data (for ESP32 to post data)
router.post('/add', auth, async (req, res) => {
  try {
    const { temperature, humidity, mq2Gas, mq4Methane, pulse } = req.body;

    const sensorData = new SensorData({
      userId: req.userId,
      temperature,
      humidity,
      mq2Gas,
      mq4Methane,
      pulse
    });

    await sensorData.save();
    res.json({ message: 'Sensor data saved', data: sensorData });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
