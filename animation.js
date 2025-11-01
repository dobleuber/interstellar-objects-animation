// Canvas setup
const canvas = document.getElementById('animationCanvas');
const ctx = canvas.getContext('2d');

// Animation state
let isPaused = true;
let currentTime = 0;
let animationSpeed = 1.0;
let animationFrameId = null;

// Sun position (at the focus of the hyperbolas)
// The Sun will be at the common focus point for all hyperbolas
const sunX = canvas.width * 0.25; // Left side to see trajectories approach and depart
const sunY = canvas.height / 2;

// Interstellar objects data
const objects = [
    {
        name: '1I/ʻOumuamua',
        eccentricity: 1.2,
        normalizedVelocity: 1.0,
        actualVelocity: 26, // km/s
        color: '#00ffff',
        startTime: 0
    },
    {
        name: '2I/Borisov',
        eccentricity: 3.6,
        normalizedVelocity: 1.23,
        actualVelocity: 32, // km/s
        color: '#ffff00',
        startTime: 0
    },
    {
        name: '3I/ATLAS',
        eccentricity: 6.2,
        normalizedVelocity: 2.23,
        actualVelocity: 58, // km/s
        color: '#ff00ff',
        startTime: 0
    }
];

// Calculate hyperbolic trajectory parameters
function getHyperbolicParams(eccentricity) {
    // Semi-major axis (scaled for visualization)
    const a = 40 / eccentricity; // Inversely proportional to eccentricity for visual balance
    
    // Semi-minor axis
    const b = a * Math.sqrt(eccentricity * eccentricity - 1);
    
    // Distance from center to focus
    const c = a * eccentricity;
    
    return { a, b, c };
}

// Calculate position on hyperbolic trajectory
function getPositionOnHyperbola(obj, t) {
    const params = getHyperbolicParams(obj.eccentricity);
    const { a, b, c } = params;
    
    // Time parameter adjusted by velocity
    // Higher velocity means faster movement along the trajectory
    const adjustedT = (t + obj.startTime) * obj.normalizedVelocity * 0.02;
    
    // Parametric equations for hyperbola with Sun at right focus
    // Standard form: (x/a)² - (y/b)² = 1
    // Parametric: x = a·cosh(t), y = b·sinh(t) (center at origin)
    // For right focus at origin: shift left by c = a·e
    const hyperbolaT = adjustedT - 3; // Start from approach side
    
    // Position relative to hyperbola center
    const xFromCenter = a * Math.cosh(hyperbolaT);
    const y = b * Math.sinh(hyperbolaT);
    
    // Shift so that right focus (at distance c from center) is at origin (Sun position)
    // Right focus is at (c, 0) from center, so we shift by -c to put focus at origin
    const xFromFocus = xFromCenter - c;
    
    // Transform to canvas coordinates (Sun at focus)
    const canvasX = sunX + xFromFocus;
    const canvasY = sunY + y;
    
    return { x: canvasX, y: canvasY, t: hyperbolaT };
}

// Draw a hyperbolic trajectory path
function drawTrajectoryPath(obj) {
    ctx.strokeStyle = obj.color;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.globalAlpha = 0.4;
    
    ctx.beginPath();
    
    // Draw the path from far approach to far departure
    for (let t = -3; t <= 3; t += 0.05) {
        const params = getHyperbolicParams(obj.eccentricity);
        const { a, b, c } = params;
        
        // Position relative to hyperbola center
        const xFromCenter = a * Math.cosh(t);
        const y = b * Math.sinh(t);
        
        // Shift so that right focus is at Sun position
        const xFromFocus = xFromCenter - c;
        
        const canvasX = sunX + xFromFocus;
        const canvasY = sunY + y;
        
        if (t === -3) {
            ctx.moveTo(canvasX, canvasY);
        } else {
            ctx.lineTo(canvasX, canvasY);
        }
    }
    
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1.0;
}

