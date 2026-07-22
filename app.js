/* ==========================================================================
   AAROHIFLIX JAVASCRIPT LOGIC
   ========================================================================== */

// 1. WEBSITE CONFIGURATION (Easy for the user to edit!)
const CONFIG = {
    sisterName: "Aarohi Gautam",
    nickname: "Kittu",
    birthYear: 2026,
    
    // Set an MP3 URL here to play real music. If left empty "", it uses the built-in cinematic piano synthesizer!
    musicUrl: "", 

    // SEASON 1: Childhood Chronicles
    season1: [
        {
            episode: 1,
            title: "Episode 1: The Arrival of Light",
            snippet: "The day you arrived and instantly demanded to be the boss of the house.",
            story: "Mumma says: 'You were so tiny, yet your cries could wake up the entire neighborhood! The moment you smiled for the first time, all the sleepless nights vanished. You brought a light into our lives that keeps getting brighter. Happy Sweet Seventeen, my little angel.'",
            image: "assets/childhood_1.jpg",
            mood: "Emotional"
        },
        {
            episode: 2,
            title: "Episode 2: Tiny Steps, Big Wonders",
            snippet: "Learning to walk just so you could run away with everyone's shoes.",
            story: "Papa says: 'You started walking and immediately became a little detective. You loved hiding my car keys and the TV remote in the weirdest places, then laughing as if it was all a big game! You've always kept us on our toes with your mischievous energy.'",
            image: "assets/childhood_2.jpg",
            mood: "Mischievous"
        },
        {
            episode: 3,
            title: "Episode 3: Curious Toddler",
            snippet: "Big eyes, endless questions, and a magical talent for making a mess.",
            story: "Brother says: 'As a toddler, your main mission was to destroy my school homework and paint the walls with crayons. You looked so innocent that Mumma and Papa always blamed me instead of you! You were a walking disaster zone, but the absolute cutest one.'",
            image: "assets/school_1.jpg",
            mood: "Adorable"
        },
        {
            episode: 4,
            title: "Episode 4: Double Smiles",
            snippet: "When sharing toys was war, but sharing secrets was our superpower.",
            story: "Brother says: 'Remember when you tried to cut my hair while I was sleeping because you wanted to play \"salon\"? We fought like cats and dogs, but the moment anyone else tried to scold you, I was your shield. You're the best sister I never asked for, but always needed.'",
            image: "assets/childhood_two_girls.jpg",
            mood: "Nostalgic"
        },
        {
            episode: 5,
            title: "Episode 5: Festival Times",
            snippet: "Stealing all the festival sweets and blaming the ghosts.",
            story: "Mumma & Papa say: 'Dressing you up in traditional outfits was like trying to dress a hyperactive kitten! You would eat all the laddoos, leave crumbs everywhere, and look at us with chocolate smeared all over your face saying, \"It wasn't me, it was a ghost!\"'",
            image: "assets/childhood_gathering.jpg",
            mood: "Joyful"
        }
    ],

    // SEASON 2: School Adventures
    season2: [
        {
            episode: 1,
            title: "Episode 1: First Day of School",
            snippet: "Crying on the first day, and then refusing to come back home on the second.",
            story: "Mumma says: 'I remember holding your hand as you cried, not wanting to leave me at the school gate. But by recess, you had made five best friends and didn't even look back! Watching you grow from that teary-eyed girl into a confident student was my proudest moment.'",
            image: "assets/mom_aarohi_2016.png",
            mood: "Proud"
        },
        {
            episode: 2,
            title: "Episode 2: The Creative Heart",
            snippet: "Scribbling on notebooks and sketching dreams with absolute passion.",
            story: "Papa says: 'Whenever we couldn't find you, we knew you'd be sitting in a corner with colors, creating your own little world. Your creativity is a gift, Aarohi. You don't just see the world; you make it more beautiful with your imagination. Keep dreaming big.'",
            image: "assets/teen_glasses.jpg",
            mood: "Artistic"
        },
        {
            episode: 3,
            title: "Episode 3: Academic Trophies",
            snippet: "Winning trophies just to show them off and make your brother jealous.",
            story: "Brother says: 'You won that sports trophy and kept it right in the center of the living room table just so I had to look at it every single day! Honestly, though, seeing you stand on that podium made me want to shout to everyone, \"Hey, that's my sister!\"'",
            image: "assets/school_sports_trophy.jpg",
            mood: "Inspiring"
        }
    ],

    // SEASON 3: The Teenage Dreamer
    season3: [
        {
            episode: 1,
            title: "Episode 1: Dimple Magic",
            snippet: "One smile with that signature dimple, and all your mischief is instantly forgiven.",
            story: "Mumma & Papa say: 'You have this magical dimple smile that makes it impossible for us to stay mad at you for long. You could break a plate, flash that smile, and we'd end up laughing. Never lose that bright, contagious joy, Kittu.'",
            image: "assets/teen_dimple_smile.png",
            mood: "Joyful"
        },
        {
            episode: 2,
            title: "Episode 2: Music & Beats",
            snippet: "Humming tunes, locking yourself in the room, and vibing in your own zone.",
            story: "Brother says: 'Your room is basically a concert hall with one very loud performer. I've lost count of how many times I've knocked to tell you to lower the volume, only for you to force me to join your dance session. You bring the rhythm and energy into our home!'",
            image: "assets/teen_class10_sunglasses.jpg",
            mood: "Cool"
        },
        {
            episode: 3,
            title: "Episode 3: Future Horizons",
            snippet: "Standing tall, planning big, and preparing to conquer the universe.",
            story: "Papa says: 'At 17, you are standing on the edge of so many beautiful possibilities. I see your determination when you study and dream about your future. Trust yourself, Aarohi. Your Papa is always behind you, supporting every flight you take.'",
            image: "assets/teen_lookout.jpg",
            mood: "Determined"
        }
    ],

    // SEASON 4: Family's Favorite Person
    season4: [
        {
            episode: 1,
            title: "Episode 1: Mom & Aarohi",
            snippet: "My partner-in-crime, kitchen gossip buddy, and the warmest hug in the world.",
            story: "Mumma says: 'You are not just my daughter, Aarohi; you are my best friend. From late-night gossiping about the neighborhood to sharing shopping secrets, you make my heart so full. You have a heart of gold, and I pray you always stay this pure. Happy 17th Birthday, my love! ❤️'",
            image: "assets/mom_aarohi_holi.png",
            mood: "Loving"
        },
        {
            episode: 2,
            title: "Episode 2: Family Celebrations",
            snippet: "A father's quiet pride, greatest joy, and the little girl who will always own his heart.",
            story: "Papa says: 'I may not always say it out loud, but seeing you grow into such a sensible, kind, and brilliant girl fills my heart with immense pride. You will always be my little princess, no matter how old you get. I will always protect your dreams. Happy Birthday, beta! 🌟'",
            image: "assets/family_holi_selfie.png",
            mood: "Heartwarming"
        },
        {
            episode: 3,
            title: "Episode 3: Sibling Anchor",
            snippet: "My permanent roommate, annoying shadow, and the best friend I can't live without.",
            story: "Brother says: 'We fight over the TV remote, we steal each other's food, and you annoy me to no end. But the truth is, I don't know what I'd do without you. You're the heartbeat of this family, my little sissy, and my ultimate anchor. Happy Sweet 17, Kittu! Let's keep making trouble together! 🎂'",
            image: "assets/sibling_restaurant_1.png",
            mood: "Eternal"
        }
    ],

    // SEASON 5: Future Wishes (Galaxy Constellation stars)
    season5: [
        { title: "Infinite Success", desc: "May you conquer every professional milestone you set your eyes on. The world is waiting for your brilliant ideas." },
        { title: "Boundless Happiness", desc: "May your laughter always echo, and your heart always remain as light as a feather." },
        { title: "Global Adventures", desc: "May you travel to the most beautiful corners of the Earth, collect memories, and experience wonders." },
        { title: "Vibrant Health", desc: "May you stay fit, energetic, and healthy to chase every dream with full vigor." },
        { title: "True Friendship", desc: "May you be surrounded by people who support, uplift, love, and appreciate your genuine heart." },
        { title: "Unstoppable Growth", desc: "May every experience teach you, shape you, and help you bloom into the best version of yourself." }
    ],

    // SPECIAL BONUS EPISODE: The Untold Story
    bonus: [
        {
            icon: "fa-ghost",
            title: "The Midnight Kitchen Raid",
            text: "Remember when we woke up at 2 AM to eat ice cream, dropped the bowl, and had to clean it up in pitch darkness so Mom wouldn't wake up? Epic survival skills!"
        },
        {
            icon: "fa-shield-halved",
            title: "The Broken Vase Cover-Up",
            text: "When Kittu broke Mom's favorite vase and we spent 1 hour gluing it together. It stayed intact for a week until Mom touched it, and we both blamed the wind!"
        },
        {
            icon: "fa-face-rolling-eyes",
            title: "The Remote Custody Wars",
            text: "The absolute WWE wrestling matches that happened for the television remote. The one who sat on the remote first owned the channel. True house rules."
        }
    ]
};

