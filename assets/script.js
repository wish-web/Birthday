// Envelope overlay logic
window.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('envelope-overlay');
    const envelopeImg = document.getElementById('envelopeImg');
    const confettiBurst = document.getElementById('confettiBurst');
    if (overlay && envelopeImg) {
        document.body.classList.add('envelope-locked');
        envelopeImg.addEventListener('click', function() {
            envelopeImg.classList.add('opened');
            if (confettiBurst) {
                confettiBurst.style.display = 'block';
                setTimeout(() => confettiBurst.classList.add('show'), 100);
                setTimeout(() => confettiBurst.classList.remove('show'), 1200);
            }
            setTimeout(() => {
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.style.display = 'none';
                    document.body.classList.remove('envelope-locked');
                }, 700);
            }, 900);
        });
    }
});
// Show gallery section on Start Celebration
function showGallerySection() {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
        gallerySection.classList.remove('gallery-hidden');
        gallerySection.classList.add('gallery-visible');
        gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
    // Set play/pause button to play icon
    const playPauseBtn = document.getElementById('playPause');
    if (playPauseBtn) playPauseBtn.innerHTML = '&#9654;';
}
// Birthday Game: Guess the Number
let secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

function checkGuess() {
    const guess = Number(document.getElementById('guessInput').value);
    const message = document.getElementById('gameMessage');
    attempts++;
    if (!guess || guess < 1 || guess > 20) {
        message.textContent = 'Please enter a number between 1 and 20!';
        message.style.color = '#e74c3c';
        return;
    }
    if (guess === secretNumber) {
        message.textContent = `🎉 Correct! You guessed it in ${attempts} attempts!`;
        message.style.color = '#43c6ac';
        document.getElementById('guessInput').disabled = true;
    } else if (guess < secretNumber) {
        message.textContent = 'Too low! Try again.';
        message.style.color = '#e67e22';
    } else {
        message.textContent = 'Too high! Try again.';
        message.style.color = '#e67e22';
    }
}

// Gallery View Toggle & Slideshow
const galleryImages = [
    {src: 'assets/img1.jpg', quote: 'The best memories are made together.'},
    {src: 'assets/img2.jpg', quote: 'Laughter is timeless, memories are forever.'},
    {src: 'assets/img3.jpg', quote: 'Every moment with you is a treasure.'},
    {src: 'assets/img4.jpg', quote: 'Friends make the world beautiful.'},
    {src: 'assets/img5.jpg', quote: 'Smiles are the best souvenirs.'},
    {src: 'assets/img6.jpg', quote: "Here's to more adventures together!"}
];
let currentSlide = 0;

function showGridView() {
        document.body.classList.remove('slideshow-active');
    const grid = document.getElementById('galleryGrid');
    const slide = document.getElementById('gallerySlideshow');
    const gridBtn = document.getElementById('gridViewBtn');
    const slideBtn = document.getElementById('slideshowBtn');
    if (window.innerWidth <= 500) {
        grid.classList.add('gallery-mobile-active');
        slide.classList.remove('gallery-mobile-active');
        grid.style.display = '';
        slide.style.display = 'none';
    } else {
        grid.classList.remove('gallery-mobile-active');
        slide.classList.remove('gallery-mobile-active');
        grid.style.display = '';
        slide.style.display = 'none';
    }
    gridBtn.classList.add('active');
    slideBtn.classList.remove('active');
}
function showSlideshow() {
        document.body.classList.add('slideshow-active');
    const grid = document.getElementById('galleryGrid');
    const slide = document.getElementById('gallerySlideshow');
    const gridBtn = document.getElementById('gridViewBtn');
    const slideBtn = document.getElementById('slideshowBtn');
    // Always hide grid and show only slideshow
    // Always hide grid view and show only slideshow
    grid.classList.remove('gallery-mobile-active');
    grid.style.display = 'none';
    slide.classList.add('gallery-mobile-active');
    if (window.innerWidth > 500) {
        slide.style.display = 'flex';
    } else {
        slide.style.display = '';
    }
    slideBtn.classList.add('active');
    gridBtn.classList.remove('active');
    updateSlideshow();
}
    // Ensure only one gallery view is visible on mobile at load
    if (window.innerWidth <= 500) {
        document.getElementById('galleryGrid').classList.add('gallery-mobile-active');
        document.getElementById('gallerySlideshow').classList.remove('gallery-mobile-active');
        document.getElementById('galleryGrid').style.display = '';
        document.getElementById('gallerySlideshow').style.display = 'none';
    } else {
        document.getElementById('galleryGrid').classList.remove('gallery-mobile-active');
        document.getElementById('gallerySlideshow').classList.remove('gallery-mobile-active');
        document.getElementById('galleryGrid').style.display = '';
        document.getElementById('gallerySlideshow').style.display = 'none';
    }
    window.addEventListener('resize', function() {
        // On resize, always hide slideshow unless slideshow button is active
        const gridBtn = document.getElementById('gridViewBtn');
        const slideBtn = document.getElementById('slideshowBtn');
        if (slideBtn.classList.contains('active')) {
            showSlideshow();
        } else {
            showGridView();
        }
    });
