// Horoscope data for each zodiac sign
const horoscopes = {
    aries: {
        name: "♈ Aries",
        symbol: "Ram",
        horoscopes: [
            "Today brings new opportunities for leadership. Your confidence is at an all-time high. Take the initiative on projects that matter to you.",
            "Adventure awaits! This is a great day to pursue something you've been putting off. Your determination will shine through.",
            "A friend may need your guidance today. Your natural ability to inspire others will be tested. Be the leader they need.",
            "Financial gains are possible today. Trust your instincts when making important decisions. Action brings results."
        ]
    },
    taurus: {
        name: "♉ Taurus",
        symbol: "Bull",
        horoscopes: [
            "Stability and comfort are within reach. This is a perfect day to focus on building a solid foundation for your future.",
            "Your practical nature will help you solve problems today. Trust in your tried-and-true methods.",
            "Abundance flows your way. This is a good time to invest in yourself or your loved ones.",
            "Patience is your superpower today. Slow and steady progress will lead to success."
        ]
    },
    gemini: {
        name: "♊ Gemini",
        symbol: "Twins",
        horoscopes: [
            "Communication is your strength today. Share your ideas and listen to others. Connections deepen.",
            "Your curiosity will lead you to exciting discoveries. Stay open-minded and embrace change.",
            "Travel or new experiences are on the horizon. Flexibility will serve you well.",
            "Multiple opportunities present themselves. Your adaptability is your greatest asset today."
        ]
    },
    cancer: {
        name: "♋ Cancer",
        symbol: "Crab",
        horoscopes: [
            "Home and family matters take priority today. Create a nurturing environment for yourself and loved ones.",
            "Your intuition is exceptionally strong. Trust your gut feelings - they're guiding you correctly.",
            "Emotional connections deepen. This is a wonderful day for heart-to-heart conversations.",
            "Self-care is essential today. Take time to recharge and reflect on what truly matters."
        ]
    },
    leo: {
        name: "♌ Leo",
        symbol: "Lion",
        horoscopes: [
            "You're in the spotlight today! Your charisma is magnetic. Shine and let your talents be seen.",
            "Creative projects flourish under your touch. This is the perfect time to express yourself.",
            "Recognition and appreciation are coming your way. Your hard work is paying off.",
            "Confidence radiates from you today. Use this energy to inspire and uplift those around you."
        ]
    },
    virgo: {
        name: "♍ Virgo",
        symbol: "Maiden",
        horoscopes: [
            "Organization and planning will bring success today. Pay attention to details that others miss.",
            "Your analytical mind is sharp. This is the perfect time to solve complex problems.",
            "Health and wellness improvements are possible. Focus on routines that serve you well.",
            "Service to others brings joy today. Your helpful nature is appreciated more than you know."
        ]
    },
    libra: {
        name: "♎ Libra",
        symbol: "Scales",
        horoscopes: [
            "Balance and harmony are within reach. Seek peace in your relationships and surroundings.",
            "Social connections flourish today. Your ability to bring people together is magical.",
            "Beauty and aesthetics appeal to you. Create or appreciate art in some form today.",
            "Fairness and justice matter to you today. Trust your instinct to do what's right."
        ]
    },
    scorpio: {
        name: "♏ Scorpio",
        symbol: "Scorpion",
        horoscopes: [
            "Transformation is in the air. Embrace change and let go of what no longer serves you.",
            "Your intensity and passion drive you forward. Channel this powerful energy wisely.",
            "Hidden truths may be revealed. Your intuition is your guide through mystery.",
            "Power and control are within your grasp. Use your strength for the greater good."
        ]
    },
    sagittarius: {
        name: "♐ Sagittarius",
        symbol: "Archer",
        horoscopes: [
            "Expansion and growth are calling. Don't be afraid to dream bigger and aim higher.",
            "Adventure and travel bring excitement. Your wanderlust is satisfied today.",
            "Optimism is your greatest asset. Spread positivity and inspire others.",
            "Learning and growth opportunities present themselves. Keep your mind open."
        ]
    },
    capricorn: {
        name: "♑ Capricorn",
        symbol: "Goat",
        horoscopes: [
            "Hard work and dedication pay off today. Your ambition is leading you toward success.",
            "Responsibility comes naturally to you. Others look to you for guidance and stability.",
            "Long-term goals are within sight. Stay focused and keep climbing.",
            "Recognition of your efforts is coming. Your persistence is admirable."
        ]
    },
    aquarius: {
        name: "♒ Aquarius",
        symbol: "Water Bearer",
        horoscopes: [
            "Innovation and originality are your themes today. Think outside the box and embrace your uniqueness.",
            "Friendships deepen and communities thrive. Your vision for the future inspires others.",
            "Technology and progress favor you. Embrace new ideas and methods.",
            "Humanitarian efforts bring fulfillment. Your compassion for humanity shines bright."
        ]
    },
    pisces: {
        name: "♓ Pisces",
        symbol: "Fish",
        horoscopes: [
            "Creativity flows effortlessly today. Your artistic nature is in full bloom.",
            "Intuition and spirituality guide your path. Trust the whispers of your soul.",
            "Compassion and empathy connect you to others deeply. Your sensitivity is a strength.",
            "Dreams and imagination are your playground. Explore the realms of possibility."
        ]
    }
};

