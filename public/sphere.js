// 999SELFIES - 3D Interactive Sphere
class SelfieSphere {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.sphere = null;
        this.hexagons = [];
        
        // Interaction properties
        this.isDragging = false;
        this.previousMousePosition = { x: 0, y: 0 };
        this.rotationX = 0;
        this.rotationY = 0;
        this.velocityX = 0;
        this.velocityY = 0;
        this.friction = 0.95;
        this.zoom = 0;
        this.minZoom = -5;
        this.maxZoom = 5;
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.createSphere();
        this.setupEventListeners();
        this.animate();
    }
    
    setupScene() {
        const canvas = document.getElementById('globeCanvas');
        
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas, 
            antialias: true,
            alpha: true
        });
        
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        this.renderer.setClearColor(0x000000, 0);
        
        this.camera.position.z = 8;
        
        // Add lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
    }
    
    createSphere() {
        this.sphere = new THREE.Group();
        
        const radius = 4;
        const hexSize = 0.3;
        
        // Create 999 hexagonal tiles in honeycomb pattern
        for (let i = 0; i < 999; i++) {
            // Use Fibonacci spiral for even distribution
            const goldenRatio = (1 + Math.sqrt(5)) / 2;
            const theta = 2 * Math.PI * i / goldenRatio;
            const phi = Math.acos(1 - 2 * i / 999);
            
            const x = Math.sin(phi) * Math.cos(theta);
            const y = Math.sin(phi) * Math.sin(theta);
            const z = Math.cos(phi);
            
            // Create hexagonal geometry
            const hexGeometry = new THREE.CylinderGeometry(hexSize, hexSize, 0.01, 6);
            const hexMaterial = new THREE.MeshBasicMaterial({ 
                color: 0xffffff,
                transparent: true,
                opacity: 0.1,
                wireframe: true,
                wireframeLinewidth: 1
            });
            
            const hexagon = new THREE.Mesh(hexGeometry, hexMaterial);
            hexagon.position.set(x * radius, y * radius, z * radius);
            
            // Orient hexagon to face outward from sphere center
            hexagon.lookAt(x * (radius + 1), y * (radius + 1), z * (radius + 1));
            hexagon.rotateX(Math.PI / 2);
            
            // Add user data for interaction
            hexagon.userData = {
                id: i + 1,
                index: i,
                originalScale: 1,
                isHovered: false,
                hasImage: false
            };
            
            this.hexagons.push(hexagon);
            this.sphere.add(hexagon);
        }
        
        this.scene.add(this.sphere);
        console.log('Created 999 hexagonal tiles');
    }
    
    setupEventListeners() {
        const canvas = document.getElementById('globeCanvas');
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredHexagon = null;
        
        // Mouse down - start dragging
        canvas.addEventListener('mousedown', (event) => {
            if (event.button === 0) { // Left mouse button
                this.isDragging = true;
                this.previousMousePosition = { x: event.clientX, y: event.clientY };
                this.velocityX = 0;
                this.velocityY = 0;
                canvas.style.cursor = 'grabbing';
            }
        });
        
        // Mouse up - stop dragging
        canvas.addEventListener('mouseup', (event) => {
            if (event.button === 0) {
                this.isDragging = false;
                canvas.style.cursor = 'grab';
            }
        });
        
        // Mouse move - rotate sphere with momentum and handle hover
        canvas.addEventListener('mousemove', (event) => {
            if (this.isDragging) {
                const deltaMove = {
                    x: event.clientX - this.previousMousePosition.x,
                    y: event.clientY - this.previousMousePosition.y
                };
                
                // Calculate velocity for momentum
                this.velocityY = deltaMove.x * 0.008;
                this.velocityX = deltaMove.y * 0.008;
                
                this.previousMousePosition = { x: event.clientX, y: event.clientY };
            } else {
                // Handle hover effects
                this.updateMousePosition(event);
                this.handleHover();
            }
        });
        
        // Mouse leave - stop dragging
        canvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
            canvas.style.cursor = 'grab';
            this.clearHover();
        });
        
        // Zoom with mouse wheel
        canvas.addEventListener('wheel', (event) => {
            event.preventDefault();
            this.zoom += event.deltaY * 0.002;
            this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom));
            this.camera.position.z = 8 + this.zoom * 3;
        });
        
        // Prevent context menu
        canvas.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        });
        
        // Touch events for mobile
        canvas.addEventListener('touchstart', (event) => {
            event.preventDefault();
            if (event.touches.length === 1) {
                this.isDragging = true;
                this.previousMousePosition = { x: event.touches[0].clientX, y: event.touches[0].clientY };
                this.velocityX = 0;
                this.velocityY = 0;
            }
        });
        
        canvas.addEventListener('touchmove', (event) => {
            event.preventDefault();
            if (this.isDragging && event.touches.length === 1) {
                const deltaMove = {
                    x: event.touches[0].clientX - this.previousMousePosition.x,
                    y: event.touches[0].clientY - this.previousMousePosition.y
                };
                
                this.velocityY = deltaMove.x * 0.008;
                this.velocityX = deltaMove.y * 0.008;
                
                this.previousMousePosition = { x: event.touches[0].clientX, y: event.touches[0].clientY };
            }
        });
        
        canvas.addEventListener('touchend', (event) => {
            event.preventDefault();
            this.isDragging = false;
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            const canvas = document.getElementById('globeCanvas');
            this.camera.aspect = canvas.clientWidth / canvas.clientHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        });
    }
    
    updateMousePosition(event) {
        const canvas = document.getElementById('globeCanvas');
        const rect = canvas.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }
    
    handleHover() {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.hexagons);
        
        if (intersects.length > 0) {
            const hexagon = intersects[0].object;
            if (this.hoveredHexagon !== hexagon) {
                this.clearHover();
                this.hoveredHexagon = hexagon;
                this.onHexagonHover(hexagon);
            }
        } else {
            this.clearHover();
        }
    }
    
    onHexagonHover(hexagon) {
        hexagon.userData.isHovered = true;
        hexagon.scale.setScalar(1.2); // Enlarge on hover
        document.getElementById('globeCanvas').style.cursor = 'pointer';
    }
    
    clearHover() {
        if (this.hoveredHexagon) {
            this.hoveredHexagon.userData.isHovered = false;
            this.hoveredHexagon.scale.setScalar(1); // Reset scale
            this.hoveredHexagon = null;
            document.getElementById('globeCanvas').style.cursor = 'grab';
        }
    }
    
    // Method to add a selfie image to a hexagon
    addSelfieToHexagon(hexagonIndex, imageUrl) {
        if (hexagonIndex >= 0 && hexagonIndex < this.hexagons.length) {
            const hexagon = this.hexagons[hexagonIndex];
            
            // Load the image texture
            const textureLoader = new THREE.TextureLoader();
            textureLoader.load(imageUrl, (texture) => {
                // Create new material with the image
                const imageMaterial = new THREE.MeshBasicMaterial({ 
                    map: texture,
                    transparent: true,
                    opacity: 0.9,
                    side: THREE.DoubleSide
                });
                
                hexagon.material = imageMaterial;
                hexagon.userData.hasImage = true;
                
                console.log(`Added selfie to hexagon ${hexagonIndex + 1}`);
            });
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Google Earth-like momentum and friction
        if (!this.isDragging) {
            // Apply friction to velocity
            this.velocityX *= this.friction;
            this.velocityY *= this.friction;
            
            // Stop very small movements
            if (Math.abs(this.velocityX) < 0.001) this.velocityX = 0;
            if (Math.abs(this.velocityY) < 0.001) this.velocityY = 0;
            
            // Add slow automatic rotation when idle
            if (Math.abs(this.velocityX) < 0.001 && Math.abs(this.velocityY) < 0.001) {
                this.velocityY += 0.002; // Slow automatic rotation
            }
        }
        
        // Apply rotation with momentum
        this.rotationX += this.velocityX;
        this.rotationY += this.velocityY;
        
        // Constrain vertical rotation to prevent flipping
        this.rotationX = Math.max(-Math.PI/2, Math.min(Math.PI/2, this.rotationX));
        
        // Apply rotations to sphere
        this.sphere.rotation.x = this.rotationX;
        this.sphere.rotation.y = this.rotationY;
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize the sphere when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.selfieSphere = new SelfieSphere();
});