function updateSlideshow() {
    const img = document.getElementById('slideshowImg');
    const quoteDiv = document.getElementById('slideshowQuote');
    img.src = galleryImages[currentSlide].src;
    quoteDiv.textContent = galleryImages[currentSlide].quote;
    quoteDiv.style.display = 'none';
    img.classList.remove('show-quote');
}
function prevSlide() {
    currentSlide = (currentSlide - 1 + galleryImages.length) % galleryImages.length;
    updateSlideshow();
}
function nextSlide() {
    currentSlide = (currentSlide + 1) % galleryImages.length;
    updateSlideshow();
}

// Playlist Player Logic
const playlist = [
    {
        src: 'assets/song1.mp3',
        title: 'Happy Birthday Song',
        artist: 'Birthday Collection',
        duration: '2:10'
    },
    {
        src: 'assets/song2.mp3',
        title: 'Celebration Time',
        artist: 'Party Anthem',
        duration: '2:45'
    },
    {
        src: 'assets/song3.mp3',
        title: 'Party Anthem',
        artist: 'DJ Fun',
        duration: '2:55'
    }
];
let currentTrack = 0;
let isPlaying = false;

function updatePlayer() {
    const track = playlist[currentTrack];
    document.getElementById('audioPlayer').src = track.src;
    document.getElementById('currentSongTitle').textContent = track.title;
    document.getElementById('currentSongArtist').textContent = track.artist;
    document.querySelectorAll('.track').forEach((el, idx) => {
        el.classList.toggle('active', idx === currentTrack);
    });
    document.getElementById('progressBar').value = 0;
    document.getElementById('currentTime').textContent = '0:00';
    document.getElementById('duration').textContent = track.duration;
    if (isPlaying) {
        document.getElementById('audioPlayer').play();
        document.getElementById('playPause').innerHTML = '&#10073;&#10073;';
    } else {
        document.getElementById('playPause').innerHTML = '&#9654;';
    }
}
function playPause() {
    const audio = document.getElementById('audioPlayer');
    if (audio.paused || audio.ended) {
        audio.play();
    } else {
        audio.pause();
    }
}