const colors = {
    aries: { lucky: 'Red', color: '#FF6B6B' },
    taurus: { lucky: 'Green', color: '#51CF66' },
    gemini: { lucky: 'Yellow', color: '#FFD93D' },
    cancer: { lucky: 'Silver', color: '#C0C0C0' },
    leo: { lucky: 'Gold', color: '#FFD700' },
    virgo: { lucky: 'Navy', color: '#001F3F' },
    libra: { lucky: 'Pink', color: '#FF69B4' },
    scorpio: { lucky: 'Deep Red', color: '#8B0000' },
    sagittarius: { lucky: 'Purple', color: '#9B59B6' },
    capricorn: { lucky: 'Brown', color: '#8B4513' },
    aquarius: { lucky: 'Blue', color: '#0066CC' },
    pisces: { lucky: 'Turquoise', color: '#40E0D0' }
};

const times = ['Morning', 'Afternoon', 'Evening', 'Midnight'];

// Get DOM elements
const zodiacSelect = document.getElementById('zodiacSelect');
const horoscopeResult = document.getElementById('horoscopeResult');
const zodiacTitle = document.getElementById('zodiacTitle');
const horoscopeText = document.getElementById('horoscopeText');
const newHoroscopeBtn = document.getElementById('newHoroscopeBtn');

// Add event listener for select change
zodiacSelect.addEventListener('change', function() {
    if (this.value) {
        displayHoroscope(this.value);
    } else {
        horoscopeResult.classList.add('hidden');
    }
});

// Add event listener for new horoscope button
newHoroscopeBtn.addEventListener('click', function() {
    const currentSign = zodiacSelect.value;
    if (currentSign) {
        displayHoroscope(currentSign);
    }
});

// Function to display horoscope
function displayHoroscope(sign) {
    const horoscopeData = horoscopes[sign];
    const colorData = colors[sign];
    
    // Get random horoscope
    const randomHoroscope = horoscopeData.horoscopes[Math.floor(Math.random() * horoscopeData.horoscopes.length)];
    
    // Get random lucky number
    const luckyNumber = Math.floor(Math.random() * 100) + 1;
    
    // Get random lucky time
    const luckyTime = times[Math.floor(Math.random() * times.length)];
    
    // Generate random stats (0-100)
    const loveScore = Math.floor(Math.random() * 100) + 1;
    const careerScore = Math.floor(Math.random() * 100) + 1;
    const healthScore = Math.floor(Math.random() * 100) + 1;
    const fortuneScore = Math.floor(Math.random() * 100) + 1;
    
    // Update DOM
    zodiacTitle.textContent = horoscopeData.name;
    horoscopeText.textContent = randomHoroscope;
    
    // Update stats
    updateStat('loveMeter', 'loveValue', loveScore);
    updateStat('careerMeter', 'careerValue', careerScore);
    updateStat('healthMeter', 'healthValue', healthScore);
    updateStat('fortuneMeter', 'fortuneValue', fortuneScore);
    
    // Update lucky info
    document.getElementById('luckyColor').textContent = colorData.lucky;
    document.getElementById('luckyNumber').textContent = luckyNumber;
    document.getElementById('luckyTime').textContent = luckyTime;
    
    // Update lucky color circle
    const colorCircle = document.querySelector('.lucky-color-circle');
    if (colorCircle) {
        colorCircle.style.backgroundColor = colorData.color;
    }
    
    // Show result
    horoscopeResult.classList.remove('hidden');
}

// Function to update stat bars
function updateStat(meterId, valueId, score) {
    const meter = document.getElementById(meterId);
    const value = document.getElementById(valueId);
    meter.style.width = score + '%';
    value.textContent = score + '%';
}

console.log('🌟 Horoscope App is ready! Select your zodiac sign to get started.');