// 2. AUDIO SYNTHESIZER AND CONTROLS (Tudum and Cinematic Piano)
let audioCtx = null;
let pianoInterval = null;
let isAudioPlaying = false;
let isAudioInitialized = false;
let bgMusicSource = null; // Used if CONFIG.musicUrl is set
let audioTag = null; // HTML Audio Element if CONFIG.musicUrl is set

// Initialize Audio Context on user gesture
function initAudio() {
    if (isAudioInitialized) return;
    
    // Create AudioContext (handling browser prefix)
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
        audioCtx = new AudioContextClass();
        isAudioInitialized = true;
    }
}

// Synthesize Netflix TUDUM Sound Effect
function playTudumSound() {
    initAudio();
    if (!audioCtx) return;
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const now = audioCtx.currentTime;
    
    // Helper to play a pluck note
    function playNote(pitch, time, duration, vol) {
        // Oscillator 1: Sine (Deep bass)
        const osc1 = audioCtx.createOscillator();
        const gain1 = audioCtx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(pitch, time);
        osc1.frequency.exponentialRampToValueAtTime(pitch * 0.8, time + duration);
        
        gain1.gain.setValueAtTime(vol * 0.8, time);
        gain1.gain.exponentialRampToValueAtTime(0.01, time + duration);
        
        // Oscillator 2: Triangle (Warm mid range)
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(pitch * 1.5, time);
        osc2.frequency.exponentialRampToValueAtTime(pitch * 0.7, time + duration);
        
        gain2.gain.setValueAtTime(vol * 0.4, time);
        gain2.gain.exponentialRampToValueAtTime(0.01, time + duration * 0.8);
        
        // Filter to make it warmer and less harsh
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(250, time);
        
        // Connect
        osc1.connect(gain1);
        osc2.connect(gain2);
        gain1.connect(filter);
        gain2.connect(filter);
        filter.connect(audioCtx.destination);
        
        // Start/Stop
        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + duration);
        osc2.stop(time + duration);
    }
    
    // Play Tudum notes (D1 & D2 pluck in quick sequence)
    // Note 1: First heavy thump (Low D2: 73.42 Hz)
    playNote(73.42, now, 0.9, 0.85);
    
    // Note 2: Second overlapping slap/pluck (D3: 146.83 Hz)
    playNote(146.83, now + 0.12, 1.4, 0.755);
    
    // Synthesize a quick high metallic ring
    const highOsc = audioCtx.createOscillator();
    const highGain = audioCtx.createGain();
    highOsc.type = 'sine';
    highOsc.frequency.setValueAtTime(880, now + 0.12);
    highGain.gain.setValueAtTime(0.04, now + 0.12);
    highGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    highOsc.connect(highGain);
    highGain.connect(audioCtx.destination);
    highOsc.start(now + 0.12);
    highOsc.stop(now + 0.6);
}

// Procedural Cinematic Piano Lullaby (plays emotional chords in a loop)
// Chord Progression: G - D - Em - C (Happy, emotional, birthday vibes)
const scale = [196.00, 220.00, 246.94, 293.66, 329.63, 392.00, 440.00, 493.88]; // G3, A3, B3, D4, E4, G4, A4, B4
const chords = [
    [196.00, 293.66, 392.00, 493.88], // G Major (G3, D4, G4, B4)
    [146.83, 220.00, 293.66, 440.00], // D Major (D3, A3, D4, A4)
    [164.81, 246.94, 329.63, 392.00], // E Minor (E3, B3, E4, G4)
    [130.81, 261.63, 329.63, 392.00]  // C Major (C3, C4, E4, G4)
];
let currentChordIdx = 0;
let pianoStep = 0;

function playPianoNote(freq, time, duration, volume = 0.3) {
    if (!audioCtx) return;
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    
    // Add subtle vibrato
    const vibrato = audioCtx.createOscillator();
    const vibratoGain = audioCtx.createGain();
    vibrato.frequency.value = 4.5; // Hz
    vibratoGain.gain.value = 1.5; // cents
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibrato.start(time);
    vibrato.stop(time + duration);
    
    // Piano-like envelope: instant attack, long exponential decay
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(volume, time + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);
    
    // Lowpass filter to make it soft
    const lpFilter = audioCtx.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.frequency.setValueAtTime(800, time);
    lpFilter.frequency.exponentialRampToValueAtTime(300, time + duration);
    
    // Subtle delay effect
    const delay = audioCtx.createDelay();
    delay.delayTime.value = 0.35;
    const delayGain = audioCtx.createGain();
    delayGain.gain.value = 0.25;
    
    osc.connect(gainNode);
    gainNode.connect(lpFilter);
    lpFilter.connect(audioCtx.destination);
    
    // Feedback loop delay
    lpFilter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(audioCtx.destination);
    delayGain.connect(delay); // Feed back into delay
    
    osc.start(time);
    osc.stop(time + duration);
}

