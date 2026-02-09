// main.js - Main application logic

import { 
    challenges, 
    initMap, 
    addChallengeMarkers, 
    updateMarkerIcon, 
    getChallengeById,
    resetChallenges 
} from './map.js';

// State management
let map;
let markers = [];
let currentChallengeId = null;
let score = 0;

// DOM Elements
const flagModal = document.getElementById('flagModal');
const modalTitle = document.getElementById('modalTitle');
const challengeDescription = document.getElementById('challengeDescription');
const challengeDifficulty = document.getElementById('challengeDifficulty');
const flagForm = document.getElementById('flagForm');
const flagInput = document.getElementById('flagInput');
const feedback = document.getElementById('feedback');
const closeModalBtn = document.getElementById('closeModal');
const scoreValue = document.getElementById('scoreValue');
const totalChallenges = document.getElementById('totalChallenges');
const successOverlay = document.getElementById('successOverlay');
const finalScore = document.getElementById('finalScore');
const resetGameBtn = document.getElementById('resetGame');

// Initialize application
function init() {
    // Initialize map
    map = initMap();
    
    // Add challenge markers
    markers = addChallengeMarkers(map);
    
    // Set total challenges
    totalChallenges.textContent = challenges.length;
    
    // Setup event listeners
    setupEventListeners();
    
    // Load saved progress dari localStorage
    loadProgress();
    
    // Update UI
    updateScore();
}

// Setup event listeners
function setupEventListeners() {
    // Close modal
    closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal saat klik di luar
    flagModal.addEventListener('click', (e) => {
        if (e.target === flagModal) {
            closeModal();
        }
    });
    
    // Submit flag form
    flagForm.addEventListener('submit', handleFlagSubmit);
    
    // Reset game button
    resetGameBtn.addEventListener('click', handleResetGame);
    
    // ESC key untuk close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Open challenge modal
window.openChallengeModal = function(challengeId) {
    const challenge = getChallengeById(challengeId);
    
    if (!challenge) return;
    
    // Jangan buka modal jika sudah solved
    if (challenge.solved) {
        showNotification('Challenge ini sudah diselesaikan! ✓', 'success');
        return;
    }
    
    currentChallengeId = challengeId;
    
    // Set modal content
    modalTitle.textContent = challenge.name;
    challengeDescription.textContent = challenge.description;
    challengeDifficulty.textContent = challenge.difficulty.toUpperCase();
    challengeDifficulty.className = `difficulty ${challenge.difficulty}`;
    
    // Reset form
    flagInput.value = '';
    feedback.className = 'feedback hidden';
    
    // Show modal
    flagModal.classList.add('active');
    flagInput.focus();
};

// Close modal
function closeModal() {
    flagModal.classList.remove('active');
    currentChallengeId = null;
}

// Handle flag submission
function handleFlagSubmit(e) {
    e.preventDefault();
    
    const submittedFlag = flagInput.value.trim();
    const challenge = getChallengeById(currentChallengeId);
    
    if (!challenge) return;
    
    // Validasi flag
    if (submittedFlag === challenge.flag) {
        // Flag BENAR!
        challenge.solved = true;
        score++;
        
        // Update UI
        updateScore();
        updateMarkerIcon(markers, currentChallengeId);
        
        // Save progress
        saveProgress();
        
        // Show success feedback
        showFeedback('🎉 Correct! Flag accepted!', 'success');
        
        // Tutup modal setelah 1.5 detik
        setTimeout(() => {
            closeModal();
            
            // Cek apakah semua challenge sudah solved
            if (isAllChallengesSolved()) {
                showSuccessOverlay();
            }
        }, 1500);
        
    } else {
        // Flag SALAH
        showFeedback('❌ Incorrect flag. Try again!', 'error');
        
        // Shake animation
        flagInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            flagInput.style.animation = '';
        }, 500);
    }
}

// Show feedback message
function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

// Update score display
function updateScore() {
    scoreValue.textContent = score;
}

// Check if all challenges are solved
function isAllChallengesSolved() {
    return challenges.every(c => c.solved);
}

// Show success overlay
function showSuccessOverlay() {
    finalScore.textContent = `${score} / ${challenges.length}`;
    successOverlay.classList.add('active');
    
    // Confetti effect (optional)
    createConfetti();
}

// Simple confetti effect
function createConfetti() {
    const colors = ['#2ecc71', '#3498db', '#f39c12', '#e74c3c', '#9b59b6'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '4000';
            
            document.body.appendChild(confetti);
            
            const duration = 3000 + Math.random() * 2000;
            const xMovement = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                { 
                    transform: 'translateY(0px) translateX(0px) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight}px) translateX(${xMovement}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                confetti.remove();
            };
        }, i * 30);
    }
}

// Handle reset game
function handleResetGame() {
    // Reset state
    score = 0;
    currentChallengeId = null;
    
    // Reset challenges
    resetChallenges();
    
    // Clear localStorage
    localStorage.removeItem('ctf_gis_progress');
    
    // Hide success overlay
    successOverlay.classList.remove('active');
    
    // Update UI
    updateScore();
    
    // Reload markers
    markers.forEach(markerObj => {
        map.removeLayer(markerObj.marker);
    });
    markers = addChallengeMarkers(map);
    
    // Show notification
    showNotification('Game has been reset!', 'success');
}

// Show notification (toast-like)
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 5000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Save progress to localStorage
function saveProgress() {
    const progress = {
        score: score,
        solvedChallenges: challenges.filter(c => c.solved).map(c => c.id)
    };
    localStorage.setItem('ctf_gis_progress', JSON.stringify(progress));
}

// Load progress from localStorage
function loadProgress() {
    const savedProgress = localStorage.getItem('ctf_gis_progress');
    
    if (savedProgress) {
        try {
            const progress = JSON.parse(savedProgress);
            
            // Restore solved challenges
            progress.solvedChallenges.forEach(id => {
                const challenge = getChallengeById(id);
                if (challenge) {
                    challenge.solved = true;
                    updateMarkerIcon(markers, id);
                }
            });
            
            // Restore score
            score = progress.score;
            updateScore();
            
            console.log('Progress loaded from localStorage');
        } catch (error) {
            console.error('Error loading progress:', error);
        }
    }
}

// Add CSS animation for shake effect
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for debugging (optional)
window.ctfDebug = {
    challenges,
    getScore: () => score,
    resetGame: handleResetGame
};
