# 🛩️ SkyTracker - Real-time Flight Tracking

A beautiful, real-time flight tracking web application built with **React**, **MapLibre GL JS**, and **Deck.gl**. Track aircraft worldwide with stunning visualizations and detailed flight information.

![SkyTracker Interface](/.gemini/antigravity/brain/172dab33-ae5a-486f-a210-2890ef529b5b/flight_tracker_main_1764416684347.png)

## ✨ Features

### 🗺️ Interactive Map
- **MapLibre GL JS** with free OpenStreetMap tiles
- Smooth pan, zoom, and rotation controls
- Dark theme optimized for flight tracking
- **No API tokens required!**

### ✈️ Real-time Aircraft Tracking
- Live data from **OpenSky Network API**
- **Smooth position interpolation** for fluid movement
- **Color-coded by altitude**:
  - 🟢 Green: Low altitude (0-7,500m)
  - 🟡 Yellow: Medium altitude (7,500-15,000m)
  - 🔴 Red: High altitude (15,000m+)
- Updates every 10 seconds
- Handles thousands of aircraft

### 📊 Flight Details Panel
Click any aircraft to view:
- ✈️ Callsign with glowing effect
- 🌍 Country of origin
- 📍 GPS coordinates
- 📏 Altitude (in feet)
- 🚀 Speed (in knots)
- 🧭 Heading with cardinal direction
- ⬆️ Vertical rate (climb/descent)

### 🎛️ Filters Panel
Click "Filters" button to customize view:
- 📊 **Altitude Range**: Filter by minimum/maximum altitude
- 🚀 **Speed Range**: Filter by aircraft speed
- 🛬 **Ground Aircraft**: Toggle visibility of grounded planes
- 🔄 **Reset Button**: Restore default filters
- 📈 **Live Counter**: See filtered aircraft count in real-time

### 🎨 Premium Design
- **Glassmorphic UI** with backdrop blur
- **Gradient accents** in cyan and blue
- **Smooth animations** and transitions
- **Interactive hover effects**
- **Responsive** - works on mobile and desktop

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React** | UI framework |
| **MapLibre GL JS** | Free, open-source WebGL mapping |
| **Deck.gl** | High-performance aircraft visualization |
| **Zustand** | Lightweight state management |
| **Axios** | HTTP client for API calls |
| **Vite** | Fast build tool |
| **OpenSky Network API** | Free flight data |

## 📖 Usage

1. **View Aircraft**: The map automatically loads aircraft in the visible area
2. **Navigate**: 
   - Click and drag to pan
   - Scroll to zoom
   - Right-click and drag to rotate
3. **Select Aircraft**: Click any colored dot to view flight details
4. **Close Details**: Click the X button or anywhere on the map

## 🎯 Key Features

### 100% Free
- No API tokens required for the map
- Free OpenSky Network API (100 requests/day)
- No registration needed to run locally

### High Performance
- WebGL rendering for smooth 60 FPS
- Intelligent caching reduces API calls
- Bounding box queries minimize data transfer
- Position interpolation for smooth animations

### Smart Optimizations
- **Rate limiting protection** - respects API limits
- **Intelligent caching** - 10-second cache duration
- **Bounding box queries** - only fetches visible aircraft
- **Error handling** - graceful fallback to cached data

## 📁 Project Structure

```
src/
├── components/
│   ├── Map.jsx                    # Main map component
│   ├── AircraftLayer.jsx          # Deck.gl visualization
│   ├── Header.jsx                 # Top navigation
│   ├── FlightDetailsPanel.jsx     # Flight info panel
│   └── LoadingOverlay.jsx         # Loading screen
├── services/
│   └── openskyApi.js              # API integration
├── hooks/
│   └── useAircraftData.js         # Data fetching hook
├── utils/
│   └── helpers.js                 # Utility functions
├── store/
│   └── appStore.js                # State management
└── styles/
    └── index.css                  # Global styles
```

## 🎨 Design System

### Colors
- Primary Background: `#0a0e27`
- Accent Cyan: `#00d9ff`
- Accent Blue: `#4c6fff`
- Accent Purple: `#9333ea`

### Typography
- Font: **Inter** (Google Fonts)
- Modern, clean sans-serif

### Effects
- Glassmorphism with `backdrop-filter: blur(10px)`
- Smooth transitions and animations
- Gradient accents on interactive elements

## 🔧 Configuration

No configuration needed! The application works out of the box with:
- Free MapLibre tiles from CartoDB
- OpenSky Network API (no authentication required)

## 📝 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Credits

- **OpenSky Network** - Free flight data API
- **MapLibre GL JS** - Open-source mapping library
- **CartoDB** - Free map tiles
- **Deck.gl** - WebGL visualization framework

## 🚀 Future Enhancements

- [ ] Filters panel (altitude, speed, airline)
- [ ] Statistics dashboard
- [ ] Search by flight number
- [ ] Aircraft clustering when zoomed out
- [ ] 3D flight path trails
- [ ] Airport markers
- [ ] Historical flight data

---

**Built with ❤️ using 100% free and open-source technologies**
