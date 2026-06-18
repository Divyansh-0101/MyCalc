const screen = document.querySelector('#screen');


document.addEventListener('keydown', e => {
  const key = e.key;

  if (/[0-9\.]/.test(key)||['+', '-', '*', '/','%'].includes(key)) {
    appendValue(key); 
  } 
  else if (key === 'Enter' || key === '=') {
    e.preventDefault(); 
    calculate();
  } 
  else if (key === 'Backspace') {
    deleteLast();
  } 
  else if (key === 'Escape') {
    clearScreen();
  }
});

function appendValue(val) {
  screen.value += val==='*'?'x':val;
}

function calculate() {
    try {
        if (screen.value !== '') {
            screen.value = eval(screen.value.replace('x','*'));
        }
    } catch (error) {
        screen.value = 'use wisely';
        screen.classList.add("error");
        setTimeout(() => {
            screen.classList.remove('error')
            clearScreen()
        }, 1500);
    }
}

function clearScreen() {

    screen.value = '';
}
function deleteLast() {
   screen.value = screen.value.slice(0,-1)
}