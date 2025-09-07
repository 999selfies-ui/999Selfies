// Gallery functionality for 999 Selfies
class GalleryViewer {
    constructor() {
        this.selfies = [];
        this.currentIndex = 0;
        this.lightbox = null;
        this.lightboxImage = null;
        this.lightboxTitle = null;
        this.lightboxDescription = null;
        this.closeButton = null;
        
        this.init();
    }
    
    init() {
        this.setupElements();
        this.loadSelfies();
        this.setupEventListeners();
        this.displaySelfies();
        
        // Check if specific selfie is requested
        const urlParams = new URLSearchParams(window.location.search);
        const requestedSelfie = urlParams.get('selfie');
        if (requestedSelfie) {
            setTimeout(() => {
                this.showLightbox(parseInt(requestedSelfie) - 1);
            }, 500);
        }
    }
    
    setupElements() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightbox-image');
        this.lightboxTitle = document.getElementById('lightbox-title');
        this.lightboxDescription = document.getElementById('lightbox-description');
        this.closeButton = document.querySelector('.close');
    }
    
    loadSelfies() {
        // Generate selfie data in descending order (999, 998, 997, etc.)
        for (let i = 999; i >= 1; i--) {
            this.selfies.push({
                id: i,
                filename: `selfie${i.toString().padStart(3, '0')}.png`,
                title: `Selfie #${i}`,
                description: `This is selfie number ${i} from our collection. Each selfie represents a unique moment captured around the world.`,
                location: this.getRandomLocation(),
                date: this.getRandomDate()
            });
        }
    }
    
    getRandomLocation() {
        const locations = [
            'New York, USA', 'London, UK', 'Tokyo, Japan', 'Paris, France',
            'Sydney, Australia', 'Rome, Italy', 'Barcelona, Spain', 'Amsterdam, Netherlands',
            'Berlin, Germany', 'Vienna, Austria', 'Prague, Czech Republic', 'Budapest, Hungary',
            'Istanbul, Turkey', 'Dubai, UAE', 'Mumbai, India', 'Bangkok, Thailand',
            'Singapore', 'Hong Kong', 'Seoul, South Korea', 'Beijing, China',
            'Moscow, Russia', 'Cairo, Egypt', 'Cape Town, South Africa', 'Rio de Janeiro, Brazil',
            'Buenos Aires, Argentina', 'Mexico City, Mexico', 'Toronto, Canada', 'San Francisco, USA',
            'Los Angeles, USA', 'Miami, USA', 'Chicago, USA', 'Seattle, USA'
        ];
        return locations[Math.floor(Math.random() * locations.length)];
    }
    
    getRandomDate() {
        const start = new Date(2020, 0, 1);
        const end = new Date();
        const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
        return randomDate.toLocaleDateString();
    }
    
    setupEventListeners() {
        // Close lightbox events
        this.closeButton.addEventListener('click', () => {
            this.hideLightbox();
        });
        
        this.lightbox.addEventListener('click', (event) => {
            if (event.target === this.lightbox) {
                this.hideLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (event) => {
            if (!this.lightbox.classList.contains('hidden')) {
                switch(event.key) {
                    case 'Escape':
                        this.hideLightbox();
                        break;
                    case 'ArrowLeft':
                        this.previousSelfie();
                        break;
                    case 'ArrowRight':
                        this.nextSelfie();
                        break;
                }
            }
        });
    }
    
    displaySelfies() {
        const galleryGrid = document.getElementById('gallery-grid');
        galleryGrid.innerHTML = '';
        
        this.selfies.forEach((selfie, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${this.createPlaceholderImage(selfie.id)}" 
                     alt="${selfie.title}" 
                     loading="lazy">
            `;
            
            galleryItem.addEventListener('click', () => {
                this.showLightbox(index);
            });
            
            galleryGrid.appendChild(galleryItem);
        });
    }
    
    createPlaceholderImage(id) {
        // Return path to placeholder PNG image
        return `images/selfies/selfie001.png`;
    }
    
    showLightbox(index) {
        this.currentIndex = index;
        const selfie = this.selfies[index];
        
        this.lightboxImage.src = `images/selfies/${selfie.filename}`;
        this.lightboxImage.alt = selfie.title;
        this.lightboxTitle.textContent = selfie.title;
        this.lightboxDescription.innerHTML = `
            <strong>Location:</strong> ${selfie.location}<br>
            <strong>Date:</strong> ${selfie.date}<br><br>
            ${selfie.description}
        `;
        
        this.lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    hideLightbox() {
        this.lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    previousSelfie() {
        this.currentIndex = (this.currentIndex - 1 + this.selfies.length) % this.selfies.length;
        this.showLightbox(this.currentIndex);
    }
    
    nextSelfie() {
        this.currentIndex = (this.currentIndex + 1) % this.selfies.length;
        this.showLightbox(this.currentIndex);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GalleryViewer();
});
