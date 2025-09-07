// 999SELFIES - Upload Functionality
class SelfieUploader {
    constructor() {
        this.uploadForm = document.getElementById('uploadForm');
        this.fileInput = document.getElementById('selfieFile');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.uploadStatus = document.getElementById('uploadStatus');
        this.imagePreview = document.getElementById('imagePreview');
        this.previewImg = document.getElementById('previewImg');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleUpload();
        });
        
        this.fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e);
        });
    }
    
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                this.showError('Please select a valid image file.');
                return;
            }
            
            // Validate file size (max 10MB)
            if (file.size > 10 * 1024 * 1024) {
                this.showError('File size must be less than 10MB.');
                return;
            }
            
            // Update button text
            this.uploadBtn.querySelector('.btn-text').textContent = 'Upload to Globe';
            this.uploadBtn.disabled = false;
        }
    }
    
    async handleUpload() {
        const file = this.fileInput.files[0];
        if (!file) {
            this.showError('Please select a file to upload.');
            return;
        }
        
        // Show loading state
        this.setLoadingState(true);
        this.hideStatus();
        
        try {
            // Create FormData
            const formData = new FormData();
            formData.append('selfie', file);
            
            // Upload to API
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (response.ok) {
                this.showSuccess(result);
                this.addSelfieToGlobe(result.imageUrl);
            } else {
                this.showError(result.error || 'Upload failed. Please try again.');
            }
        } catch (error) {
            console.error('Upload error:', error);
            this.showError('Network error. Please check your connection and try again.');
        } finally {
            this.setLoadingState(false);
        }
    }
    
    setLoadingState(loading) {
        this.uploadBtn.disabled = loading;
        this.uploadBtn.classList.toggle('loading', loading);
    }
    
    showSuccess(result) {
        this.uploadStatus.style.display = 'block';
        this.uploadStatus.className = 'upload-status success';
        this.uploadStatus.querySelector('.status-message').textContent = 
            `Success! Your selfie has been uploaded to the globe.`;
        
        // Show image preview
        this.previewImg.src = result.imageUrl;
        this.imagePreview.style.display = 'block';
        
        // Reset form
        this.uploadForm.reset();
        this.uploadBtn.querySelector('.btn-text').textContent = 'Choose a file first';
        this.uploadBtn.disabled = true;
    }
    
    showError(message) {
        this.uploadStatus.style.display = 'block';
        this.uploadStatus.className = 'upload-status error';
        this.uploadStatus.querySelector('.status-message').textContent = message;
        this.imagePreview.style.display = 'none';
    }
    
    hideStatus() {
        this.uploadStatus.style.display = 'none';
    }
    
    addSelfieToGlobe(imageUrl) {
        // Find an empty hexagon to add the selfie to
        if (window.selfieSphere) {
            // For now, add to a random empty hexagon
            // In a real implementation, you might want to track which hexagons are occupied
            const emptyHexagons = window.selfieSphere.hexagons.filter(hex => !hex.userData.hasImage);
            if (emptyHexagons.length > 0) {
                const randomIndex = Math.floor(Math.random() * emptyHexagons.length);
                const hexagonIndex = window.selfieSphere.hexagons.indexOf(emptyHexagons[randomIndex]);
                window.selfieSphere.addSelfieToHexagon(hexagonIndex, imageUrl);
            }
        }
    }
}

// Initialize the uploader when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SelfieUploader();
});
