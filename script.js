// Health Decisions Academy - Main JavaScript File

// Game State
let stats = {
    goodChoices: 0,
    badChoices: 0
};

// Scenario Data
const scenarios = {
    rabies: {
        bad: {
            title: "💀 Rabies Acquired!",
            message: "Congratulations! You've just contracted one of the deadliest diseases known to humanity!",
            lesson: "Reality Check: Rabies is 99.9% fatal once symptoms appear. Never approach aggressive or sick-looking animals. If bitten by any unknown animal, seek immediate medical attention - post-exposure treatment is nearly 100% effective when given promptly!"
        },
        good: {
            title: "🎉 Smart Choice!",
            message: "You've successfully avoided a potentially fatal disease!",
            lesson: "Excellent decision! Animal control professionals have the proper equipment and training to handle potentially rabid animals safely. You protected yourself and helped ensure the animal gets appropriate care."
        }
    },
    food: {
        bad: {
            title: "🤢 Food Poisoning Champion!",
            message: "You've unlocked the 'Bathroom Marathon' achievement!",
            lesson: "Reality Check: Food left at room temperature for more than 2 hours (1 hour if temperature is above 90°F) can harbor dangerous bacteria like Salmonella and E. coli. When in doubt, throw it out - no meal is worth days of illness!"
        },
        good: {
            title: "✅ Food Safety Expert!",
            message: "Your stomach and your future self thank you!",
            lesson: "Perfect choice! Food safety isn't worth risking. Cook poultry to 165°F, refrigerate leftovers within 2 hours, and trust your instincts when something doesn't seem right."
        }
    },
    sun: {
        bad: {
            title: "🦞 Human Lobster Status Achieved!",
            message: "You're now cosplaying as a lobster! Hope the tan was worth the skin damage!",
            lesson: "Reality Check: Severe sunburns significantly increase skin cancer risk and cause premature aging. Baby oil actually amplifies UV rays! Use broad-spectrum SPF 30+ sunscreen, reapply every 2 hours, and seek shade during peak hours (10am-4pm)."
        },
        good: {
            title: "🛡️ Sun Safety Pro!",
            message: "Your skin will thank you for years to come!",
            lesson: "Excellent choice! Proper sun protection prevents skin cancer, premature aging, and painful burns. A good tan isn't worth skin damage - embrace your natural skin tone and stay protected!"
        }
    },
    hygiene: {
        bad: {
            title: "🦠 Germ Collector Extraordinaire!",
            message: "You're now a walking petri dish of interesting microorganisms!",
            lesson: "Reality Check: Hand washing is one of the most effective ways to prevent illness. Public restrooms harbor countless germs. Wash hands with soap for at least 20 seconds, especially after using the bathroom and before eating."
        },
        good: {
            title: "🧼 Hygiene Hero!",
            message: "You've prevented countless potential infections!",
            lesson: "Perfect choice! Hand washing prevents the spread of respiratory infections, stomach bugs, and many other illnesses. It's a simple action with huge health benefits for you and everyone around you."
        }
    }
};

// Load saved stats from localStorage
function loadStats() {
    const saved = localStorage.getItem('healthAcademyStats');
    if (saved) {
        stats = JSON.parse(saved);
        updateStatsDisplay();
    }
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('healthAcademyStats', JSON.stringify(stats));
}

// Update stats display in UI
function updateStatsDisplay() {
    document.getElementById('goodCount').textContent = stats.goodChoices;
    document.getElementById('badCount').textContent = stats.badChoices;
    
    const total = stats.goodChoices + stats.badChoices;
    const accuracy = total > 0 ? Math.round((stats.goodChoices / total) * 100) : 100;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Update leaderboard
    document.getElementById('your-good').textContent = stats.goodChoices;
    document.getElementById('your-total').textContent = total;
    document.getElementById('your-accuracy').textContent = accuracy + '%';
}

// Handle user choice in scenarios
function makeChoice(scenario, isGood) {
    if (isGood) {
        stats.goodChoices++;
    } else {
        stats.badChoices++;
    }
    
    saveStats();
    updateStatsDisplay();
    showResult(scenario, isGood);
}

// Show result popup with scenario outcome
function showResult(scenario, isGood) {
    const data = scenarios[scenario][isGood ? 'good' : 'bad'];
    
    document.getElementById('resultTitle').textContent = data.title;
    document.getElementById('resultMessage').textContent = data.message;
    document.getElementById('resultLesson').textContent = data.lesson;
    
    document.querySelector('.overlay').classList.add('show');
    document.getElementById('resultPopup').classList.add('show');
}

// Close popup overlay
function closePopup() {
    document.querySelector('.overlay').classList.remove('show');
    document.getElementById('resultPopup').classList.remove('show');
}

// Navigation between pages
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update navigation active state
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked nav item
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadStats();
    updateStatsDisplay();
});