// Audio elements
const beepSound = document.getElementById('beep-sound');
const screens = {
    boot: document.getElementById('boot-screen'),
    bsod: document.getElementById('bsod-screen'),
    virus: document.getElementById('virus-screen'),
    wipe: document.getElementById('wipe-screen'),
    crash: document.getElementById('crash-screen')
};

// Utility functions
function playBeep() {
    beepSound.currentTime = 0;
    beepSound.play().catch(() => {});
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    screens[screenName].classList.remove('hidden');
    playBeep();
}

function createMatrixRain() {
    const matrix = document.getElementById('matrix');
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    setInterval(() => {
        let text = '';
        for (let i = 0; i < 100; i++) {
            text += chars[Math.floor(Math.random() * chars.length)] + ' ';
        }
        matrix.textContent = text;
    }, 100);
}

// Boot sequence
function startBootSequence() {
    setTimeout(() => {
        showScreen('bsod');
        animateBSOD();
    }, 3000);
}

// BSOD animation
function animateBSOD() {
    const percentage = document.querySelector('.percentage');
    let count = 0;
    
    const interval = setInterval(() => {
        count += Math.random() * 15;
        if (count >= 100) {
            count = 100;
            clearInterval(interval);
            setTimeout(() => {
                showScreen('virus');
                startVirusSequence();
            }, 2000);
        }
        percentage.textContent = `${Math.floor(count)}% complete`;
    }, 200);
}

// Virus sequence
function startVirusSequence() {
    const countdown = document.getElementById('countdown');
    const threatItems = document.getElementById('threat-items');
    let count = 30;
    
    // Add more threats dynamically
    const threats = [
        'Trojan.Win32.Generic!BT',
        'Ransomware.CryptoLocker.A',
        'Backdoor.PoisonIvy',
        'Worm.VBS.Autorun',
        'Spyware.PasswordStealer',
        'Rootkit.TDSS'
    ];
    
    threats.forEach((threat, index) => {
        setTimeout(() => {
            const li = document.createElement('li');
            li.textContent = threat;
            li.style.animationDelay = `${index * 0.5}s`;
            threatItems.appendChild(li);
            playBeep();
        }, index * 1000);
    });
    
    // Countdown timer
    const countdownInterval = setInterval(() => {
        count--;
        countdown.textContent = count;
        
        if (count <= 10) {
            countdown.style.color = '#ff0000';
            countdown.style.animation = 'blink 0.2s infinite';
        }
        
        if (count <= 0) {
            clearInterval(countdownInterval);
            showScreen('wipe');
            startDataWipe();
        }
    }, 1000);
}

// Data wipe sequence
function startDataWipe() {
    const fileNames = document.getElementById('file-names');
    const wipePercentage = document.getElementById('wipe-percentage');
    const wipeFill = document.querySelector('.wipe-fill');
    
    const files = [
        'C:\\Windows\\System32\\kernel32.dll',
        'C:\\Users\\Documents\\important.docx',
        'C:\\Program Files\\Antivirus\\definitions.dat',
        'C:\\Users\\Pictures\\family.jpg',
        'C:\\Windows\\explorer.exe',
        'C:\\Users\\Desktop\\work_project.xlsx',
        'C:\\Program Files\\Browser\\bookmarks.html',
        'C:\\Users\\Music\\favorite_song.mp3'
    ];
    
    let fileIndex = 0;
    let wipeCount = 0;
    
    // Display file names
    const fileInterval = setInterval(() => {
        if (fileIndex < files.length) {
            const p = document.createElement('p');
            p.textContent = `Deleting: ${files[fileIndex]}...`;
            p.style.color = '#ff6666';
            fileNames.appendChild(p);
            fileIndex++;
            playBeep();
        } else {
            clearInterval(fileInterval);
        }
    }, 500);
    
    // Wipe progress
    const wipeInterval = setInterval(() => {
        wipeCount += Math.random() * 8;
        if (wipeCount >= 100) {
            wipeCount = 100;
            clearInterval(wipeInterval);
            setTimeout(() => {
                showScreen('crash');
                startCrashSequence();
            }, 2000);
        }
        wipePercentage.textContent = `${Math.floor(wipeCount)}%`;
        wipeFill.style.width = `${wipeCount}%`;
    }, 200);
}

// Crash sequence
function startCrashSequence() {
    createMatrixRain();
    
    const rebootTimer = document.getElementById('reboot-timer');
    let rebootCount = 10;
    
    const rebootInterval = setInterval(() => {
        rebootCount--;
        rebootTimer.textContent = rebootCount;
        
        if (rebootCount <= 0) {
            clearInterval(rebootInterval);
            // Reset to boot screen for infinite loop
            setTimeout(() => {
                showScreen('boot');
                setTimeout(startBootSequence, 2000);
            }, 1000);
        }
    }, 1000);
}

// Keyboard shortcuts for demo
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        e.preventDefault();
        showScreen('boot');
        setTimeout(startBootSequence, 1000);
    }
});

// Fullscreen mode
function requestFullscreen() {
    document.documentElement.requestFullscreen().catch(() => {});
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add click to start
    document.body.addEventListener('click', () => {
        requestFullscreen();
        startBootSequence();
    }, { once: true });
    
    // Add some initial glitch effects
    setInterval(() => {
        document.body.style.filter = `hue-rotate(${Math.random() * 20}deg)`;
    }, 1000);
});

// Add fake cursor movement
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.98) {
        const fakeCursor = document.createElement('div');
        fakeCursor.style.position = 'fixed';
        fakeCursor.style.left = e.clientX + Math.random() * 50 - 25 + 'px';
        fakeCursor.style.top = e.clientY + Math.random() * 50 - 25 + 'px';
        fakeCursor.style.width = '20px';
        fakeCursor.style.height = '20px';
        fakeCursor.style.background = 'red';
        fakeCursor.style.borderRadius = '50%';
        fakeCursor.style.pointerEvents = 'none';
        fakeCursor.style.zIndex = '9999';
        fakeCursor.style.animation = 'blink 0.2s 3';
        
        document.body.appendChild(fakeCursor);
        setTimeout(() => fakeCursor.remove(), 600);
    }
});

// Add fake system notifications
setTimeout(() => {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4444;
        color: white;
        padding: 15px;
        border-radius: 5px;
        z-index: 10000;
        font-family: Arial, sans-serif;
        animation: slideIn 0.5s ease-out;
    `;
    notification.textContent = 'SYSTEM ALERT: Unauthorized access detected!';
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}, 5000);