function tickPianoSynthesizer() {
    if (!isAudioPlaying || !audioCtx) return;
    
    const now = audioCtx.currentTime;
    const chord = chords[currentChordIdx];
    
    // Sibling-like emotional birthday melody arpeggiation
    if (pianoStep === 0) {
        // Base note (Bass)
        playPianoNote(chord[0] / 2, now, 2.5, 0.45);
    } else if (pianoStep === 2) {
        // Chord notes arpeggio
        playPianoNote(chord[1], now, 1.8, 0.25);
    } else if (pianoStep === 4) {
        playPianoNote(chord[2], now, 1.8, 0.25);
    } else if (pianoStep === 6) {
        playPianoNote(chord[3], now, 1.8, 0.25);
        
        // Add random soft melody note on top scale
        const melodyNote = scale[Math.floor(Math.random() * scale.length)];
        playPianoNote(melodyNote * 2, now, 1.5, 0.18);
    }
    
    pianoStep = (pianoStep + 1) % 8;
    if (pianoStep === 0) {
        currentChordIdx = (currentChordIdx + 1) % chords.length;
    }
}

function startAudioLoop() {
    initAudio();
    if (!audioCtx) return;
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    isAudioPlaying = true;
    document.getElementById('audio-widget').classList.add('playing');
    
    const audioIcon = document.getElementById('audio-icon');
    const audioText = document.querySelector('.audio-text');
    audioIcon.className = "fa-solid fa-volume-high";
    audioText.innerText = "Playing";
    
    // Check if music URL exists
    if (CONFIG.musicUrl !== "") {
        if (!audioTag) {
            audioTag = new Audio(CONFIG.musicUrl);
            audioTag.loop = true;
            audioTag.volume = 0.5;
        }
        audioTag.play().catch(err => {
            console.log("Audio play failed, falling back to synth", err);
            startPianoSynth();
        });
    } else {
        startPianoSynth();
    }
}

function startPianoSynth() {
    if (pianoInterval) clearInterval(pianoInterval);
    // Tick every 350ms for arpeggio beats
    pianoStep = 0;
    pianoInterval = setInterval(tickPianoSynthesizer, 350);
}

function stopAudioLoop() {
    isAudioPlaying = false;
    document.getElementById('audio-widget').classList.remove('playing');
    
    const audioIcon = document.getElementById('audio-icon');
    const audioText = document.querySelector('.audio-text');
    audioIcon.className = "fa-solid fa-volume-xmark";
    audioText.innerText = "Muted";
    
    if (audioTag) {
        audioTag.pause();
    }
    if (pianoInterval) {
        clearInterval(pianoInterval);
        pianoInterval = null;
    }
}

function toggleAudio() {
    if (isAudioPlaying) {
        stopAudioLoop();
    } else {
        startAudioLoop();
    }
}

// ==========================================================================
// 3. SEASONS CARD RENDERING & TAB NAVIGATION
// ==========================================================================
function renderSeasonsAndEpisodes() {
    // Render Season 1 Episodes
    const s1Container = document.getElementById('episodes-s1');
    s1Container.innerHTML = CONFIG.season1.map(ep => `
        <div class="ep-card" onclick="openMemoryModal('season1', ${ep.episode})">
            <div class="ep-card-media">
                <img src="${ep.image}" alt="${ep.title}" onerror="this.src='https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=500&auto=format&fit=crop&q=80'">
                <div class="ep-card-overlay"></div>
                <div class="ep-card-play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="ep-card-details">
                <div class="ep-number">Episode ${ep.episode}</div>
                <div class="ep-title">${ep.title}</div>
                <div class="ep-snippet">${ep.snippet}</div>
            </div>
        </div>
    `).join('');

    // Render Season 2 Episodes
    const s2Container = document.getElementById('episodes-s2');
    s2Container.innerHTML = CONFIG.season2.map(ep => `
        <div class="ep-card" onclick="openMemoryModal('season2', ${ep.episode})">
            <div class="ep-card-media">
                <img src="${ep.image}" alt="${ep.title}" onerror="this.src='https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&auto=format&fit=crop&q=80'">
                <div class="ep-card-overlay"></div>
                <div class="ep-card-play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="ep-card-details">
                <div class="ep-number">Episode ${ep.episode}</div>
                <div class="ep-title">${ep.title}</div>
                <div class="ep-snippet">${ep.snippet}</div>
            </div>
        </div>
    `).join('');

    // Render Season 3 Episodes
    const s3Container = document.getElementById('episodes-s3');
    s3Container.innerHTML = CONFIG.season3.map(ep => `
        <div class="ep-card" onclick="openMemoryModal('season3', ${ep.episode})">
            <div class="ep-card-media">
                <img src="${ep.image}" alt="${ep.title}" onerror="this.src='https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80'">
                <div class="ep-card-overlay"></div>
                <div class="ep-card-play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="ep-card-details">
                <div class="ep-number">Episode ${ep.episode}</div>
                <div class="ep-title">${ep.title}</div>
                <div class="ep-snippet">${ep.snippet}</div>
            </div>
        </div>
    `).join('');

    // Render Season 4 Episodes
    const s4Container = document.getElementById('episodes-s4');
    s4Container.innerHTML = CONFIG.season4.map(ep => `
        <div class="ep-card" onclick="openMemoryModal('season4', ${ep.episode})">
            <div class="ep-card-media">
                <img src="${ep.image}" alt="${ep.title}" onerror="this.src='https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&auto=format&fit=crop&q=80'">
                <div class="ep-card-overlay"></div>
                <div class="ep-card-play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="ep-card-details">
                <div class="ep-number">Episode ${ep.episode}</div>
                <div class="ep-title">${ep.title}</div>
                <div class="ep-snippet">${ep.snippet}</div>
            </div>
        </div>
    `).join('');

    // Render Season 5 Stars (Constellation Wishes)
    const s5Container = document.getElementById('episodes-s5');
    s5Container.innerHTML = CONFIG.season5.map((wish, index) => `
        <div class="star-wish-card" onclick="triggerConstellationClick(${index})">
            <div class="star-wish-header">
                <i class="fa-solid fa-star star-wish-icon"></i>
                <div class="star-wish-title">${wish.title}</div>
            </div>
            <div class="star-wish-desc">${wish.desc}</div>
        </div>
    `).join('');

    // Render Bonus Episodes
    const bonusContainer = document.getElementById('bonus-grid-container');
    bonusContainer.innerHTML = CONFIG.bonus.map(b => `
        <div class="bonus-card">
            <i class="fa-solid ${b.icon} bonus-card-icon"></i>
            <div class="bonus-card-title">${b.title}</div>
            <p class="bonus-card-text">${b.text}</p>
        </div>
    `).join('');
}

// Seasons Tab switching logic
function setupTabSwitching() {
    const tabs = document.querySelectorAll('.season-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.season-panel').forEach(p => p.classList.remove('active'));
            
            // Add active classes
            tab.classList.add('active');
            const targetSeason = tab.getAttribute('data-season');
            document.getElementById(`season-panel-${targetSeason}`).classList.add('active');
            
            // Restart Canvas loop if Season 5 is clicked
            if (targetSeason === '5') {
                initGalaxyCanvas();
            }
        });
    });
}

// Memory detailed modal toggles
function openMemoryModal(seasonKey, episodeNum) {
    const episode = CONFIG[seasonKey].find(ep => ep.episode === episodeNum);
    if (!episode) return;

    const modal = document.getElementById('memory-modal');
    const mImg = document.getElementById('modal-img');
    const mEpTitle = document.getElementById('modal-ep-title');
    const mSeasonTag = document.getElementById('modal-season-tag');
    const mStory = document.getElementById('modal-story');
    const mMood = document.getElementById('modal-mood');

    // Populate data
    mImg.src = episode.image;
    mImg.onerror = function() {
        this.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80";
    };
    mEpTitle.innerText = `Episode ${episode.episode}: ${episode.title}`;
    mSeasonTag.innerText = `Season ${seasonKey.replace('season', '')}`;
    mStory.innerText = episode.story;
    mMood.innerText = episode.mood;

    // Show modal
    modal.classList.add('show');
}

