// Carousel and Timeline Functionality
class CarouselTimeline {
    constructor() {
        // DOM Elements
        this.nextBtn = document.querySelector('.next');
        this.prevBtn = document.querySelector('.prev');
        this.carousel = document.querySelector('.carousel');
        this.list = document.querySelector('.list');
        this.items = document.querySelectorAll('.item');
        this.runningTime = document.querySelector('.carousel .timeRunning');
        this.timelineDotsContainer = document.getElementById('timeline-dots');
        this.timelineIndicator = document.querySelector('.timeline-indicator');
        
        // Timeline variables
        this.totalItems = this.items.length;
        this.currentIndex = 0;
        this.timelineDots = [];
        
        // Timing variables
        this.timeRunning = 3000;
        this.timeAutoNext = 7000;
        this.runTimeOut = null;
        this.runNextAuto = null;
        
        // Initialize
        this.init();
    }
    
    init() {
        this.createTimelineDots();
        this.updateTimeline();
        this.bindEvents();
        this.startAutoPlay();
        this.resetTimeAnimation();
    }
    
    // Create timeline dots based on number of items
    createTimelineDots() {
        this.timelineDotsContainer.innerHTML = '';
        this.timelineDots = [];
        
        for (let i = 0; i < this.totalItems; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot';
            dot.setAttribute('data-index', i);
            
            // Add click functionality to dots
            dot.addEventListener('click', () => {
                this.goToSlide(i);
            });
            
            this.timelineDotsContainer.appendChild(dot);
            this.timelineDots.push(dot);
        }
    }
    
    // Update timeline visual state
    updateTimeline() {
        // Update dots
        this.timelineDots.forEach((dot, index) => {
            dot.classList.remove('filled', 'current');
            
            if (index < this.currentIndex) {
                dot.classList.add('filled');
            } else if (index === this.currentIndex) {
                dot.classList.add('current');
            }
        });
        
        // Update indicator position
        this.updateIndicatorPosition();
    }
    
    // Update timeline indicator position
    updateIndicatorPosition() {
        if (this.timelineDots.length === 0) return;
        
        const containerWidth = this.timelineDotsContainer.offsetWidth;
        const dotPosition = (this.currentIndex / (this.totalItems - 1)) * containerWidth;
        
        this.timelineIndicator.style.left = `${dotPosition}px`;
    }
    
    // Go to specific slide
    goToSlide(targetIndex) {
        if (targetIndex === this.currentIndex) return;
        
        const direction = targetIndex > this.currentIndex ? 'next' : 'prev';
        const steps = Math.abs(targetIndex - this.currentIndex);
        
        // Perform multiple steps if needed
        for (let i = 0; i < steps; i++) {
            setTimeout(() => {
                this.showSlider(direction, i === steps - 1);
            }, i * 300);
        }
    }
    
    // Enhanced showSlider function with timeline integration
    showSlider(type, updateTimeline = true) {
        let sliderItemsDom = this.list.querySelectorAll('.carousel .list .item');
        
        if (type === 'next') {
            this.list.appendChild(sliderItemsDom[0]);
            this.carousel.classList.add('next');
            this.currentIndex = (this.currentIndex + 1) % this.totalItems;
        } else {
            this.list.prepend(sliderItemsDom[sliderItemsDom.length - 1]);
            this.carousel.classList.add('prev');
            this.currentIndex = (this.currentIndex - 1 + this.totalItems) % this.totalItems;
        }
        
        // Clear existing timeout
        clearTimeout(this.runTimeOut);
        
        // Remove animation classes after transition
        this.runTimeOut = setTimeout(() => {
            this.carousel.classList.remove('next');
            this.carousel.classList.remove('prev');
        }, this.timeRunning);
        
        // Update timeline if requested
        if (updateTimeline) {
            this.updateTimeline();
        }
        
        // Reset auto-play
        this.resetAutoPlay();
        this.resetTimeAnimation();
    }
    
    // Reset auto-play timer
    resetAutoPlay() {
        clearTimeout(this.runNextAuto);
        this.runNextAuto = setTimeout(() => {
            this.nextBtn.click();
        }, this.timeAutoNext);
    }
    
    // Start auto-play
    startAutoPlay() {
        this.runNextAuto = setTimeout(() => {
            this.nextBtn.click();
        }, this.timeAutoNext);
    }
    
    // Reset time animation
    resetTimeAnimation() {
        if (!this.runningTime) return;
        
        this.runningTime.style.animation = 'none';
        this.runningTime.offsetHeight; // Trigger reflow
        this.runningTime.style.animation = null;
        this.runningTime.style.animation = 'runningTime 7s linear 1 forwards';
    }
    
    // Bind event listeners
    bindEvents() {
        this.nextBtn.addEventListener('click', () => {
            this.showSlider('next');
        });
        
        this.prevBtn.addEventListener('click', () => {
            this.showSlider('prev');
        });
        
        // Handle window resize for responsive timeline
        window.addEventListener('resize', () => {
            setTimeout(() => {
                this.updateIndicatorPosition();
            }, 100);
        });
        
        // Pause auto-play on hover
        this.carousel.addEventListener('mouseenter', () => {
            clearTimeout(this.runNextAuto);
        });
        
        this.carousel.addEventListener('mouseleave', () => {
            this.resetAutoPlay();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                this.nextBtn.click();
            }
        });
    }
    
    // Public methods for external control
    next() {
        this.nextBtn.click();
    }
    
    prev() {
        this.prevBtn.click();
    }
    
    goTo(index) {
        this.goToSlide(index);
    }
    
    getCurrentIndex() {
        return this.currentIndex;
    }
    
    getTotalItems() {
        return this.totalItems;
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for all elements to be ready
    setTimeout(() => {
        window.carouselTimeline = new CarouselTimeline();
        
        // Add some debugging info
        console.log('Carousel Timeline initialized');
        console.log(`Total items: ${window.carouselTimeline.getTotalItems()}`);
        console.log(`Current index: ${window.carouselTimeline.getCurrentIndex()}`);
    }, 100);
});

// Additional utility functions
function addCarouselItem(imageUrl, title, description) {
    const carousel = window.carouselTimeline;
    if (!carousel) return;
    
    const newItem = document.createElement('div');
    newItem.className = 'item';
    newItem.style.backgroundImage = `url(${imageUrl})`;
    newItem.innerHTML = `
        <div class="content">
            <div class="brand-white font-glook font-size-70 font-regular text-uppercase mar-b-1">${title}</div>
            <div class="des">${description}</div>
            <div class="btn-group">
                <button>See More</button>
            </div>
        </div>
    `;
    
    carousel.list.appendChild(newItem);
    carousel.items = document.querySelectorAll('.item');
    carousel.totalItems = carousel.items.length;
    carousel.createTimelineDots();
    carousel.updateTimeline();
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarouselTimeline;
}

