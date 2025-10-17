// grab all cards and the button
const cards = document.querySelectorAll('.card');
const tryBtn = document.getElementById('tryBtn');

// store interval IDs for each card so we can stop them later
let intervals = [];

// when a card is clicked → start spinning random numbers
cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    // clear any existing interval before starting a new one
    if (intervals[index]) clearInterval(intervals[index]);

    intervals[index] = setInterval(() => {
      const randomNum = Math.floor(Math.random() * 10); // 0–9
      card.textContent = randomNum;
    }, 100);
  });
});

// when "Try Your Luck" button is pressed
tryBtn.addEventListener('click', () => {
  // stop all intervals
  intervals.forEach(id => clearInterval(id));
  intervals = [];

  // read the numbers from all cards
  const numbers = Array.from(cards).map(card => card.textContent);

  // check if all numbers are the same
  const allSame = numbers.every(num => num === numbers[0]);

  // show the result
  if (allSame) {
    alert("Yay! You won!");
  } else {
    alert("Ohh! You lost!");
  }
});