function closeMemoryModal() {
    document.getElementById('memory-modal').classList.remove('show');
}

// Synthesize beautiful ascending arpeggio chime bell
function playChimeArpeggio(index) {
    initAudio();
    if (!audioCtx) return;
    
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    const t = audioCtx.currentTime;
    
    // Choose beautiful note pitches based on index (Major/Minor arpeggio harmonies)
    const scaleFreqs = [
        [261.63, 329.63, 392.00, 523.25], // C Major (C4, E4, G4, C5)
        [293.66, 369.99, 440.00, 587.33], // D Major (D4, F#4, A4, D5)
        [329.63, 392.00, 493.88, 659.25], // E Minor (E4, G4, B4, E5)
        [349.23, 440.00, 523.25, 698.46], // F Major (F4, A4, C5, F5)
        [392.00, 493.88, 587.33, 783.99], // G Major (G4, B4, D5, G5)
        [440.00, 554.37, 659.25, 880.00]  // A Major (A4, C#5, E5, A5)
    ];
    
    const chordNotes = scaleFreqs[index % scaleFreqs.length];
    
    chordNotes.forEach((freq, step) => {
        const noteTime = t + step * 0.08;
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 2, noteTime); // Play an octave higher for clear bell ring
        
        gainNode.gain.setValueAtTime(0, noteTime);
        gainNode.gain.linearRampToValueAtTime(0.07, noteTime + 0.015);
        gainNode.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.65);
        
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, noteTime);
        
        osc.connect(gainNode);
        gainNode.connect(filter);
        filter.connect(audioCtx.destination);
        
        osc.start(noteTime);
        osc.stop(noteTime + 0.7);
    });
}

// Trigger Star interactive alert from panel
function triggerConstellationClick(index) {
    const wish = CONFIG.season5[index];
    
    // 1. Synthesize arpeggiated bell sounds
    playChimeArpeggio(index);
    
    // 2. Spawn particles on canvas at the coordinates of the corresponding star
    if (constellationStars && constellationStars[index]) {
        const s = constellationStars[index];
        for (let i = 0; i < 35; i++) {
            galaxyParticles.push(new GalaxyParticle(s.x, s.y));
        }
    }
    
    // 3. Open the galaxy wish details modal
    const wishModal = document.getElementById('wish-modal');
    if (wishModal) {
        document.getElementById('wish-title-header').innerText = wish.title;
        document.getElementById('wish-description-text').innerText = wish.desc;
        wishModal.classList.remove('hidden');
        // Let reflow happen to animate
        void wishModal.offsetWidth;
        wishModal.classList.add('show');
    }
}

function closeWishModal() {
    const wishModal = document.getElementById('wish-modal');
    if (wishModal) {
        wishModal.classList.remove('show');
    }
}

// ==========================================================================
// 4. FLOATING HEARTS EFFECT (For Season 4/Family Zone)
// ==========================================================================
function setupHeartsEffect() {
    const familyZone = document.querySelector('.heart-zone');
    
    familyZone.addEventListener('mousemove', (e) => {
        // Limit hearts count to prevent lag (1 in 8 mouse moves)
        if (Math.random() > 0.18) return;
        
        const bounds = familyZone.getBoundingClientRect();
        const x = e.clientX - bounds.left;
        const y = e.clientY - bounds.top;
        
        createHeart(familyZone, x, y);
    });
}

