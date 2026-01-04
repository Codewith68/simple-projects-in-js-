const quotes = [
  "Simplicity reveals what complexity hides.",
  "Ordinary moments become magic when we pay attention.",
  "Courage grows when curiosity leads the way.",
  "Small steps forward beat perfect plans waiting.",
  "Create more questions than answers; that’s how ideas breathe.",
  "Purpose is a quiet compass, not a loud demand.",
  "Failures are the curriculum of eventual mastery.",
  "Kindness compounds into unexpected strength.",
  "Clarity is the light that lets you see the next step.",
  "Momentum feeds on consistency, not bursts of will.",
  "Build for humans, not for applause.",
  "The best maps are sketches of where you’re willing to wander.",
  "Ideas without action are polite intentions.",
  "Patience sharpens vision; haste blurs it.",
  "Progress prefers curiosity over certainty.",
  "Your attention is currency—spend it on what matters.",
  "Obstacles test creativity, not commitment.",
  "Gratitude turns what you have into enough.",
  "Growth asks for discomfort as its tuition.",
  "Start with one honest sentence and let the rest follow."
];


const button = document.querySelector("button");
const h1 = document.querySelector("h1");
button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    h1.textContent = quotes[randomIndex];
});