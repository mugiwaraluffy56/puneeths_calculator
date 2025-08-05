// Select the audio element
const sound = document.getElementById('btnSound');

// Function to play sound
function playSound() {
  sound.currentTime = 0;
  sound.play();
}

// Select all calculator buttons
const buttons = document.querySelectorAll('input[type="button"]');

// Add click listener to each button
buttons.forEach(button => {
  button.addEventListener('click', playSound);
});