function createHeart(container, x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart-element';
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${Math.random() * 16 + 10}px`;
    heart.style.pointerEvents = 'none';
    heart.style.userSelect = 'none';
    heart.style.opacity = '1';
    heart.style.transform = 'translate(-50%, -50%)';
    heart.style.transition = 'all 1.5s ease-out';
    
    container.appendChild(heart);
    
    // Trigger animation via requestAnimationFrame
    requestAnimationFrame(() => {
        heart.style.top = `${y - 120 - Math.random() * 50}px`;
        heart.style.left = `${x + (Math.random() - 0.5) * 60}px`;
        heart.style.opacity = '0';
        heart.style.transform = 'translate(-50%, -50%) scale(1.6) rotate(' + ((Math.random() - 0.5) * 45) + 'deg)';
    });
    
    setTimeout(() => {
        heart.remove();
    }, 1500);
}

// Add stylesheet entry dynamically for the heart elements
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .floating-heart-element {
        z-index: 10;
        filter: drop-shadow(0 0 5px rgba(255, 0, 0, 0.6));
    }
`;
document.head.appendChild(styleSheet);

// ==========================================================================
// 5. GALAXY CANVAS BACKGROUND (Season 5 Constellations)
// ==========================================================================
let galaxyCanvas = null;
let galaxyCtx = null;
let galaxyStars = [];
let constellationStars = [];
let galaxyParticles = [];
let galaxyAnimationId = null;
let galaxyMouse = { x: null, y: null };

class GalaxyParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 5;
        this.vy = (Math.random() - 0.5) * 5;
        this.alpha = 1;
        this.size = Math.random() * 3 + 1;
        this.decay = Math.random() * 0.02 + 0.015;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 169, 59, ${this.alpha})`;
        ctx.shadowBlur = this.size * 2;
        ctx.shadowColor = 'rgba(229, 169, 59, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function initGalaxyCanvas() {
    galaxyCanvas = document.getElementById('galaxy-bg');
    if (!galaxyCanvas) return;

    galaxyCtx = galaxyCanvas.getContext('2d');
    
    const resizeCanvas = () => {
        galaxyCanvas.width = galaxyCanvas.parentElement.offsetWidth;
        galaxyCanvas.height = galaxyCanvas.parentElement.offsetHeight;
        
        // Calculate coordinates of the 6 wishes forming a heart
        const W = galaxyCanvas.width;
        const H = galaxyCanvas.height;
        
        const wishPoints = [
            { label: "Success", x: W * 0.38, y: H * 0.28, wishIndex: 0 },
            { label: "Happiness", x: W * 0.62, y: H * 0.28, wishIndex: 1 },
            { label: "Adventure", x: W * 0.5, y: H * 0.42, wishIndex: 2 },
            { label: "Health", x: W * 0.22, y: H * 0.5, wishIndex: 3 },
            { label: "Friendship", x: W * 0.78, y: H * 0.5, wishIndex: 4 },
            { label: "Growth", x: W * 0.5, y: H * 0.78, wishIndex: 5 }
        ];
        
        constellationStars = wishPoints.map(p => ({
            ...p,
            baseR: 7,
            glow: 1,
            glowDir: 1
        }));
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Generate smaller background stars
    galaxyStars = [];
    const starCount = 55;
    for (let i = 0; i < starCount; i++) {
        galaxyStars.push({
            x: Math.random() * galaxyCanvas.width,
            y: Math.random() * galaxyCanvas.height,
            r: Math.random() * 1.5 + 0.5,
            speedX: (Math.random() - 0.5) * 0.15,
            speedY: (Math.random() - 0.5) * 0.15,
            glow: Math.random() * 0.6 + 0.4,
            glowDirection: Math.random() > 0.5 ? 1 : -1
        });
    }

    galaxyParticles = [];

    // Mouse tracking
    galaxyCanvas.addEventListener('mousemove', (e) => {
        const rect = galaxyCanvas.getBoundingClientRect();
        galaxyMouse.x = e.clientX - rect.left;
        galaxyMouse.y = e.clientY - rect.top;
        
        // Check hover over wish stars to change cursor
        let hovered = false;
        constellationStars.forEach(s => {
            if (Math.hypot(s.x - galaxyMouse.x, s.y - galaxyMouse.y) < 25) {
                hovered = true;
            }
        });
        galaxyCanvas.style.cursor = hovered ? 'pointer' : 'default';
    });

    galaxyCanvas.addEventListener('mouseleave', () => {
        galaxyMouse.x = null;
        galaxyMouse.y = null;
        galaxyCanvas.style.cursor = 'default';
    });

    // Canvas click to trigger wish and particle burst
    galaxyCanvas.onclick = (e) => {
        const rect = galaxyCanvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        constellationStars.forEach(s => {
            const dist = Math.hypot(s.x - clickX, s.y - clickY);
            if (dist < 30) {
                // Trigger wish (which handles sound, particles, and modal)
                triggerConstellationClick(s.wishIndex);
            }
        });
    };

    if (galaxyAnimationId) cancelAnimationFrame(galaxyAnimationId);
    animateGalaxy();
}

function animateGalaxy() {
    if (!galaxyCtx || !galaxyCanvas) return;
    
    galaxyCtx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
    
    // Draw space gradient
    const grad = galaxyCtx.createRadialGradient(
        galaxyCanvas.width/2, galaxyCanvas.height/2, 50,
        galaxyCanvas.width/2, galaxyCanvas.height/2, galaxyCanvas.width
    );
    grad.addColorStop(0, '#090518');
    grad.addColorStop(1, '#020205');
    galaxyCtx.fillStyle = grad;
    galaxyCtx.fillRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);

    // 1. Draw connections of the heart constellation
    galaxyCtx.strokeStyle = 'rgba(229, 169, 59, 0.18)';
    galaxyCtx.lineWidth = 1;
    
    const drawLine = (p1, p2) => {
        if (!p1 || !p2) return;
        galaxyCtx.beginPath();
        galaxyCtx.moveTo(p1.x, p1.y);
        galaxyCtx.lineTo(p2.x, p2.y);
        galaxyCtx.stroke();
    };

    const s = constellationStars;
    if (s.length >= 6) {
        drawLine(s[0], s[2]); // Success -> Adventure
        drawLine(s[2], s[1]); // Adventure -> Happiness
        drawLine(s[0], s[3]); // Success -> Health
        drawLine(s[3], s[5]); // Health -> Growth
        drawLine(s[1], s[4]); // Happiness -> Friendship
        drawLine(s[4], s[5]); // Friendship -> Growth
    }

    // 2. Draw connections between background stars
    galaxyCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    galaxyCtx.lineWidth = 0.5;
    for (let i = 0; i < galaxyStars.length; i++) {
        for (let j = i + 1; j < galaxyStars.length; j++) {
            const dist = Math.hypot(galaxyStars[i].x - galaxyStars[j].x, galaxyStars[i].y - galaxyStars[j].y);
            if (dist < 80) {
                galaxyCtx.beginPath();
                galaxyCtx.moveTo(galaxyStars[i].x, galaxyStars[i].y);
                galaxyCtx.lineTo(galaxyStars[j].x, galaxyStars[j].y);
                galaxyCtx.stroke();
            }
        }
    }

    // Interactive connection from background stars to mouse cursor
    if (galaxyMouse.x !== null) {
        galaxyCtx.strokeStyle = 'rgba(229, 169, 59, 0.12)';
        galaxyStars.forEach(s => {
            const distToMouse = Math.hypot(s.x - galaxyMouse.x, s.y - galaxyMouse.y);
            if (distToMouse < 110) {
                galaxyCtx.beginPath();
                galaxyCtx.moveTo(s.x, s.y);
                galaxyCtx.lineTo(galaxyMouse.x, galaxyMouse.y);
                galaxyCtx.stroke();
            }
        });
    }

    // 3. Draw background stars
    galaxyStars.forEach(s => {
        s.x += s.speedX;
        s.y += s.speedY;

        if (s.x < 0 || s.x > galaxyCanvas.width) s.speedX *= -1;
        if (s.y < 0 || s.y > galaxyCanvas.height) s.speedY *= -1;

        s.glow += 0.008 * s.glowDirection;
        if (s.glow >= 0.95) { s.glow = 0.95; s.glowDirection = -1; }
        if (s.glow <= 0.25) { s.glow = 0.25; s.glowDirection = 1; }

        galaxyCtx.beginPath();
        galaxyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        galaxyCtx.fillStyle = `rgba(255, 255, 255, ${s.glow})`;
        galaxyCtx.fill();
    });

    // 4. Draw interactive particles
    for (let i = galaxyParticles.length - 1; i >= 0; i--) {
        const p = galaxyParticles[i];
        p.update();
        if (p.alpha <= 0) {
            galaxyParticles.splice(i, 1);
        } else {
            p.draw(galaxyCtx);
        }
    }

    // 5. Draw 6 Constellation Wish stars with text labels
    constellationStars.forEach(c => {
        // Glow pulse
        c.glow += 0.01 * c.glowDir;
        if (c.glow >= 1.3) c.glowDir = -1;
        if (c.glow <= 0.6) c.glowDir = 1;

        // Pulse size slightly if hovered
        let isHovered = false;
        if (galaxyMouse.x !== null) {
            isHovered = Math.hypot(c.x - galaxyMouse.x, c.y - galaxyMouse.y) < 25;
        }
        const currentR = c.baseR * (isHovered ? 1.4 : 1.0);

        // Glow aura
        const radGlow = galaxyCtx.createRadialGradient(
            c.x, c.y, currentR * 0.3,
            c.x, c.y, currentR * 3.5
        );
        radGlow.addColorStop(0, `rgba(229, 169, 59, ${c.glow * 0.85})`);
        radGlow.addColorStop(0.3, `rgba(229, 169, 59, ${c.glow * 0.4})`);
        radGlow.addColorStop(1, 'rgba(229, 169, 59, 0)');
        
        galaxyCtx.beginPath();
        galaxyCtx.arc(c.x, c.y, currentR * 3.5, 0, Math.PI * 2);
        galaxyCtx.fillStyle = radGlow;
        galaxyCtx.fill();

        // Core star
        galaxyCtx.beginPath();
        galaxyCtx.arc(c.x, c.y, currentR, 0, Math.PI * 2);
        galaxyCtx.fillStyle = '#ffffff';
        galaxyCtx.fill();

        // Label text underneath the star
        galaxyCtx.font = '700 12px "Montserrat", sans-serif';
        galaxyCtx.fillStyle = isHovered ? '#ffffff' : '#e5a93b';
        galaxyCtx.textAlign = 'center';
        galaxyCtx.fillText(`✨ ${c.label}`, c.x, c.y + currentR + 18);
    });

    galaxyAnimationId = requestAnimationFrame(animateGalaxy);
}

// ==========================================================================
// 6. GRAND FINALE SYSTEM
// ==========================================================================
let finaleCanvas = null;
let finaleCtx = null;
let finaleStars = [];
let targetCoordinates = []; // Name coordinates to snap stars into
let isConstellationFormed = false;
let finaleAnimationId = null;

let finaleQuoteInterval = null;
const FINALE_QUOTES = [
    {
        author: "Mumma",
        text: "“Happy 17th Birthday to my little angel, my partner-in-crime, and my best friend. You bring pure sunshine into my life. ❤️”",
        theme: "theme-mumma"
    },
    {
        author: "Papa",
        text: "“Wishing my brave, creative, and beautiful daughter a future as limitless as the stars. Papa is always standing right behind you. 🌟”",
        theme: "theme-papa"
    },
    {
        author: "Brother",
        text: "“To the most annoying roommate and best sister in the world. I'll always be there to protect you—even from Mom's scoldings! Happy Sweet 17! 🎂”",
        theme: "theme-brother"
    }
];

function startFinaleQuoteRotation() {
    const quoteEl = document.getElementById('emotional-quote');
    const authorEl = document.getElementById('wish-author');
    const wishCard = document.querySelector('.finale-wish-card');
    
    if (!quoteEl || !authorEl || !wishCard) return;
    
    let currentIdx = 0;
    
    // Set initial
    authorEl.innerText = `From ${FINALE_QUOTES[currentIdx].author}`;
    quoteEl.innerHTML = FINALE_QUOTES[currentIdx].text;
    wishCard.className = `finale-wish-card ${FINALE_QUOTES[currentIdx].theme}`;
    
    if (finaleQuoteInterval) clearInterval(finaleQuoteInterval);
    
    finaleQuoteInterval = setInterval(() => {
        // Fade out
        wishCard.classList.add('fade-out-quote');
        
        setTimeout(() => {
            currentIdx = (currentIdx + 1) % FINALE_QUOTES.length;
            authorEl.innerText = `From ${FINALE_QUOTES[currentIdx].author}`;
            quoteEl.innerHTML = FINALE_QUOTES[currentIdx].text;
            wishCard.className = `finale-wish-card ${FINALE_QUOTES[currentIdx].theme}`;
            
            // Fade in
            wishCard.classList.remove('fade-out-quote');
        }, 500); // match animation half duration
        
    }, 4000);
}

function runGrandFinale() {
    // Hide scrolling on body, scroll to top, pause current audio, reveal full-screen overlay
    document.body.style.overflow = 'hidden';
    const overlay = document.getElementById('finale-overlay');
    overlay.classList.remove('hidden');
    
    // Stop normal music loop
    stopAudioLoop();

    // Trigger sound effects - Dramatic synth swell
    playDramaticSwell();

    // Start Countdown (3... 2... 1...)
    const countdown = document.getElementById('countdown-timer');
    countdown.classList.remove('hidden');
    countdown.innerText = "3";
    
    setTimeout(() => {
        countdown.innerText = "2";
        playPianoNote(330, audioCtx.currentTime, 0.4, 0.5); // E4
    }, 1000);
    
    setTimeout(() => {
        countdown.innerText = "1";
        playPianoNote(392, audioCtx.currentTime, 0.4, 0.5); // G4
    }, 2000);

    setTimeout(() => {
        countdown.classList.add('hidden');
        // Start spelling constellation
        startStarConstellationSpell();
    }, 3000);
}

function playDramaticSwell() {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const now = audioCtx.currentTime;
    // Synthesis of a slow warm dramatic brassy cinematic riser
    const osc = audioCtx.createOscillator();
    const bandpass = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(55, now); // A1
    osc.frequency.exponentialRampToValueAtTime(165, now + 3); // Rise to E3
    
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(100, now);
    bandpass.frequency.exponentialRampToValueAtTime(1200, now + 3);
    bandpass.Q.value = 3.0;
    
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 2.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 3.2);
    
    osc.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 3.2);
}

// Generate the points that spell "AAROHI"
function generateNamePoints(w, h) {
    const points = [];
    const scaleX = w / 1200;
    const scaleY = h / 700;
    
    // Manual 2D coordinates mapping letters for AAROHI on a 1000x500 box relative grid
    const letters = [
        // A
        [[150, 400], [180, 310], [210, 220], [240, 130], [270, 220], [300, 310], [330, 400], [200, 310], [240, 310], [280, 310]],
        // A
        [[400, 400], [430, 310], [460, 220], [490, 130], [520, 220], [550, 310], [580, 400], [450, 310], [490, 310], [530, 310]],
        // R
        [[630, 400], [630, 320], [630, 240], [630, 130], [670, 130], [710, 160], [710, 220], [670, 250], [630, 250], [670, 320], [710, 400]],
        // O
        [[780, 260], [780, 200], [820, 130], [880, 130], [920, 200], [920, 260], [920, 330], [880, 400], [820, 400], [780, 330]],
        // H
        [[980, 130], [980, 220], [980, 310], [980, 400], [1050, 260], [1120, 130], [1120, 220], [1120, 310], [1120, 400]],
        // I
        [[1180, 130], [1210, 130], [1240, 130], [1210, 220], [1210, 310], [1180, 400], [1210, 400], [1240, 400]]
    ];

    // Read mapping and adjust coordinates relative to center
    const offsetX = (w - 1100 * scaleX) / 2;
    const offsetY = (h - 300 * scaleY) / 2;

    letters.forEach(letter => {
        letter.forEach(pt => {
            points.push({
                x: pt[0] * scaleX + offsetX - 100 * scaleX, // shift a bit left
                y: pt[1] * scaleY + offsetY - 50 * scaleY
            });
        });
    });

    return points;
}

function startStarConstellationSpell() {
    finaleCanvas = document.getElementById('stars-canvas');
    if (!finaleCanvas) return;
    
    finaleCtx = finaleCanvas.getContext('2d');
    
    const w = window.innerWidth;
    const h = window.innerHeight;
    finaleCanvas.width = w;
    finaleCanvas.height = h;

    targetCoordinates = generateNamePoints(w, h);
    isConstellationFormed = false;

    // Generate stars, starting from random screen positions
    finaleStars = [];
    const totalStars = Math.max(targetCoordinates.length, 120);
    
    for (let i = 0; i < totalStars; i++) {
        const hasTarget = i < targetCoordinates.length;
        finaleStars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            targetX: hasTarget ? targetCoordinates[i].x : Math.random() * w,
            targetY: hasTarget ? targetCoordinates[i].y : Math.random() * h,
            hasTarget: hasTarget,
            r: hasTarget ? Math.random() * 2 + 1.5 : Math.random() * 1.5 + 0.5,
            speed: Math.random() * 0.02 + 0.015, // Interpolation speed
            glow: Math.random() * 0.5 + 0.5,
            glowDirection: Math.random() > 0.5 ? 1 : -1,
            color: hasTarget ? 'rgba(255, 255, 255, ' : 'rgba(229, 9, 20, '
        });
    }

    if (finaleAnimationId) cancelAnimationFrame(finaleAnimationId);
    animateConstellation();

    // Trigger birthday wishes banner fade-in after stars form (4.5 seconds)
    setTimeout(() => {
        isConstellationFormed = true;
        // Show text messages
        document.getElementById('finale-message-container').classList.remove('hidden');
        
        // Start rotating family quotes
        startFinaleQuoteRotation();

        // Launch birthday celebratory loop audio
        startAudioLoop();
        
        // Continuous Confetti bursts!
        launchGrandConfettiBurst();
    }, 4500);

    // Show slide show after name and wishes display (18 seconds total)
    setTimeout(() => {
        showFinalSlideshow();
    }, 18000);
}

function animateConstellation() {
    if (!finaleCtx || !finaleCanvas) return;
    
    finaleCtx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Slight trails
    finaleCtx.fillRect(0, 0, finaleCanvas.width, finaleCanvas.height);

    let reachedTargetCount = 0;

    finaleStars.forEach(s => {
        // Move towards target coordinates using LERP (Linear Interpolation)
        const dx = s.targetX - s.x;
        const dy = s.targetY - s.y;
        
        s.x += dx * s.speed;
        s.y += dy * s.speed;

        if (Math.hypot(dx, dy) < 2) {
            reachedTargetCount++;
        }

        // Star pulsing effect
        s.glow += 0.02 * s.glowDirection;
        if (s.glow >= 1) { s.glow = 1; s.glowDirection = -1; }
        if (s.glow <= 0.3) { s.glow = 0.3; s.glowDirection = 1; }

        // Draw star
        finaleCtx.beginPath();
        finaleCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        
        if (s.hasTarget) {
            finaleCtx.fillStyle = `rgba(255, 255, 255, ${s.glow})`;
            finaleCtx.shadowBlur = s.r * 4;
            finaleCtx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        } else {
            finaleCtx.fillStyle = `rgba(229, 9, 20, ${s.glow * 0.5})`;
            finaleCtx.shadowBlur = 0;
        }
        
        finaleCtx.fill();
        finaleCtx.shadowBlur = 0;
    });

    // Draw gentle connecting lines if formed
    if (isConstellationFormed) {
        finaleCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        finaleCtx.lineWidth = 0.5;
        
        for (let i = 0; i < targetCoordinates.length; i++) {
            for (let j = i + 1; j < targetCoordinates.length; j++) {
                const dist = Math.hypot(finaleStars[i].x - finaleStars[j].x, finaleStars[i].y - finaleStars[j].y);
                if (dist < 45) { // Only draw lines between close letter nodes
                    finaleCtx.beginPath();
                    finaleCtx.moveTo(finaleStars[i].x, finaleStars[i].y);
                    finaleCtx.lineTo(finaleStars[j].x, finaleStars[j].y);
                    finaleCtx.stroke();
                }
            }
        }
    }

    finaleAnimationId = requestAnimationFrame(animateConstellation);
}

// Celebration Confetti burst
let confettiTimer = null;
function launchGrandConfettiBurst() {
    // Canvas-confetti calls
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 3000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    confettiTimer = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(confettiTimer);
        }

        const particleCount = 50 * (timeLeft / duration);
        // confettis from left/right sides
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// slideshow control
let slideshowInterval = null;
function showFinalSlideshow() {
    // Hide name overlays, show slideshow element
    document.getElementById('finale-message-container').classList.add('hidden');
    
    const slideshow = document.getElementById('finale-slideshow');
    slideshow.classList.remove('hidden');

    const slides = document.querySelectorAll('.slide-card');
    let activeIdx = 0;

    if (slideshowInterval) clearInterval(slideshowInterval);
    
    slideshowInterval = setInterval(() => {
        slides[activeIdx].classList.remove('active');
        activeIdx = (activeIdx + 1) % slides.length;
        slides[activeIdx].classList.add('active');

        // Throw nice mini confetti burst on slide transition
        confetti({
            particleCount: 30,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            zIndex: 3000
        });
        confetti({
            particleCount: 30,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            zIndex: 3000
        });
    }, 4500); // Shift slide every 4.5 seconds
}

function closeFinaleOverlay() {
    if (slideshowInterval) clearInterval(slideshowInterval);
    if (confettiTimer) clearInterval(confettiTimer);
    if (finaleAnimationId) cancelAnimationFrame(finaleAnimationId);
    if (finaleQuoteInterval) {
        clearInterval(finaleQuoteInterval);
        finaleQuoteInterval = null;
    }

    // Hide elements
    document.getElementById('finale-overlay').classList.add('hidden');
    document.getElementById('finale-slideshow').classList.add('hidden');
    document.getElementById('finale-message-container').classList.add('hidden');
    
    // Restore normal body scroll
    document.body.style.overflow = 'auto';
    
    // Stop audio
    stopAudioLoop();
}

// ==========================================================================
// 7. INITIALIZATION / EVENT LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Render HTML content dynamically from CONFIG
    renderSeasonsAndEpisodes();
    setupTabSwitching();
    setupHeartsEffect();

    // 1. AUTOMATIC PLAY-ON-LOAD INTRO SCREEN
    const intro = document.getElementById('intro-screen');
    
    // Play TUDUM sound on first page click (satisfies browser policy)
    const handleFirstClickAudio = () => {
        if (!isAudioInitialized) {
            playTudumSound();
            document.removeEventListener('click', handleFirstClickAudio);
        }
    };
    document.addEventListener('click', handleFirstClickAudio);

    // Timeout to hide intro-screen after letter zoom completes (4 seconds)
    setTimeout(() => {
        intro.classList.add('fade-out');
        setTimeout(() => {
            intro.classList.add('hidden');
            intro.classList.remove('fade-out');
            document.removeEventListener('click', handleFirstClickAudio);
        }, 1000);
    }, 4000);

    // 2. WATCH-NOW HERO CLICK (Reveals content, scrolls down, starts music)
    document.getElementById('btn-watch-now').addEventListener('click', () => {
        // Unlock episode grid catalog (remove hidden class)
        const episodesContent = document.getElementById('episodes-content');
        episodesContent.classList.remove('hidden');
        
        // Play Tudum sound effect and start ambient piano music
        playTudumSound();
        startAudioLoop();
        
        // Smoothly scroll down to Seasons section to start the show
        document.getElementById('seasons').scrollIntoView({ behavior: 'smooth' });
    });

    // Landing screen watch button triggers intro screen bypass
    document.getElementById('start-finale-btn').addEventListener('click', runGrandFinale);
    document.getElementById('close-finale-btn').addEventListener('click', closeFinaleOverlay);

    // Favorite Button Toast
    const favBtn = document.getElementById('btn-favorites');
    const favToast = document.getElementById('favorite-toast');
    favBtn.addEventListener('click', () => {
        // Increment favorites sound
        if (audioCtx && isAudioPlaying) {
            const t = audioCtx.currentTime;
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(659.25, t); // E5
            g.gain.setValueAtTime(0.06, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start(t);
            o.stop(t + 0.35);
        }
        
        favToast.classList.add('show');
        
        // Launch custom mini red heart confetti burst
        confetti({
            particleCount: 15,
            spread: 40,
            origin: { y: 0.6 },
            colors: ['#e50914', '#ff3344', '#ff6677'],
            zIndex: 999
        });
        
        setTimeout(() => {
            favToast.classList.remove('show');
        }, 3000);
    });

    // Modals bindings
    document.getElementById('modal-close-btn').addEventListener('click', closeMemoryModal);
    document.getElementById('wish-close-btn').addEventListener('click', closeWishModal);
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('memory-modal');
        if (e.target === modal) {
            closeMemoryModal();
        }
        const wishModal = document.getElementById('wish-modal');
        if (e.target === wishModal) {
            closeWishModal();
        }
        const rsvpModal = document.getElementById('rsvp-modal');
        if (e.target === rsvpModal) {
            closeRSVPModal();
        }
    });

    // Bind RSVP buttons
    const rsvpTrigger = document.getElementById('rsvp-trigger-card');
    if (rsvpTrigger) rsvpTrigger.addEventListener('click', openRSVPModal);
    
    const heroRsvpBtn = document.getElementById('btn-hero-rsvp');
    if (heroRsvpBtn) heroRsvpBtn.addEventListener('click', openRSVPModal);
    
    const rsvpCloseBtn = document.getElementById('rsvp-close-btn');
    if (rsvpCloseBtn) rsvpCloseBtn.addEventListener('click', closeRSVPModal);
    
    initRSVPs(); // Load guestbook!

    // Audio volume controller
    document.getElementById('toggle-audio-btn').addEventListener('click', toggleAudio);

    // Nav Season Links behavior (switches active season tab and scrolls)
    const navSeasonLinks = document.querySelectorAll('.nav-season-link');
    navSeasonLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Make sure episodes content is visible
            const episodesContent = document.getElementById('episodes-content');
            episodesContent.classList.remove('hidden');
            
            const seasonId = link.getAttribute('data-season');
            const tab = document.querySelector(`.season-tab[data-season="${seasonId}"]`);
            if (tab) {
                tab.click();
            }
            
            // Scroll smoothly to seasons section
            document.getElementById('seasons').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Dynamic Navigation highlight on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        const header = document.getElementById('navbar');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (current === 'seasons') {
                const activeTab = document.querySelector('.season-tab.active');
                if (activeTab) {
                    const activeSeasonIdx = activeTab.getAttribute('data-season');
                    if (link.classList.contains('nav-season-link') && link.getAttribute('data-season') === activeSeasonIdx) {
                        link.classList.add('active');
                    }
                }
            } else {
                const href = link.getAttribute('href');
                if (href && href.slice(1) === current) {
                    link.classList.add('active');
                }
            }
        });
    });
});

// Intro screen click-to-start (in case watch-now bypass is clicked immediately)
// CSS to handle intro screen fade-out smooth
const cssFadeOut = document.createElement("style");
cssFadeOut.innerText = `
    .intro-screen.fade-out {
        opacity: 0;
        transition: opacity 1s ease-out;
    }
