# Interstellar Objects Trajectory Simulation

An interactive real-time 2D animation showing the hyperbolic trajectories of three interstellar objects passing through our solar system: 1I/ʻOumuamua, 2I/Borisov, and 3I/ATLAS.

## About Interstellar Objects

Interstellar objects are celestial bodies that originate from outside our solar system. Unlike planets, asteroids, and comets that orbit the Sun in elliptical paths, these visitors follow **hyperbolic trajectories** - they enter our solar system, swing past the Sun, and escape back into interstellar space.

### The Three Objects

#### 1I/ʻOumuamua
- **Eccentricity**: ~1.2
- **Velocity**: ~26 km/s (v∞)
- **Trajectory**: Most curved path due to lower eccentricity
- **Discovery**: October 2017 (first confirmed interstellar object)
- The Sun's gravity significantly bends its path, creating a pronounced hyperbolic curve

#### 2I/Borisov
- **Eccentricity**: ~3.6
- **Velocity**: ~32 km/s (v∞)
- **Trajectory**: Intermediate curvature - a more open hyperbola
- **Discovery**: August 2019 (first confirmed interstellar comet)
- Higher velocity and eccentricity result in less gravitational deflection

#### 3I/ATLAS
- **Eccentricity**: ~6.2
- **Velocity**: ~58 km/s (v∞)
- **Trajectory**: Nearly straight path
- **Discovery**: Under investigation
- Extremely high velocity means it passes so quickly that the Sun barely deflects its trajectory

### Why Eccentricity Matters

The **eccentricity (e)** of an orbit determines its shape:
- **e = 0**: Perfect circle
- **0 < e < 1**: Ellipse (bound orbit, like planets)
- **e = 1**: Parabola (escape velocity)
- **e > 1**: Hyperbola (unbound, interstellar trajectory)

**Higher eccentricity means:**
- Faster velocity at infinity (v∞)
- Less time spent near the Sun
- Less gravitational deflection
- Straighter apparent path through the solar system

In this simulation, you can clearly see how 1I/ʻOumuamua (e≈1.2) follows a tightly curved path, while 3I/ATLAS (e≈6.2) shoots through almost in a straight line.

## How to Run

### Option 1: Direct File Access
1. **Open the simulation**: Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
2. **No installation required**: This is a pure HTML5/JavaScript application - no server or dependencies needed

### Option 2: Node.js Server (Recommended)
1. **Install Node.js** if you haven't already (https://nodejs.org/)
2. **Start the server**:
   ```bash
   npm start
   ```
3. **Open your browser** and navigate to `http://localhost:3000`
4. **Stop the server** by pressing `Ctrl+C` in the terminal

## Controls

### Time Controls
- **Play/Pause Button** (▶/⏸): Start or stop the animation
- **Reset Button** (↻): Return all objects to their starting positions and pause the animation
- **Speed Slider**: Adjust animation speed from 0.25x to 2.0x
  - 0.25x = Quarter speed (slowest, for detailed observation)
  - 1.0x = Normal speed
  - 2.0x = Double speed (quick overview)

### Visual Elements
- **Cyan** = 1I/ʻOumuamua
- **Yellow** = 2I/Borisov
- **Magenta** = 3I/ATLAS
- **Orange** = The Sun (positioned at the hyperbola focus)
- **Dashed lines** = Trajectory paths
- **Comet tails** = Always point away from the Sun (realistic physics)
  - Tail length increases when objects are closer to the Sun
  - Tails fade gradually for a smooth visual effect

All three objects animate simultaneously, with velocities normalized relative to ʻOumuamua.

## Technical Details

### Physics Model
The simulation uses parametric equations for hyperbolic trajectories:

```
x = a(e·cosh(t) - 1)
y = b·sinh(t)
```

Where:
- **a** = semi-major axis (inversely proportional to eccentricity for visual balance)
- **b** = semi-minor axis = a·√(e² - 1)
- **e** = eccentricity
- **t** = time parameter

The Sun is positioned at the **right focus** of each hyperbola, which is the physically accurate configuration for objects approaching from interstellar space.

### Velocity Normalization
Velocities are normalized relative to 1I/ʻOumuamua:
- 1I/ʻOumuamua: 1.0 (26 km/s)
- 2I/Borisov: 1.23 (32 km/s)
- 3I/ATLAS: 2.23 (58 km/s)

This means 3I/ATLAS moves 2.23 times faster along its trajectory than ʻOumuamua.

### Technology Stack
- **HTML5 Canvas** for rendering
- **Vanilla JavaScript** for physics calculations and animation
- **CSS3** for interface styling
- **requestAnimationFrame** for smooth 60fps animation

## Project Structure

```
interstellar-objects-animation/
├── index.html      # Main HTML file with canvas and UI
├── styles.css      # Styling for the interface
├── animation.js    # Animation logic and physics calculations
├── server.js       # Node.js HTTP server
├── package.json    # Node.js project configuration
└── README.md       # This file
```

## Educational Value

This simulation demonstrates:
1. **Orbital mechanics** - how gravity affects trajectories
2. **Hyperbolic orbits** - unbound trajectories with e > 1
3. **Velocity-trajectory relationship** - faster objects are deflected less
4. **Conic sections** - hyperbolas as a fundamental shape in celestial mechanics
5. **Real astronomical data** - based on actual interstellar object observations
6. **Comet tails physics** - tails always point away from the Sun due to solar radiation pressure

## Browser Compatibility

Works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## License

This is an educational project created for visualization and learning purposes.

---

**Note**: The simulation uses scaled and simplified physics for visualization purposes. Actual trajectories in 3D space are more complex, but the fundamental hyperbolic nature and relative differences are accurately represented.
