const adjectives = ["quick", "brave", "curious", "bold", "silly"];
const animals = ["fox", "panda", "owl", "turtle", "dolphin"];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomSentence() {
  const adjective = getRandomItem(adjectives);
  const animal = getRandomItem(animals);
  const number = Math.floor(Math.random() * 100) + 1;
  return `The ${adjective} ${animal} found ${number} hidden stars.`;
}

function startRandomStory() {
  for (let i = 0; i < 5; i += 1) {
    console.log(generateRandomSentence());
  }
}

startRandomStory();
console.log("change by me!");
console.log("change by me2!");