`;
document.head.appendChild(cssFadeOut);

// ==========================================================================
// 8. RSVP AND GUESTBOOK LOGIC
// ==========================================================================
const DEFAULT_REVIEWS = [
    {
        name: "Mumma",
        attending: "yes",
        guests: 1,
        message: "My little angel is turning 17! You are my best friend and the pride of my life. Happy Sweet Seventeen beta! ❤️",
        stars: 5,
        avatar: "M"
    },
    {
        name: "Papa",
        attending: "yes",
        guests: 1,
        message: "So proud of the beautiful, creative and smart young girl you have become. Wishing you boundless success and joy. Love you! 🌟",
        stars: 5,
        avatar: "P"
    },
    {
        name: "Brother",
        attending: "yes",
        guests: 1,
        message: "Happy 17th Birthday to my favorite teammate and permanent roommate. Get ready for cake fights and full red-carpet slay! 🎂",
        stars: 5,
        avatar: "B"
    }
];

function initRSVPs() {
    if (!localStorage.getItem('aarohiflix_rsvps')) {
        localStorage.setItem('aarohiflix_rsvps', JSON.stringify(DEFAULT_REVIEWS));
    }
    renderRSVPs();
}

function renderRSVPs() {
    const carousel = document.getElementById('reviews-carousel-container');
    if (!carousel) return;
    
    const rsvps = JSON.parse(localStorage.getItem('aarohiflix_rsvps') || '[]');
    
    carousel.innerHTML = rsvps.map(entry => {
        const initial = entry.name.charAt(0).toUpperCase();
        const starsHtml = '★'.repeat(entry.stars || 5);
        const statusText = entry.attending === 'yes' ? 'Attending' : 'Declined';
        const badgeClass = entry.attending === 'yes' ? 'attending' : 'declined';
        const guestCount = entry.attending === 'yes' && entry.guests > 1 ? ` (+${entry.guests - 1} guests)` : '';
        
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-user-info">
                        <div class="review-avatar" style="background-color: ${getAvatarColor(initial)}">${initial}</div>
                        <div>
                            <div class="review-username">${escapeHTML(entry.name)}</div>
                            <div class="review-rating">${starsHtml}</div>
                        </div>
                    </div>
                    <span class="review-status-badge ${badgeClass}">${statusText}${guestCount}</span>
                </div>
                <p class="review-content" title="${escapeHTML(entry.message)}">"${escapeHTML(entry.message)}"</p>
            </div>
        `;
    }).join('');
}

