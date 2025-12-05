const soundFiles = {
    laugh: 'laugh.mp3',
    car: 'V12.mp3',
    bike: 'bike.mp3',
    weight: 'weight.mp3'
};

let currentAudio = null;
const volumeSlider = document.getElementById('volume');

volumeSlider.addEventListener('input', function () {
    if (currentAudio) {
        currentAudio.volume = this.value;
    }
});

document.querySelectorAll('.sound-btn').forEach(button => {
    button.addEventListener('click', function () {
        const soundName = this.getAttribute('data-sound');

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        const audioUrl = soundFiles[soundName];
        console.log('Playing:', audioUrl); // Debug

        currentAudio = new Audio(audioUrl);
        currentAudio.volume = volumeSlider.value || 0.5;

        currentAudio.play().catch(e => {
            console.error('Audio error:', e);
        });
    });
});