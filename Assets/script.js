// Customer Reviews Navigation
console.log('Script.js loaded successfully!');

// Helper function to format time in MM:SS format
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Function to add video controls to cards that don't have them
function addVideoControlsToCard(card, index) {
    const videoThumbnail = card.querySelector('.video_thumbnail');
    const existingControls = card.querySelector('.video_controls');
    
    if (!existingControls && videoThumbnail) {
        const controlsHTML = `
            <div class="video_controls" style="display: none;">
                <div class="video_controls_overlay">
                    <!-- Main Play/Pause Button -->
                    <button class="video_control_play_pause">
                        <svg class="play_icon" width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M8 5v14l11-7z" fill="white"/>
                        </svg>
                        <svg class="pause_icon" width="14" height="14" viewBox="0 0 24 24" fill="none" style="display: none;">
                            <rect x="6" y="4" width="4" height="16" fill="white"/>
                            <rect x="14" y="4" width="4" height="16" fill="white"/>
                        </svg>
                    </button>
                    
                    <!-- Volume Control -->
                    <button class="video_volume_btn">
                        <svg class="volume_on" width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5" fill="white"/>
                            <path d="M19.07,4.93C17.22,3.08 14.61,2 12,2V4C14.05,4 15.92,4.81 17.36,6.25C18.8,7.69 19.61,9.56 19.61,11.61C19.61,13.66 18.8,15.53 17.36,16.97C15.92,18.41 14.05,19.22 12,19.22V21.22C14.61,21.22 17.22,20.14 19.07,18.29C20.92,16.44 22,13.83 22,11.22S20.92,6 19.07,4.93Z" fill="white"/>
                        </svg>
                        <svg class="volume_off" width="14" height="14" viewBox="0 0 24 24" fill="none" style="display: none;">
                            <polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5" fill="white"/>
                            <line x1="23" y1="9" x2="17" y2="15" stroke="white" stroke-width="2"/>
                            <line x1="17" y1="9" x2="23" y2="15" stroke="white" stroke-width="2"/>
                        </svg>
                    </button>
                    
                    <!-- Timeline -->
                    <div class="video_timeline_container">
                        <div class="video_timeline">
                            <div class="video_progress"></div>
                            <div class="video_progress_thumb"></div>
                        </div>
                    </div>
                    
                    <!-- Time Display -->
                    <div class="video_time_display">0:00 / 0:00</div>
                    
                    <!-- Fullscreen Button -->
                    <button class="video_fullscreen_btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" fill="white"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        videoThumbnail.insertAdjacentHTML('beforeend', controlsHTML);
        console.log(`Added video controls to card ${index + 1}`);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing review slider...');
    
    const reviewsGrid = document.querySelector('.reviews_grid');
    const prevBtn = document.querySelector('.review_nav.prev');
    const nextBtn = document.querySelector('.review_nav.next');
    const reviewCards = document.querySelectorAll('.review_card');
    
    console.log('Found elements:', {
        reviewsGrid: !!reviewsGrid,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn,
        cardsCount: reviewCards.length
    });
    
    if (reviewsGrid) console.log('Reviews grid found:', reviewsGrid);
    if (prevBtn) console.log('Prev button found:', prevBtn);
    if (nextBtn) console.log('Next button found:', nextBtn);
    
    if (!reviewsGrid || !prevBtn || !nextBtn || reviewCards.length === 0) {
        console.error('Missing required elements for review slider');
        return;
    }
    
    let currentIndex = 0;
    const totalCards = reviewCards.length;
    const visibleCards = 2;
    const maxIndex = totalCards - visibleCards;
    
    console.log('Slider config:', { totalCards, visibleCards, maxIndex });
    
    // Get card width dynamically
    function getCardWidth() {
        const firstCard = reviewCards[0];
        if (!firstCard) return 420;
        
        const cardRect = firstCard.getBoundingClientRect();
        const cardStyle = getComputedStyle(firstCard);
        const gap = 40; // From CSS gap
        
        console.log('Card width calculation:', { 
            cardWidth: cardRect.width, 
            gap: gap, 
            total: cardRect.width + gap 
        });
        
        return cardRect.width + gap;
    }
    
    // Update button states
    function updateButtons() {
        const isAtStart = currentIndex === 0;
        const isAtEnd = currentIndex >= maxIndex;
        
        console.log('Updating buttons:', { currentIndex, isAtStart, isAtEnd });
        
        prevBtn.disabled = isAtStart;
        nextBtn.disabled = isAtEnd;
        
        prevBtn.style.opacity = isAtStart ? '0.4' : '1';
        nextBtn.style.opacity = isAtEnd ? '0.4' : '1';
        
        prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
        nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
    }
    
    // Navigate to specific position
    function navigateToPosition(index) {
        if (index < 0 || index > maxIndex) {
            console.log('Index out of bounds:', index);
            return;
        }
        
        currentIndex = index;
        const cardWidth = getCardWidth();
        const translateX = -currentIndex * cardWidth;
        
        console.log('Navigating to position:', { index, cardWidth, translateX });
        
        reviewsGrid.style.transform = `translateX(${translateX}px)`;
        updateButtons();
    }
    
    // Test function to verify elements are clickable
    function testClickability() {
        console.log('Testing button clickability...');
        console.log('Prev button styles:', getComputedStyle(prevBtn));
        console.log('Next button styles:', getComputedStyle(nextBtn));
    }
    
    // Event listeners with detailed logging
    prevBtn.addEventListener('click', function(e) {
        console.log('=== PREV BUTTON CLICKED ===');
        console.log('Event:', e);
        console.log('Current index:', currentIndex);
        console.log('Can move prev:', currentIndex > 0);
        
        e.preventDefault();
        e.stopPropagation();
        
        if (currentIndex > 0) {
            console.log('Moving to previous slide');
            navigateToPosition(currentIndex - 1);
        } else {
            console.log('Already at first slide');
        }
    });
    
    nextBtn.addEventListener('click', function(e) {
        console.log('=== NEXT BUTTON CLICKED ===');
        console.log('Event:', e);
        console.log('Current index:', currentIndex);
        console.log('Max index:', maxIndex);
        console.log('Can move next:', currentIndex < maxIndex);
        
        e.preventDefault();
        e.stopPropagation();
        
        if (currentIndex < maxIndex) {
            console.log('Moving to next slide');
            navigateToPosition(currentIndex + 1);
        } else {
            console.log('Already at last slide');
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        console.log('Window resized, recalculating...');
        navigateToPosition(currentIndex);
    });
    
    // Initialize
    setTimeout(() => {
        updateButtons();
        testClickability();
        console.log('=== REVIEW SLIDER INITIALIZED SUCCESSFULLY ===');
    }, 100);
});

// Newsletter signup functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.newsletter_signup');
    const emailInput = document.querySelector('.email_input');
    const submitBtn = document.querySelector('.subscribe_btn');
    
    if (form && emailInput && submitBtn) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            if (!email) return;
            
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Simulate signup
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
                submitBtn.textContent = 'Subscribe';
                submitBtn.disabled = false;
            }, 1000);
        });
    }
});

// Smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Video Testimonials Slider
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing video testimonials slider...');
    
    const videoGrid = document.querySelector('.video_cards_grid');
    const videoPrevBtn = document.querySelector('.video_nav.prev');
    const videoNextBtn = document.querySelector('.video_nav.next');
    const videoCards = document.querySelectorAll('.video_card');
    
    console.log('Video elements found:', {
        videoGrid: !!videoGrid,
        videoPrevBtn: !!videoPrevBtn,
        videoNextBtn: !!videoNextBtn,
        videoCardsCount: videoCards.length
    });
    
    if (!videoGrid || !videoPrevBtn || !videoNextBtn || videoCards.length === 0) {
        console.error('Missing required elements for video testimonials slider');
        return;
    }
    
    let videoCurrentIndex = 0;
    const videoTotalCards = videoCards.length; // 7 cards total
    const videoVisibleCards = 4; // Show 4 cards at once on desktop
    const videoMaxIndex = videoTotalCards - videoVisibleCards; // Maximum slides = 3 (7-4)
    
    console.log('Video slider config:', { videoTotalCards, videoVisibleCards, videoMaxIndex });
    
    // Get video card width dynamically
    function getVideoCardWidth() {
        const firstCard = videoCards[0];
        if (!firstCard) return 300;
        
        const cardRect = firstCard.getBoundingClientRect();
        const gap = 20; // From CSS gap
        
        console.log('Video card width calculation:', { 
            cardWidth: cardRect.width, 
            gap: gap, 
            total: cardRect.width + gap 
        });
        
        return cardRect.width + gap;
    }
    
    // Update video navigation button states
    function updateVideoButtons() {
        const isAtStart = videoCurrentIndex === 0;
        const isAtEnd = videoCurrentIndex >= videoMaxIndex;
        
        console.log('Updating video buttons:', { videoCurrentIndex, videoMaxIndex, isAtStart, isAtEnd });
        
        videoPrevBtn.disabled = isAtStart;
        videoNextBtn.disabled = isAtEnd;
        
        videoPrevBtn.style.opacity = isAtStart ? '0.5' : '1';
        videoNextBtn.style.opacity = isAtEnd ? '0.5' : '1';
        
        videoPrevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
        videoNextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
    }
    
    // Navigate video testimonials to specific position
    function navigateVideoToPosition(index) {
        if (index < 0 || index > videoMaxIndex) {
            console.log('Video index out of bounds:', index);
            return;
        }
        
        videoCurrentIndex = index;
        const cardWidth = getVideoCardWidth();
        const translateX = -videoCurrentIndex * cardWidth;
        
        console.log('Navigating video to position:', { index, cardWidth, translateX });
        
        videoGrid.style.transform = `translateX(${translateX}px)`;
        updateVideoButtons();
    }
    
    // Video navigation event listeners
    videoPrevBtn.addEventListener('click', function(e) {
        console.log('=== VIDEO PREV BUTTON CLICKED ===');
        console.log('Current index before:', videoCurrentIndex);
        e.preventDefault();
        e.stopPropagation();
        
        if (videoCurrentIndex > 0) {
            console.log('Moving to previous video slide');
            navigateVideoToPosition(videoCurrentIndex - 1);
        } else {
            console.log('Already at first video slide');
        }
    });
    
    videoNextBtn.addEventListener('click', function(e) {
        console.log('=== VIDEO NEXT BUTTON CLICKED ===');
        console.log('Current index before:', videoCurrentIndex);
        console.log('Max index:', videoMaxIndex);
        e.preventDefault();
        e.stopPropagation();
        
        if (videoCurrentIndex < videoMaxIndex) {
            console.log('Moving to next video slide');
            navigateVideoToPosition(videoCurrentIndex + 1);
        } else {
            console.log('Already at last video slide');
        }
    });
    
    // Handle video play functionality
    const playableVideoCards = document.querySelectorAll('.real_reactions .video_card');
    
    playableVideoCards.forEach((card, index) => {
        // Add video controls to cards that don't have them
        addVideoControlsToCard(card, index);
        
        const playButton = card.querySelector('.play_button');
        const videoElement = card.querySelector('.video_element');
        const videoPoster = card.querySelector('.video_poster');
        const videoUrl = card.getAttribute('data-video');
        
        // Video controls elements
        const videoControls = card.querySelector('.video_controls');
        const controlPlayPause = card.querySelector('.video_control_play_pause');
        const playIcon = card.querySelector('.play_icon');
        const pauseIcon = card.querySelector('.pause_icon');
        const volumeBtn = card.querySelector('.video_volume_btn');
        const volumeOn = card.querySelector('.volume_on');
        const volumeOff = card.querySelector('.volume_off');
        const timeline = card.querySelector('.video_timeline');
        const progress = card.querySelector('.video_progress');
        const progressThumb = card.querySelector('.video_progress_thumb');
        const timeDisplay = card.querySelector('.video_time_display');
        const fullscreenBtn = card.querySelector('.video_fullscreen_btn');
        
        if (playButton && videoElement && videoPoster && videoUrl) {
            // Test video accessibility
            const testVideo = new Audio();
            testVideo.preload = 'metadata';
            testVideo.src = videoUrl;
            testVideo.addEventListener('loadedmetadata', () => {
                console.log(`✅ Video ${index + 1} is accessible, duration: ${testVideo.duration}s`);
            });
            testVideo.addEventListener('error', (e) => {
                console.error(`❌ Video ${index + 1} is not accessible:`, e);
            });
            
            // Set video source from data attribute (override any existing source)
            videoElement.src = videoUrl;
            // Also update the source element if it exists
            const sourceElement = videoElement.querySelector('source');
            if (sourceElement) {
                sourceElement.src = videoUrl;
            }
            console.log(`Video ${index + 1} source set to:`, videoUrl);
            
            playButton.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log(`Video ${index + 1} play button clicked`);
                
                // Remove any existing error states
                card.classList.remove('video-error');
                
                // Pause all other videos first
                playableVideoCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        const otherVideo = otherCard.querySelector('.video_element');
                        const otherPlayButton = otherCard.querySelector('.play_button');
                        if (otherVideo && !otherVideo.paused) {
                            otherVideo.pause();
                            otherVideo.currentTime = 0;
                            otherCard.classList.remove('playing');
                            otherVideo.classList.remove('playing');
                            if (otherPlayButton) {
                                otherPlayButton.style.opacity = '1';
                                otherPlayButton.style.pointerEvents = 'auto';
                            }
                        }
                    }
                });
                
                // Play/pause clicked video
                if (videoElement.paused) {
                    console.log(`Attempting to play video ${index + 1}...`);
                    console.log(`Video ${index + 1} current src:`, videoElement.src);
                    console.log(`Video ${index + 1} ready state:`, videoElement.readyState);
                    console.log(`Video ${index + 1} network state:`, videoElement.networkState);
                    
                    // Force load the video if not loaded
                    if (videoElement.readyState < 2) {
                        console.log(`Loading video ${index + 1} metadata...`);
                        videoElement.load();
                    }
                    
                    // Small delay to allow load to start
                    setTimeout(() => {
                        videoElement.play().then(() => {
                            card.classList.add('playing');
                            videoElement.classList.add('playing');
                            playButton.style.opacity = '0';
                            playButton.style.pointerEvents = 'none';
                            console.log(`✅ Video ${index + 1} started playing successfully`);
                        }).catch(error => {
                            console.error(`❌ Error playing video ${index + 1}:`, error);
                            console.log(`Error details:`, {
                                name: error.name,
                                message: error.message,
                                code: error.code
                            });
                            
                            // Handle different types of errors with more user-friendly messages
                            if (error.name === 'NotAllowedError') {
                                console.log(`🔒 Video ${index + 1}: Autoplay blocked, trying with user interaction...`);
                                // Try again immediately - user just clicked, so this should work
                                videoElement.play().then(() => {
                                    card.classList.add('playing');
                                    videoElement.classList.add('playing');
                                    playButton.style.opacity = '0';
                                    playButton.style.pointerEvents = 'none';
                                    console.log(`✅ Video ${index + 1} started playing after retry`);
                                }).catch(err => {
                                    console.error(`❌ Retry failed for video ${index + 1}:`, err);
                                    alert(`Unable to play video. Please try clicking again or check your browser settings.`);
                                });
                            } else if (error.name === 'NotSupportedError') {
                                console.error(`❌ Video format not supported for video ${index + 1}`);
                                alert(`Video format not supported. Please try a different browser.`);
                            } else if (error.name === 'AbortError') {
                                console.log(`⏹️ Video ${index + 1}: Playback was aborted`);
                            } else {
                                console.log(`🔄 Trying to reload video ${index + 1}...`);
                                videoElement.load();
                                setTimeout(() => {
                                    videoElement.play().then(() => {
                                        card.classList.add('playing');
                                        videoElement.classList.add('playing');
                                        playButton.style.opacity = '0';
                                        playButton.style.pointerEvents = 'none';
                                        pauseButton.style.display = 'flex';
                                        console.log(`✅ Video ${index + 1} started playing after reload`);
                                    }).catch(err => {
                                        console.error(`❌ Reload failed for video ${index + 1}:`, err);
                                        alert(`Unable to load video. The video source may be unavailable or your internet connection may be slow.`);
                                    });
                                }, 1000);
                            }
                        });
                    }, 100);
                } else {
                    videoElement.pause();
                    videoElement.currentTime = 0;
                    card.classList.remove('playing');
                    videoElement.classList.remove('playing');
                    playButton.style.opacity = '1';
                    playButton.style.pointerEvents = 'auto';
                    
                    // Reset timer display in the new controls
                    if (timeDisplay && videoElement.duration) {
                        const duration = formatTime(videoElement.duration);
                        timeDisplay.textContent = `0:00 / ${duration}`;
                    } else if (timeDisplay) {
                        timeDisplay.textContent = '0:00';
                    }
                }
            });
            
            // Handle video error event
            videoElement.addEventListener('error', (e) => {
                console.error(`Video ${index + 1} error:`, e);
                console.log(`Video ${index + 1} source:`, videoElement.src || 'No source set');
                console.log(`Video ${index + 1} network state:`, videoElement.networkState);
                console.log(`Video ${index + 1} ready state:`, videoElement.readyState);
            });
            
            // Handle video load start
            videoElement.addEventListener('loadstart', () => {
                console.log(`Video ${index + 1} started loading`);
            });
            
            // Handle video can play
            videoElement.addEventListener('canplay', () => {
                console.log(`Video ${index + 1} can play`);
            });
            
            // Handle video metadata loaded
            videoElement.addEventListener('loadedmetadata', () => {
                console.log(`Video ${index + 1} metadata loaded, duration:`, videoElement.duration);
                // Update initial timer display with duration in the new controls
                if (timeDisplay && videoElement.duration) {
                    const duration = formatTime(videoElement.duration);
                    timeDisplay.textContent = `0:00 / ${duration}`;
                }
            });
            
            // Handle time update for dynamic timer and controls
            videoElement.addEventListener('timeupdate', () => {
                // Update video controls timeline and display
                if (timeDisplay && !isNaN(videoElement.duration)) {
                    const current = formatTime(videoElement.currentTime);
                    const duration = formatTime(videoElement.duration);
                    timeDisplay.textContent = `${current} / ${duration}`;
                }
                
                if (progress && !isNaN(videoElement.duration)) {
                    const progressPercent = (videoElement.currentTime / videoElement.duration) * 100;
                    progress.style.width = `${progressPercent}%`;
                    if (progressThumb) {
                        progressThumb.style.left = `${progressPercent}%`;
                    }
                }
            });
            
            // Handle video play event
            videoElement.addEventListener('play', () => {
                console.log(`Video ${index + 1} started playing`);
            });
            
            // Handle video pause event
            videoElement.addEventListener('pause', () => {
                console.log(`Video ${index + 1} paused`);
                // Show play button again when paused (but don't reset video)
                if (videoElement.currentTime > 0 && videoElement.currentTime < videoElement.duration) {
                    playButton.style.opacity = '1';
                    playButton.style.pointerEvents = 'auto';
                }
            });
            
            // Reset timer when video ends
            videoElement.addEventListener('ended', () => {
                card.classList.remove('playing');
                videoElement.classList.remove('playing');
                playButton.style.opacity = '1';
                playButton.style.pointerEvents = 'auto';
                videoElement.currentTime = 0;
                
                // Reset timer in the new controls
                if (timeDisplay && videoElement.duration) {
                    const duration = formatTime(videoElement.duration);
                    timeDisplay.textContent = `0:00 / ${duration}`;
                }
                
                console.log(`Video ${index + 1} ended`);
            });
            
            // Video Controls Event Listeners
            if (controlPlayPause) {
                controlPlayPause.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    if (videoElement.paused) {
                        videoElement.play();
                    } else {
                        videoElement.pause();
                    }
                });
            }
            
            // Volume control
            if (volumeBtn) {
                volumeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    videoElement.muted = !videoElement.muted;
                    if (videoElement.muted) {
                        volumeOn.style.display = 'none';
                        volumeOff.style.display = 'block';
                    } else {
                        volumeOn.style.display = 'block';
                        volumeOff.style.display = 'none';
                    }
                });
            }
            
            // Timeline scrubbing
            if (timeline) {
                timeline.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const rect = timeline.getBoundingClientRect();
                    const clickPosition = (e.clientX - rect.left) / rect.width;
                    const newTime = clickPosition * videoElement.duration;
                    
                    if (!isNaN(newTime)) {
                        videoElement.currentTime = newTime;
                    }
                });
            }
            
            // Fullscreen functionality
            if (fullscreenBtn) {
                fullscreenBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    if (videoElement.requestFullscreen) {
                        videoElement.requestFullscreen();
                    } else if (videoElement.webkitRequestFullscreen) {
                        videoElement.webkitRequestFullscreen();
                    } else if (videoElement.msRequestFullscreen) {
                        videoElement.msRequestFullscreen();
                    }
                });
            }
            
            // Update control play/pause icons based on video state
            videoElement.addEventListener('play', () => {
                if (playIcon && pauseIcon) {
                    playIcon.style.display = 'none';
                    pauseIcon.style.display = 'block';
                }
                if (videoControls) {
                    videoControls.style.display = 'block';
                }
            });
            
            videoElement.addEventListener('pause', () => {
                if (playIcon && pauseIcon) {
                    playIcon.style.display = 'block';
                    pauseIcon.style.display = 'none';
                }
            });
        }
    });
    
    // Handle window resize for video testimonials
    window.addEventListener('resize', function() {
        console.log('Window resized, recalculating video slider...');
        // Recalculate on resize but stay at current position
        setTimeout(() => {
            navigateVideoToPosition(videoCurrentIndex);
        }, 100);
    });
    
    // Initialize video testimonials
    setTimeout(() => {
        updateVideoButtons();
        console.log('=== VIDEO TESTIMONIALS SLIDER INITIALIZED SUCCESSFULLY ===');
        console.log('Initial state:', {
            totalCards: videoTotalCards,
            visibleCards: videoVisibleCards,
            maxSlides: videoMaxIndex,
            currentIndex: videoCurrentIndex
        });
    }, 100);
});

// Burger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing burger menu...');
    
    const burgerMenu = document.getElementById('burger_menu');
    const mobileNavMenu = document.getElementById('mobile_nav_menu');
    const mobileNavOverlay = document.getElementById('mobile_nav_overlay');
    const mobileNavClose = document.getElementById('mobile_nav_close');
    const dropdownToggles = document.querySelectorAll('.mobile_dropdown_toggle');
    
    console.log('Burger menu elements found:', {
        burgerMenu: !!burgerMenu,
        mobileNavMenu: !!mobileNavMenu,
        mobileNavOverlay: !!mobileNavOverlay,
        mobileNavClose: !!mobileNavClose,
        dropdownToggles: dropdownToggles.length
    });
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        burgerMenu.classList.toggle('active');
        mobileNavMenu.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (mobileNavMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        burgerMenu.classList.remove('active');
        mobileNavMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Close all dropdowns
        dropdownToggles.forEach(toggle => {
            toggle.classList.remove('active');
            toggle.nextElementSibling.classList.remove('active');
        });
    }
    
    // Event listeners
    if (burgerMenu) {
        burgerMenu.addEventListener('click', toggleMobileMenu);
        console.log('Burger menu event listener added successfully');
    } else {
        console.error('Burger menu element not found!');
    }
    
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileMenu);
        console.log('Mobile nav close listener added successfully');
    } else {
        console.error('Mobile nav close element not found!');
    }
    
    if (mobileNavOverlay) {
        mobileNavOverlay.addEventListener('click', closeMobileMenu);
        console.log('Mobile nav overlay listener added successfully');
    } else {
        console.error('Mobile nav overlay element not found!');
    }
    
    // Handle dropdown toggles
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdown = this.nextElementSibling;
            
            // Close other dropdowns
            dropdownToggles.forEach(otherToggle => {
                if (otherToggle !== this) {
                    otherToggle.classList.remove('active');
                    otherToggle.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            this.classList.toggle('active');
            dropdown.classList.toggle('active');
        });
    });
    
    // Close menu when window is resized above 900px
    window.addEventListener('resize', function() {
        if (window.innerWidth > 900) {
            closeMobileMenu();
        }
    });
    
    console.log('Burger menu functionality initialized');
});

// ===== CART FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    const cartButton = document.querySelector('.nav_icon.cart');
    const cartOverlay = document.getElementById('cart_overlay');
    const cartSidebar = document.getElementById('cart_sidebar');
    const cartClose = document.getElementById('cart_close');
    const continueShopping = document.querySelector('.continue_shopping_btn');
    const howHearSelect = document.getElementById('how_hear');
    const placeOrderBtn = document.querySelector('.place_order_btn');
    
    // Cart state
    let cartItems = [];
    let isCartOpen = false;
    
    // Open cart
    function openCart() {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
        isCartOpen = true;
        console.log('Cart opened');
    }
    
    // Close cart
    function closeCart() {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
        isCartOpen = false;
        console.log('Cart closed');
    }
    
    // Update cart count
    function updateCartCount() {
        const cartCount = document.querySelector('.cart_count');
        if (cartCount) {
            const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }
    
    // Check if place order button should be enabled
    function updatePlaceOrderButton() {
        const hasItems = cartItems.length > 0;
        const hasSelection = howHearSelect.value !== '';
        placeOrderBtn.disabled = !hasItems || !hasSelection;
    }
    
    // Add item to cart
    function addToCart(item) {
        const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }
        
        updateCartCount();
        updateCartDisplay();
        updatePlaceOrderButton();
        console.log('Item added to cart:', item);
    }
    
    // Update cart display
    function updateCartDisplay() {
        const emptyCart = document.getElementById('empty_cart');
        const cartItemsContainer = document.getElementById('cart_items');
        
        if (cartItems.length === 0) {
            emptyCart.style.display = 'flex';
            cartItemsContainer.style.display = 'none';
        } else {
            emptyCart.style.display = 'none';
            cartItemsContainer.style.display = 'block';
            // Here you would populate the cart items
            // For now, we'll just show the empty state
        }
    }
    
    // Event listeners
    if (cartButton) {
        cartButton.addEventListener('click', openCart);
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeCart);
    }
    
    if (howHearSelect) {
        howHearSelect.addEventListener('change', updatePlaceOrderButton);
    }
    
    // Add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add_to_cart_btn')) {
            e.preventDefault();
            
            // Get product information from the product card
            const productCard = e.target.closest('.product_card');
            if (productCard) {
                const productTitle = productCard.querySelector('.product_title')?.textContent || 'Product';
                const productPrice = productCard.querySelector('.product_price')?.textContent || '$0.00';
                const productImage = productCard.querySelector('.product_image img')?.src || '';
                
                const item = {
                    id: productTitle.toLowerCase().replace(/\s+/g, '-'),
                    name: productTitle,
                    price: productPrice,
                    image: productImage
                };
                
                addToCart(item);
                openCart();
            }
        }
    });
    
    // Close cart with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isCartOpen) {
            closeCart();
        }
    });
    
    // Initialize
    updateCartCount();
    updateCartDisplay();
    updatePlaceOrderButton();
    
    console.log('Cart functionality initialized');
});