function getAvatarColor(char) {
    const colors = ['#e50914', '#e5a93b', '#0071eb', '#22c55e', '#a855f7', '#ec4899'];
    const code = char.charCodeAt(0) || 0;
    return colors[code % colors.length];
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

function openRSVPModal() {
    const modal = document.getElementById('rsvp-modal');
    if (modal) {
        modal.classList.remove('hidden');
        void modal.offsetWidth; // force reflow
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeRSVPModal() {
    const modal = document.getElementById('rsvp-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.classList.add('hidden'), 350);
        document.body.style.overflow = 'auto';
    }
}

function handleAttendingChange(selectEl) {
    const guestsGroup = document.getElementById('guests-group');
    if (!guestsGroup) return;
    if (selectEl.value === 'no') {
        guestsGroup.style.display = 'none';
    } else {
        guestsGroup.style.display = 'block';
    }
}

function handleRSVPSubmit(e) {
    e.preventDefault();
    
    const nameVal = document.getElementById('rsvp-name').value.trim();
    const attendingVal = document.getElementById('rsvp-attending').value;
    const guestsVal = attendingVal === 'yes' ? parseInt(document.getElementById('rsvp-guests').value, 10) : 0;
    const messageVal = document.getElementById('rsvp-message').value.trim();
    
    if (!nameVal || !messageVal) return;
    
    const newRSVP = {
        name: nameVal,
        attending: attendingVal,
        guests: guestsVal,
        message: messageVal,
        stars: 5,
        avatar: nameVal.charAt(0)
    };
    
    const current = JSON.parse(localStorage.getItem('aarohiflix_rsvps') || '[]');
    current.unshift(newRSVP);
    localStorage.setItem('aarohiflix_rsvps', JSON.stringify(current));
    
    renderRSVPs();
    closeRSVPModal();
    
    document.getElementById('rsvp-form').reset();
    document.getElementById('guests-group').style.display = 'block';
    
    // Celebrate!
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e50914', '#e5a93b', '#ffffff'],
        zIndex: 3000
    });
}
