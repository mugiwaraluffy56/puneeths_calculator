const sound = document.getElementById('btnSound');
function playSound() {
  sound.currentTime = 0;
  sound.play();
}
const buttons = document.querySelectorAll('input[type="button"]');
buttons.forEach(button => {
  button.addEventListener('click', playSound);
});

