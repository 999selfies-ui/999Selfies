// Three.js Globe Implementation for 999 Selfies
class GlobeViewer {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.globe = null;
        this.selfiePoints = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetRotationX = 0;
        this.targetRotationY = 0;
        this.rotationX = 0;
        this.rotationY = 0;
        this.isDragging = false;
        this.animationId = null;
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.createGlobe();
        this.createSelfiePoints();
        this.setupEventListeners();
        this.animate();
        
        // Hide intro overlay after 3 seconds or on button click
        const startButton = document.getElementById('start-exploration');
        const introOverlay = document.getElementById('intro-overlay');
        
        startButton.addEventListener('click', () => {
            introOverlay.style.opacity = '0';
            setTimeout(() => {
                introOverlay.style.display = 'none';
            }, 500);
        });
        
        setTimeout(() => {
            if (introOverlay.style.display !== 'none') {
                introOverlay.style.opacity = '0';
                setTimeout(() => {
                    introOverlay.style.display = 'none';
                }, 500);
            }
        }, 5000);
    }
    
    setupScene() {
        const canvas = document.getElementById('globe-canvas');
        
        // Scene
        this.scene = new THREE.Scene();
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 3;
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x000000, 0);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 3, 5);
        this.scene.add(directionalLight);
    }
    
    createGlobe() {
        // Create globe geometry
        const geometry = new THREE.SphereGeometry(1, 64, 64);
        
        // Create earth-like texture
        const textureLoader = new THREE.TextureLoader();
        const earthTexture = this.createEarthTexture();
        
        const material = new THREE.MeshPhongMaterial({
            map: earthTexture,
            transparent: true,
            opacity: 0.9
        });
        
        this.globe = new THREE.Mesh(geometry, material);
        this.scene.add(this.globe);
    }
    
    createEarthTexture() {
        // Create a simple earth-like texture programmatically
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, 256);
        gradient.addColorStop(0, '#4a90e2');
        gradient.addColorStop(0.3, '#87ceeb');
        gradient.addColorStop(0.7, '#228b22');
        gradient.addColorStop(1, '#006400');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 512, 256);
        
        // Add some continent-like shapes
        ctx.fillStyle = '#8b4513';
        ctx.beginPath();
        ctx.ellipse(100, 80, 60, 40, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(300, 120, 80, 50, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(400, 60, 50, 30, 0, 0, 2 * Math.PI);
        ctx.fill();
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }
    
    createSelfiePoints() {
        // Generate random points on the globe for selfies
        for (let i = 0; i < 999; i++) {
            const phi = Math.acos(2 * Math.random() - 1);
            const theta = 2 * Math.PI * Math.random();
            
            const x = Math.sin(phi) * Math.cos(theta);
            const y = Math.cos(phi);
            const z = Math.sin(phi) * Math.sin(theta);
            
            // Create point geometry
            const pointGeometry = new THREE.SphereGeometry(0.01, 8, 8);
            const pointMaterial = new THREE.MeshBasicMaterial({ 
                color: 0xff6b6b,
                transparent: true,
                opacity: 0.8
            });
            
            const point = new THREE.Mesh(pointGeometry, pointMaterial);
            point.position.set(x * 1.05, y * 1.05, z * 1.05); // Slightly outside globe
            point.userData = { selfieId: i + 1 };
            
            this.selfiePoints.push(point);
            this.scene.add(point);
        }
    }
    
    setupEventListeners() {
        const canvas = document.getElementById('globe-canvas');
        
        // Mouse events for rotation
        canvas.addEventListener('mousedown', (event) => {
            this.isDragging = true;
            this.mouseX = event.clientX;
            this.mouseY = event.clientY;
        });
        
        canvas.addEventListener('mousemove', (event) => {
            if (this.isDragging) {
                const deltaX = event.clientX - this.mouseX;
                const deltaY = event.clientY - this.mouseY;
                
                this.targetRotationY += deltaX * 0.01;
                this.targetRotationX += deltaY * 0.01;
                
                this.mouseX = event.clientX;
                this.mouseY = event.clientY;
            }
        });
        
        canvas.addEventListener('mouseup', () => {
            this.isDragging = false;
        });
        
        canvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
        });
        
        // Touch events for mobile
        canvas.addEventListener('touchstart', (event) => {
            event.preventDefault();
            this.isDragging = true;
            this.mouseX = event.touches[0].clientX;
            this.mouseY = event.touches[0].clientY;
        });
        
        canvas.addEventListener('touchmove', (event) => {
            event.preventDefault();
            if (this.isDragging) {
                const deltaX = event.touches[0].clientX - this.mouseX;
                const deltaY = event.touches[0].clientY - this.mouseY;
                
                this.targetRotationY += deltaX * 0.01;
                this.targetRotationX += deltaY * 0.01;
                
                this.mouseX = event.touches[0].clientX;
                this.mouseY = event.touches[0].clientY;
            }
        });
        
        canvas.addEventListener('touchend', (event) => {
            event.preventDefault();
            this.isDragging = false;
        });
        
        // Click events for selfie points
        canvas.addEventListener('click', (event) => {
            const rect = canvas.getBoundingClientRect();
            const mouse = new THREE.Vector2();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            
            const raycaster = new THREE.Raycaster();
            raycaster.setFromCamera(mouse, this.camera);
            
            const intersects = raycaster.intersectObjects(this.selfiePoints);
            if (intersects.length > 0) {
                const selfieId = intersects[0].object.userData.selfieId;
                this.showSelfie(selfieId);
            }
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    showSelfie(selfieId) {
        // Navigate to gallery with specific selfie
        window.location.href = `gallery.html?selfie=${selfieId}`;
    }
    
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        // Smooth rotation
        this.rotationX += (this.targetRotationX - this.rotationX) * 0.1;
        this.rotationY += (this.targetRotationY - this.rotationY) * 0.1;
        
        // Apply rotation to globe and selfie points
        if (this.globe) {
            this.globe.rotation.x = this.rotationX;
            this.globe.rotation.y = this.rotationY;
        }
        
        this.selfiePoints.forEach(point => {
            point.rotation.x = this.rotationX;
            point.rotation.y = this.rotationY;
        });
        
        // Auto-rotation when not dragging
        if (!this.isDragging) {
            this.targetRotationY += 0.005;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GlobeViewer();
});
