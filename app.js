const cardPrefixes = ["The Cosmic", "The Dreamy", "The Mystic", "The Golden", "The Sweet", "The Joyful", "The Lucky", "The Dancing", "The Secret", "The Magic"];
const cardElements = ["Star", "Moon", "Cloud", "Forest", "Rainbow", "Sakura", "Clover", "Sun", "Ocean", "Crystal"];
const cardCreatures = ["Kitty", "Bunny", "Wizard", "Dragon", "Puppy", "Panda", "Koala", "Fox", "Bear", "Owl"];

const teamChallenges = [
    "Drink a full cup of water right now",
    "Send a positive emoji to a teammate",
    "Stretch your arms and neck for 1 minute",
    "Write down 3 things you are grateful for today",
    "Give a warm compliment to the person next to you",
    "Take 5 deep breaths, close your eyes, and smile",
    "Stand up and walk around for 2 minutes to relax",
    "Share a funny meme or cat photo in the team chat group",
    "Clap your hands 5 times and say I am doing great",
    "Organize 3 items on your desk to make it look neat",
    "Message a teammate You are doing awesome today",
    "Take a 10 second break and look out the window at something green",
    "Make a funny face right now",
    "Think of a song you love and hum it in your head for 15 seconds"
];

const drawBtn = document.getElementById('draw-btn');
const chibiImage = document.getElementById('chibi-image');
const cardName = document.getElementById('card-name');
const motivationQuote = document.getElementById('motivation-quote');
const dailyChallenge = document.getElementById('daily-challenge');
const tarotCard = document.getElementById('tarot-card');
const messageBox = document.getElementById('message-box');

async function fetchMagicAdvice() {
    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        const data = await response.json();
        motivationQuote.textContent = `"${data.slip.advice}"`;
    } catch (error) {
        motivationQuote.textContent = '"Keep going! You are doing much better than you think."';
    }
}

function drawCard() {
    drawBtn.disabled = true;
    drawBtn.textContent = "Summoning Magic...";
    drawBtn.style.background = "#bdc3c7";
    drawBtn.style.cursor = "not-allowed";

    tarotCard.style.transform = 'scale(0.95) rotate(-3deg)';

    setTimeout(async () => {
        const randomNumber = Math.floor(Math.random() * 1000);
        chibiImage.src = `https://robohash.org/${randomNumber}?set=set4`; 
        
        const randomPrefix = cardPrefixes[Math.floor(Math.random() * cardPrefixes.length)];
        const randomElement = cardElements[Math.floor(Math.random() * cardElements.length)];
        const randomCreature = cardCreatures[Math.floor(Math.random() * cardCreatures.length)];
        cardName.textContent = `${randomPrefix} ${randomElement} ${randomCreature}`;

        const randomQuest = teamChallenges[Math.floor(Math.random() * teamChallenges.length)];
        dailyChallenge.textContent = randomQuest;

        await fetchMagicAdvice();

        tarotCard.classList.remove('hidden');
        messageBox.classList.remove('hidden');
        
        tarotCard.classList.add('fade-in');
        messageBox.classList.add('fade-in');

        tarotCard.style.transform = 'scale(1) rotate(0deg)';

        drawBtn.disabled = false;
        drawBtn.textContent = "Draw Again";
        drawBtn.style.background = "#ff6b81";
        drawBtn.style.cursor = "pointer";
    }, 2500); 
}

drawBtn.addEventListener('click', drawCard);