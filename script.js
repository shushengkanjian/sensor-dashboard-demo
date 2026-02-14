// Smart Sensor Dashboard - Interactive Script

document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Initialize charts
    const tempChart = createMiniChart('temp-chart', '#e74c3c');
    const humidityChart = createMiniChart('humidity-chart', '#3498db');
    const pressureChart = createMiniChart('pressure-chart', '#2ecc71');
    const mainChart = createMainChart('main-chart');
    
    // Initialize sensor values
    const sensors = {
        temperature: 23.5,
        humidity: 65,
        pressure: 1013,
        airQuality: 42
    };
    
    // Update time display
    function updateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('update-time').textContent = timeStr;
    }
    
    // Generate random data within range
    function generateRandomValue(current, min, max, fluctuation = 0.5) {
        const change = (Math.random() - 0.5) * 2 * fluctuation;
        let newValue = current + change;
        newValue = Math.max(min, Math.min(max, newValue));
        return Math.round(newValue * 10) / 10;
    }
    
    // Update sensor values
    function updateSensorValues() {
        sensors.temperature = generateRandomValue(sensors.temperature, 20, 26, 0.3);
        sensors.humidity = generateRandomValue(sensors.humidity, 60, 70, 1);
        sensors.pressure = generateRandomValue(sensors.pressure, 1005, 1020, 0.5);
        sensors.airQuality = generateRandomValue(sensors.airQuality, 30, 80, 2);
        
        // Update displays
        document.getElementById('temp-value').textContent = sensors.temperature;
        document.getElementById('humidity-value').textContent = Math.round(sensors.humidity);
        document.getElementById('pressure-value').textContent = Math.round(sensors.pressure);
        document.getElementById('aqi-value').textContent = Math.round(sensors.airQuality);
        
        // Update AQI quality indicator
        const aqiQuality = document.getElementById('aqi-quality');
        const progressFill = document.querySelector('.progress-fill');
        const aqiValue = sensors.airQuality;
        
        progressFill.style.width = `${aqiValue / 5}%`;
        
        if (aqiValue < 50) {
            aqiQuality.textContent = 'Good';
            aqiQuality.style.background = '#2ecc71';
        } else if (aqiValue < 100) {
            aqiQuality.textContent = 'Moderate';
            aqiQuality.style.background = '#f39c12';
        } else {
            aqiQuality.textContent = 'Poor';
            aqiQuality.style.background = '#e74c3c';
        }
        
        // Update mini charts
        updateMiniChart(tempChart, sensors.temperature, 20, 26);
        updateMiniChart(humidityChart, sensors.humidity, 60, 70);
        updateMiniChart(pressureChart, sensors.pressure, 1005, 1020);
        
        // Update main chart with new data point
        updateMainChart(mainChart, sensors);
        
        updateTime();
    }
    
    // Create mini chart for sensor cards
    function createMiniChart(canvasId, color) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array.from({length: 10}, (_, i) => ''),
                datasets: [{
                    data: Array.from({length: 10}, () => 50),
                    borderColor: color,
                    backgroundColor: color + '20',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { display: false },
                    y: { display: false }
                }
            }
        });
    }
    
    // Update mini chart with new data
    function updateMiniChart(chart, value, min, max) {
        if (chart.data.datasets[0].data.length >= 15) {
            chart.data.datasets[0].data.shift();
        }
        // Normalize value to 0-100 range for consistent chart display
        const normalizedValue = ((value - min) / (max - min)) * 100;
        chart.data.datasets[0].data.push(normalizedValue);
        chart.update('none');
    }
    
    // Create main chart
    function createMainChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: generateTimeLabels(24),
                datasets: [
                    {
                        label: 'Temperature (°C)',
                        data: generateRandomData(24, 22, 25),
                        borderColor: '#e74c3c',
                        backgroundColor: '#e74c3c20',
                        borderWidth: 3,
                        tension: 0.3,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Humidity (%)',
                        data: generateRandomData(24, 60, 70),
                        borderColor: '#3498db',
                        backgroundColor: '#3498db20',
                        borderWidth: 3,
                        tension: 0.3,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'Pressure (hPa)',
                        data: generateRandomData(24, 1010, 1015),
                        borderColor: '#2ecc71',
                        backgroundColor: '#2ecc7120',
                        borderWidth: 3,
                        tension: 0.3,
                        yAxisID: 'y2'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: { display: true, color: '#f0f0f0' },
                        ticks: { color: '#666' }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Temperature (°C)',
                            color: '#e74c3c'
                        },
                        grid: { color: '#f0f0f0' },
                        ticks: { color: '#666' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Humidity (%)',
                            color: '#3498db'
                        },
                        grid: { drawOnChartArea: false },
                        ticks: { color: '#666' }
                    },
                    y2: {
                        type: 'linear',
                        display: false,
                        position: 'right'
                    }
                }
            }
        });
    }
    
    // Update main chart with new data
    function updateMainChart(chart, sensors) {
        // Shift old data and add new point
        chart.data.datasets[0].data.shift();
        chart.data.datasets[0].data.push(sensors.temperature);
        
        chart.data.datasets[1].data.shift();
        chart.data.datasets[1].data.push(sensors.humidity);
        
        chart.data.datasets[2].data.shift();
        chart.data.datasets[2].data.push(sensors.pressure);
        
        // Update labels (time)
        const now = new Date();
        const timeLabel = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit'
        });
        chart.data.labels.shift();
        chart.data.labels.push(timeLabel);
        
        chart.update('none');
    }
    
    // Helper functions for data generation
    function generateTimeLabels(count) {
        const labels = [];
        const now = new Date();
        for (let i = count - 1; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 60 * 60 * 1000);
            labels.push(time.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit'
            }));
        }
        return labels;
    }
    
    function generateRandomData(count, min, max) {
        return Array.from({length: count}, () => 
            Math.random() * (max - min) + min
        );
    }
    
    // Event Listeners
    // Time selector buttons
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // In a real app, this would fetch data for the selected time range
            console.log('Time range changed to:', this.textContent);
        });
    });
    
    // Sampling rate slider
    const samplingSlider = document.getElementById('sampling-rate');
    const samplingValue = document.getElementById('sampling-value');
    
    samplingSlider.addEventListener('input', function() {
        const value = this.value;
        samplingValue.textContent = `${value} sec`;
        
        // Clear existing interval and set new one
        if (window.dataUpdateInterval) {
            clearInterval(window.dataUpdateInterval);
        }
        window.dataUpdateInterval = setInterval(updateSensorValues, value * 1000);
        
        console.log('Sampling rate changed to:', value, 'seconds');
    });
    
    // Data source selector
    document.getElementById('data-source').addEventListener('change', function() {
        console.log('Data source changed to:', this.value);
        // In a real app, this would switch data sources
    });
    
    // Anomaly detection toggle
    document.getElementById('anomaly-toggle').addEventListener('change', function() {
        const status = this.checked ? 'enabled' : 'disabled';
        console.log('AI Anomaly Detection', status);
        // In a real app, this would toggle the AI service
    });
    
    // Refresh button
    document.getElementById('refresh-btn').addEventListener('click', function() {
        // Add loading animation
        const icon = this.querySelector('i');
        icon.style.transform = 'rotate(360deg)';
        icon.style.transition = 'transform 0.5s ease';
        
        setTimeout(() => {
            updateSensorValues();
            icon.style.transform = 'rotate(0deg)';
        }, 500);
        
        console.log('Manual refresh triggered');
    });
    
    // Initialize with first data update
    updateSensorValues();
    
    // Set up automatic updates (default: 10 seconds)
    window.dataUpdateInterval = setInterval(updateSensorValues, 10000);
    
    // Initial time display
    updateTime();
});