// Draw the Sun
function drawSun() {
    // Outer glow
    const gradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 6);
    gradient.addColorStop(0, '#ffaa00');
    gradient.addColorStop(0.5, '#ff8800');
    gradient.addColorStop(1, 'rgba(255, 136, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Core
    ctx.fillStyle = '#ffa500';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('☉ Sun', sunX, sunY - 12);
}

// Draw comet tail (always points away from Sun)
function drawTail(obj, currentPos) {
    // Calculate vector from Sun to comet
    const dx = currentPos.x - sunX;
    const dy = currentPos.y - sunY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Normalize the direction (away from Sun)
    const dirX = dx / distance;
    const dirY = dy / distance;
    
    // Tail length depends on distance to Sun (longer when closer)
    const maxTailLength = 120;
    const minTailLength = 60;
    const tailLength = Math.max(minTailLength, maxTailLength / (1 + distance / 200));
    
    // Draw tail as gradient that fades out
    const numSegments = 20;
    const segmentLength = tailLength / numSegments;
    
    for (let i = 0; i < numSegments; i++) {
        const startDist = i * segmentLength;
        const endDist = (i + 1) * segmentLength;
        
        const startX = currentPos.x + dirX * startDist;
        const startY = currentPos.y + dirY * startDist;
        const endX = currentPos.x + dirX * endDist;
        const endY = currentPos.y + dirY * endDist;
        
        // Fade out towards the end
        const alpha = (1 - i / numSegments) * 0.5;
        const width = (1 - i / numSegments) * 4;
        
        ctx.strokeStyle = obj.color;
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha;
        ctx.lineCap = 'round';
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }
    
    ctx.globalAlpha = 1.0;
}

// Draw an object
function drawObject(obj, pos) {
    // Check if object is visible on canvas
    if (pos.x < -50 || pos.x > canvas.width + 50 || 
        pos.y < -50 || pos.y > canvas.height + 50) {
        return false; // Object is off screen
    }
    
    // Draw tail first (behind the object)
    drawTail(obj, pos);
    
    // Glow effect
    const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 15);
    gradient.addColorStop(0, obj.color);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Core
    ctx.fillStyle = obj.color;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Label
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(obj.name, pos.x, pos.y - 20);
    
    return true; // Object is on screen
}

// Main render function
function render() {
    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw trajectory paths for all objects
    objects.forEach(obj => drawTrajectoryPath(obj));
    
    // Draw the Sun
    drawSun();
    
    // Draw all objects at their current positions
    let anyVisible = false;
    objects.forEach(obj => {
        const pos = getPositionOnHyperbola(obj, currentTime);
        const isVisible = drawObject(obj, pos);
        if (isVisible) anyVisible = true;
    });
    
    // Draw time indicator
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Time: ${currentTime.toFixed(1)}`, 10, 25);
    
    // If all objects are off screen and moving forward, reset
    if (!anyVisible && currentTime > 100) {
        reset();
    }
}

// Animation loop
function animate() {
    if (!isPaused) {
        currentTime += 0.5 * animationSpeed;
        render();
    }
    animationFrameId = requestAnimationFrame(animate);
}

// Control functions
function togglePlayPause() {
    isPaused = !isPaused;
    const btn = document.getElementById('playPauseBtn');
    btn.textContent = isPaused ? '▶ Play' : '⏸ Pause';
}

function reset() {
    currentTime = 0;
    isPaused = true;
    document.getElementById('playPauseBtn').textContent = '▶ Play';
    render();
}

function updateSpeed(value) {
    animationSpeed = parseFloat(value);
    document.getElementById('speedValue').textContent = value;
}

// Event listeners
document.getElementById('playPauseBtn').addEventListener('click', togglePlayPause);
document.getElementById('resetBtn').addEventListener('click', reset);
document.getElementById('speedSlider').addEventListener('input', (e) => {
    updateSpeed(e.target.value);
});

// Initialize
render();
animate();