// Ensure play/pause button updates on audio events
function setupAudioEvents() {
    const audio = document.getElementById('audioPlayer');
    const playPauseBtn = document.getElementById('playPause');
    if (!audio || !playPauseBtn) return;
    audio.addEventListener('play', () => {
        isPlaying = true;
        playPauseBtn.innerHTML = '&#10073;&#10073;';
    });
    audio.addEventListener('pause', () => {
        isPlaying = false;
        playPauseBtn.innerHTML = '&#9654;';
    });
    audio.addEventListener('ended', () => {
        isPlaying = false;
        playPauseBtn.innerHTML = '&#9654;';
    });
}
function prevTrack() {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    isPlaying = true;
    updatePlayer();
}
function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    isPlaying = true;
    updatePlayer();
}
function selectTrack(idx) {
    currentTrack = idx;
    isPlaying = true;
    updatePlayer();
}
function updateProgress() {
    const audio = document.getElementById('audioPlayer');
    const progressBar = document.getElementById('progressBar');
    if (audio.duration) {
        progressBar.value = (audio.currentTime / audio.duration) * 100;
        document.getElementById('currentTime').textContent = formatTime(audio.currentTime);
        document.getElementById('duration').textContent = formatTime(audio.duration);
    }
}
function setProgress(e) {
    const audio = document.getElementById('audioPlayer');
    const progressBar = document.getElementById('progressBar');
    if (audio.duration) {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
}
function formatTime(sec) {
    sec = Math.floor(sec);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// Puzzle Game Logic
let puzzleSize = 3;
let puzzleTiles = [];
let emptyTile = {row: 0, col: 0};
let moves = 0;
let timer = 0;
let timerInterval = null;
let puzzleStarted = false;

const puzzleImage = 'assets/puzzle-bear.svg';

function createPuzzle(size) {
    puzzleSize = size;
    puzzleTiles = [];
    let nums = [];
    for (let i = 0; i < size * size; i++) nums.push(i);
    do {
        nums = shuffle(nums);
    } while (!isSolvable(nums, size) || nums[0] === 0);
    for (let i = 0; i < size; i++) {
        puzzleTiles[i] = [];
        for (let j = 0; j < size; j++) {
            const val = nums[i * size + j];
            puzzleTiles[i][j] = val;
            if (val === 0) emptyTile = {row: i, col: j};
        }
    }
    moves = 0;
    timer = 0;
    puzzleStarted = false;
    updatePuzzleBoard();
    updatePuzzleInfo();
    clearInterval(timerInterval);
    document.getElementById('puzzleTime').textContent = '0:00';
}
function updatePuzzleBoard() {
    const board = document.getElementById('puzzleBoard');
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${puzzleSize}, 60px)`;
    board.style.gridTemplateRows = `repeat(${puzzleSize}, 60px)`;
    for (let i = 0; i < puzzleSize; i++) {
        for (let j = 0; j < puzzleSize; j++) {
            const val = puzzleTiles[i][j];
            const tile = document.createElement('div');
            tile.className = 'puzzle-tile' + (val === 0 ? ' empty' : '');
            if (val !== 0) {
                // Show image piece instead of number
                tile.style.backgroundImage = `url('${puzzleImage}')`;
                tile.style.backgroundSize = `${60 * puzzleSize}px ${60 * puzzleSize}px`;
                tile.style.backgroundPosition = `-${(val - 1) % puzzleSize * 60}px -${Math.floor((val - 1) / puzzleSize) * 60}px`;
                tile.onclick = () => moveTile(i, j);
            }
            board.appendChild(tile);
        }
    }
}
function moveTile(i, j) {
    if (isAdjacent(i, j, emptyTile.row, emptyTile.col)) {
        puzzleTiles[emptyTile.row][emptyTile.col] = puzzleTiles[i][j];
        puzzleTiles[i][j] = 0;
        emptyTile = {row: i, col: j};
        moves++;
        if (!puzzleStarted) {
            puzzleStarted = true;
            startPuzzleTimer();
        }
        updatePuzzleBoard();
        updatePuzzleInfo();
        if (isPuzzleSolved()) {
            clearInterval(timerInterval);
            setTimeout(() => alert('Congratulations! You solved the puzzle!'), 200);
        }
    }
}
function isAdjacent(i1, j1, i2, j2) {
    return (Math.abs(i1 - i2) + Math.abs(j1 - j2)) === 1;
}
function updatePuzzleInfo() {
    document.getElementById('puzzleMoves').textContent = moves;
}
function startPuzzleTimer() {
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById('puzzleTime').textContent = formatTime(timer);
    }, 1000);
}
function isPuzzleSolved() {
    let count = 1;
    for (let i = 0; i < puzzleSize; i++) {
        for (let j = 0; j < puzzleSize; j++) {
            if (i === puzzleSize - 1 && j === puzzleSize - 1) return puzzleTiles[i][j] === 0;
            if (puzzleTiles[i][j] !== count++) return false;
        }
    }
    return true;
}
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function isSolvable(arr, size) {
    let inv = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] && arr[j] && arr[i] > arr[j]) inv++;
        }
    }
    if (size % 2 === 1) return inv % 2 === 0;
    const row = Math.floor(arr.indexOf(0) / size);
    return (inv + row) % 2 === 1;
}
function showSolution() {
    let count = 1;
    for (let i = 0; i < puzzleSize; i++) {
        for (let j = 0; j < puzzleSize; j++) {
            puzzleTiles[i][j] = (i === puzzleSize - 1 && j === puzzleSize - 1) ? 0 : count++;
        }
    }
    emptyTile = {row: puzzleSize - 1, col: puzzleSize - 1};
    updatePuzzleBoard();
    updatePuzzleInfo();
    clearInterval(timerInterval);
}

window.onload = () => {
    // Start Celebration button shows gallery and resets play icon
    const playPauseBtn = document.getElementById('playPause');
    if (playPauseBtn) playPauseBtn.innerHTML = '&#9654;';
    const celebrateBtn = document.querySelector('.celebrate-btn');
    if (celebrateBtn) {
        celebrateBtn.onclick = showGallerySection;
    }
    // Game reset
    if (document.getElementById('guessInput')) {
        document.getElementById('guessInput').disabled = false;
        document.getElementById('guessInput').value = '';
        document.getElementById('gameMessage').textContent = '';
        secretNumber = Math.floor(Math.random() * 20) + 1;
        attempts = 0;
    }

    // Gallery controls
    if (document.getElementById('gridViewBtn')) {
        document.getElementById('gridViewBtn').onclick = showGridView;
        document.getElementById('slideshowBtn').onclick = showSlideshow;
        document.getElementById('prevSlide').onclick = prevSlide;
        document.getElementById('nextSlide').onclick = nextSlide;
        // Set initial state: only grid view visible
        document.getElementById('galleryGrid').style.display = '';
        document.getElementById('gallerySlideshow').style.display = 'none';
        showGridView();

        // Gallery grid quotes
        document.querySelectorAll('.gallery-img-wrapper').forEach(wrapper => {
            // Only apply to grid view images, not slideshow
            if (!wrapper.closest('#galleryGrid')) return;
            const img = wrapper.querySelector('img');
            let quoteDiv = wrapper.querySelector('.img-quote');
            if (!quoteDiv) {
                quoteDiv = document.createElement('div');
                quoteDiv.className = 'img-quote';
                quoteDiv.textContent = img.getAttribute('data-quote') || '';
                wrapper.appendChild(quoteDiv);
            }
            img.onclick = function(e) {
                // Hide all other quotes
                document.querySelectorAll('.gallery-img-wrapper.show-quote').forEach(w => w.classList.remove('show-quote'));
                // Toggle this one
                if (!wrapper.classList.contains('show-quote')) {
                    wrapper.classList.add('show-quote');
                } else {
                    wrapper.classList.remove('show-quote');
                }
                e.stopPropagation();
            };
        });
            document.addEventListener('click', function(e) {
                document.querySelectorAll('.gallery-img-wrapper.show-quote').forEach(w => w.classList.remove('show-quote'));
            });
    }

    // Slideshow quote on click/hover
    if (document.getElementById('slideshowImg')) {
        const img = document.getElementById('slideshowImg');
        const quoteDiv = document.getElementById('slideshowQuote');
        img.onmouseenter = () => {
            quoteDiv.style.display = 'block';
            img.classList.add('show-quote');
        };
        img.onmouseleave = () => {
            quoteDiv.style.display = 'none';
            img.classList.remove('show-quote');
        };
        img.onclick = () => {
            quoteDiv.style.display = 'block';
            img.classList.add('show-quote');
            setTimeout(() => {
                quoteDiv.style.display = 'none';
                img.classList.remove('show-quote');
            }, 2000);
        };
    }

    // Playlist controls
    if (document.getElementById('playPause')) {
        updatePlayer();
        document.getElementById('playPause').onclick = playPause;
        document.getElementById('prevTrack').onclick = prevTrack;
        document.getElementById('nextTrack').onclick = nextTrack;
        document.getElementById('audioPlayer').ontimeupdate = updateProgress;
        document.getElementById('progressBar').oninput = setProgress;
        document.querySelectorAll('.track').forEach((el, idx) => {
            el.onclick = () => selectTrack(idx);
        });
        setupAudioEvents();
    }

    // Puzzle controls
    if (document.getElementById('difficulty')) {
        document.getElementById('difficulty').onchange = (e) => createPuzzle(Number(e.target.value));
        document.getElementById('newPuzzle').onclick = () => createPuzzle(Number(document.getElementById('difficulty').value));
        document.getElementById('showSolution').onclick = showSolution;
        createPuzzle(Number(document.getElementById('difficulty').value));
    }
};
