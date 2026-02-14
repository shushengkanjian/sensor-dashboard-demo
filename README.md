# Smart Sensor Dashboard Demo

A responsive, interactive web dashboard for visualizing IoT sensor data with AI analytics capabilities.

![Dashboard Screenshot](screenshot.png)

## Features

- **Real-time Sensor Monitoring**: Track temperature, humidity, pressure, and air quality
- **Interactive Charts**: Live-updating charts using Chart.js
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Simulated Data**: Realistic sensor data simulation with configurable sampling
- **AI Integration**: Toggle for AI-powered anomaly detection
- **System Status Panel**: Monitor connection, storage, and device health

## Technologies Used

- HTML5, CSS3 (Flexbox/Grid), JavaScript (ES6)
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) (Inter font family)

## Project Structure

```
demo-sensor-dashboard/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript logic
├── README.md           # This file
└── (optional) screenshot.png
```

## Getting Started

### Option 1: Open directly in browser
Simply open `index.html` in any modern web browser.

### Option 2: Run with local server
For better performance (especially for API simulations), use a local server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js with http-server
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

1. **Sensor Cards**: View current values of temperature, humidity, pressure, and air quality
2. **Trend Charts**: Mini charts show recent trends for each sensor
3. **Main Chart**: Interactive 24-hour timeline comparing all sensors
4. **Controls Panel**:
   - Adjust sampling rate (1-60 seconds)
   - Select data source (simulated/API/file)
   - Toggle AI anomaly detection
   - Manual refresh button
5. **System Status**: Monitor gateway, storage, and device health

## Customization

### Changing Sensor Ranges
Edit the `generateRandomValue()` function in `script.js` to adjust:
- Default values (`sensors` object)
- Minimum/maximum ranges
- Fluctuation amounts

### Adding New Sensors
1. Add HTML card in `index.html`
2. Update CSS in `style.css`
3. Extend JavaScript in `script.js`:
   - Add to `sensors` object
   - Create new mini chart
   - Update `updateSensorValues()` function

### Changing Colors
Modify CSS variables in `:root` section of `style.css`:
```css
:root {
    --primary-color: #4361ee;
    --secondary-color: #3a0ca3;
    --accent-color: #4cc9f0;
    /* ... */
}
```

## API Integration (Example)

For real sensor data, replace the simulated data function with API calls:

```javascript
async function fetchSensorData() {
    const response = await fetch('https://api.example.com/sensors');
    const data = await response.json();
    return data;
}
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - feel free to use for personal or commercial projects.

## Acknowledgments

- Created with [OpenClaw](https://openclaw.ai/) AI assistant
- Inspired by IoT dashboard designs for smart sensor research
- Icons by [Font Awesome](https://fontawesome.com/)
- Charts by [Chart.js](https://www.chartjs.org/)

---

**Created by**: Professor Wang Tao's OpenClaw Assistant  
**Date**: February 2026  
**Purpose**: Demo for full-stack development workflow verification