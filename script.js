/* =========================================================
   THE QUIZ
   Part 1: the questions (edit these freely)
   Part 2: the code that runs the quiz (you can leave this alone)
   ========================================================= */


/* ---------- PART 1: THE CONTENT ----------
   Each principle has:
     name        - the title
     group       - which of the 3 goals it belongs to
     description - what the principle means
     weak        - a poor example
     strong      - a better example
     question    - the quiz question
     options     - the 3 answer choices
     correct     - which option is right: 0 = first, 1 = second, 2 = third
     tip         - the explanation shown after answering
*/

var reduceNoise = "Reduce extraneous processing";
var manage      = "Manage essential processing";
var meaningful  = "Foster generative processing";

var principles = [
  {
    name: "Coherence",
    group: reduceNoise,
    description: "Leave out words, pictures, and sounds that don’t support the learning goal.",
    weak: "A photosynthesis slide with clip-art, background music, and a dinosaur fun fact.",
    strong: "Only the photosynthesis diagram and its key terms.",
    question: "A first-aid video has upbeat music and unrelated stock footage. What is the best fix?",
    options: ["Remove the music and unrelated footage", "Add more stock footage", "Speed up the narration"],
    correct: 0,
    tip: "Extra material competes for limited working memory. Cutting it leaves room for learning."
  },
  {
    name: "Signaling",
    group: reduceNoise,
    description: "Highlight the essential material so learners know where to look.",
    weak: "A dense paragraph where nothing stands out.",
    strong: "Key terms in bold and an arrow pointing to the main step.",
    question: "Learners keep missing the key step in a long diagram. What helps most?",
    options: ["Add more steps", "Mark the key step with colour or an arrow", "Remove the diagram"],
    correct: 1,
    tip: "Cues like bold, colour, and arrows guide attention to what matters."
  },
  {
    name: "Redundancy",
    group: reduceNoise,
    description: "Graphics with narration beat graphics with narration plus identical on-screen text.",
    weak: "A slide showing the full script while the narrator reads it aloud.",
    strong: "The narrator explains a diagram, and only a few keywords appear on screen.",
    question: "Your narrated slide prints the whole script. What is the best fix?",
    options: ["Use a smaller font for the script", "Remove the narration and the visual", "Drop the duplicate text and keep narration with the visual"],
    correct: 2,
    tip: "Reading and listening to the same words at once overloads the learner and adds nothing."
  },
  {
    name: "Spatial Contiguity",
    group: reduceNoise,
    description: "Place related words and pictures close together.",
    weak: "A diagram with numbered parts and a legend at the bottom of the page.",
    strong: "Labels placed right beside the parts they name.",
    question: "Learners keep looking back and forth between a diagram and its legend. What should you do?",
    options: ["Put each label next to its part", "Make the legend bigger", "Move the legend to another slide"],
    correct: 0,
    tip: "Nearby labels save learners from searching and holding information in memory."
  },
  {
    name: "Temporal Contiguity",
    group: reduceNoise,
    description: "Present related narration and visuals at the same time, not one after the other.",
    weak: "The narrator explains first, and the animation plays afterwards.",
    strong: "The animation plays while the narrator describes each step.",
    question: "In your video, the voiceover for step 2 plays while the screen still shows step 1. What fixes this?",
    options: ["Sync each narrated step with its visual", "Add a longer intro", "Remove the narration"],
    correct: 0,
    tip: "Seeing and hearing related ideas together helps learners connect them."
  },
  {
    name: "Segmenting",
    group: manage,
    description: "Break complex lessons into learner-paced chunks.",
    weak: "One 11-minute video that plays straight through.",
    strong: "Five short videos with a Next button between them.",
    question: "A 15-minute lesson overwhelms new learners. What is the best redesign?",
    options: ["Play it faster", "Add more content", "Split it into short parts that learners control"],
    correct: 2,
    tip: "Pausing between chunks gives learners time to process before moving on."
  },
  {
    name: "Pre-training",
    group: manage,
    description: "Teach key terms and parts before the complex lesson.",
    weak: "A lesson on how an engine works opens with the full animation and unexplained terms.",
    strong: "It starts with a short introduction naming each engine part.",
    question: "Novices struggle with the vocabulary in your lesson. What helps first?",
    options: ["Give a short primer on the key terms beforehand", "Use harder words", "Shorten the quiz"],
    correct: 0,
    tip: "Knowing the names and parts in advance frees attention for how the system works."
  },
  {
    name: "Modality",
    group: manage,
    description: "Use spoken narration with graphics instead of on-screen text.",
    weak: "An animation with paragraphs of captions beneath it.",
    strong: "The same animation explained by voice narration.",
    question: "An animation has long text blocks that learners can’t read while watching. What should you do?",
    options: ["Make the text smaller", "Replace the text with narration", "Slow the animation"],
    correct: 1,
    tip: "Eyes handle the picture, ears handle the words, so neither channel is overloaded."
  },
  {
    name: "Multimedia",
    group: meaningful,
    description: "People learn better from words and pictures together than from words alone.",
    weak: "A page of text describing how blood flows through the heart.",
    strong: "The same text with a labelled heart diagram.",
    question: "Your lesson on the water cycle is all text. What is the strongest improvement?",
    options: ["Add more paragraphs", "Increase the font size", "Add a labelled diagram of the cycle"],
    correct: 2,
    tip: "Words and pictures build two linked mental models, which supports deeper understanding."
  },
  {
    name: "Personalization",
    group: meaningful,
    description: "Use a conversational tone instead of a formal one.",
    weak: "“The learner shall now observe the cardiac cycle.”",
    strong: "“Let’s follow one drop of blood through your heart.”",
    question: "Which line applies the personalization principle?",
    options: ["“It is required that students review the following process.”", "“Let’s walk through this process together.”", "“The process is described below.”"],
    correct: 1,
    tip: "A friendly, direct tone makes learners feel spoken to and encourages them to engage."
  },
  {
    name: "Voice",
    group: meaningful,
    description: "A friendly human voice works better than a machine-sounding voice.",
    weak: "Robotic text-to-speech narration.",
    strong: "A warm, natural narrator.",
    question: "You’re recording narration for a short course. What is the best choice?",
    options: ["A natural, friendly human voice", "A flat synthetic voice", "No narration at all"],
    correct: 0,
    tip: "A human-sounding voice increases the sense of social connection, which supports learning."
  },
  {
    name: "Image",
    group: meaningful,
    description: "Showing the speaker’s face on screen doesn’t necessarily improve learning.",
    weak: "A talking head fills the screen while the slides shrink to a corner.",
    strong: "Slides and demos take the screen, and the face appears briefly, if at all.",
    question: "Your lecture video shows the instructor’s face the whole time. What should you do?",
    options: ["Make the face bigger", "Add a second face", "Give the screen space to slides and demos"],
    correct: 2,
    tip: "A face can compete with the content. Use screen space for the visuals that teach."
  }
];


/* ---------- PART 2: THE QUIZ CODE ---------- */

// The quiz remembers two things:
var current = 0;     // which principle is on screen (0 = the first one)
var results = {};    // right or wrong answers, e.g. results[2] = true

// Find the pieces of the page we need to change
var menu         = document.getElementById("menu");
var card         = document.getElementById("card");
var nav          = document.getElementById("nav");
var prevButton   = document.getElementById("prev-button");
var nextButton   = document.getElementById("next-button");
var progressFill = document.getElementById("progress-fill");


// STEP 1: Build the 12 menu buttons
function buildMenu() {
  for (var i = 0; i < principles.length; i++) {
    makeMenuButton(i);
  }
}

function makeMenuButton(i) {
  var button = document.createElement("button");
  button.textContent = (i + 1) + ". " + principles[i].name;
  button.onclick = function () { showPrinciple(i); };
  menu.appendChild(button);
}


// STEP 2: Show one principle (lesson + question)
function showPrinciple(i) {
  current = i;
  var p = principles[i];

  nav.style.display = "flex";   // make sure Previous/Next are visible

  card.innerHTML =
    '<p class="group">' + p.group + '</p>' +
    '<h2>' + p.name + ' principle</h2>' +
    '<p>' + p.description + '</p>' +
    '<div class="compare">' +
      '<div class="weak"><b>Weak</b>' + p.weak + '</div>' +
      '<div class="strong"><b>Strong</b>' + p.strong + '</div>' +
    '</div>' +
    '<p class="question">' + p.question + '</p>' +
    '<div id="options"></div>' +
    '<div class="feedback" id="feedback"></div>';

  // Add the 3 answer buttons
  var optionsBox = document.getElementById("options");
  for (var k = 0; k < p.options.length; k++) {
    makeOptionButton(k, optionsBox);
  }

  // If this one was already answered, show the answer again
  if (results[i] !== undefined) {
    lockAnswers();
    document.getElementById("feedback").style.display = "block";
    document.getElementById("feedback").textContent = p.tip;
  }

  updateScreen();
}

function makeOptionButton(k, optionsBox) {
  var button = document.createElement("button");
  button.className = "option";
  button.textContent = principles[current].options[k];
  button.onclick = function () { chooseAnswer(k); };
  optionsBox.appendChild(button);
}


// STEP 3: What happens when you click an answer
function chooseAnswer(k) {
  var p = principles[current];
  var feedback = document.getElementById("feedback");
  var buttons = document.getElementById("options").children;

  lockAnswers();

  // Colour the right answer green, and your pick red if it was wrong
  buttons[p.correct].classList.add("correct");
  if (k !== p.correct) {
    buttons[k].classList.add("incorrect");
  }

  // Show the explanation
  if (k === p.correct) {
    feedback.textContent = "Correct! " + p.tip;
  } else {
    feedback.textContent = "Not quite. " + p.tip;
  }
  feedback.style.display = "block";

  // Save the result (only the first try counts)
  if (results[current] === undefined) {
    results[current] = (k === p.correct);
  }

  updateScreen();
}

// Stop the answer buttons from being clicked again, and show the right one
function lockAnswers() {
  var p = principles[current];
  var buttons = document.getElementById("options").children;
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].disabled = true;
  }
  buttons[p.correct].classList.add("correct");
}


// STEP 4: Refresh the menu, progress bar, and Next button
function updateScreen() {
  var buttons = menu.children;
  for (var i = 0; i < buttons.length; i++) {
    var style = "";
    if (i === current) { style = "current "; }
    if (results[i] !== undefined) { style = style + "answered"; }
    buttons[i].className = style;
  }

  var howManyAnswered = Object.keys(results).length;
  progressFill.style.width = (howManyAnswered / principles.length * 100) + "%";

  prevButton.disabled = (current <= 0);

  if (current === principles.length - 1) {
    nextButton.textContent = "See score";
  } else {
    nextButton.textContent = "Next";
  }
}


// STEP 5: The score screen at the end
function showScore() {
  current = -1;               // no principle is selected
  nav.style.display = "none"; // hide Previous/Next

  var score = 0;
  var listHtml = "";
  for (var i = 0; i < principles.length; i++) {
    var mark = "not answered";
    if (results[i] === true)  { mark = "✓ correct"; score = score + 1; }
    if (results[i] === false) { mark = "✗ missed"; }
    listHtml = listHtml + "<li><span>" + (i + 1) + ". " + principles[i].name + "</span><span>" + mark + "</span></li>";
  }

  var message = "Now apply them: redesign one of your own slides using all 12 principles.";
  if (Object.keys(results).length < principles.length) {
    message = "Some principles are not answered yet. Use the buttons above to finish them.";
  }

  card.innerHTML =
    '<div class="score-screen">' +
      '<h2>Your score</h2>' +
      '<p class="big-score">' + score + ' of ' + principles.length + '</p>' +
      '<p>' + message + '</p>' +
      '<ul class="score-list">' + listHtml + '</ul>' +
      '<button class="again-button" id="again-button">Take the quiz again</button>' +
    '</div>';

  document.getElementById("again-button").onclick = restartQuiz;
  updateScreen();
}


// STEP 6: Start over
function restartQuiz() {
  results = {};       // forget all the answers
  showPrinciple(0);   // go back to the first principle
  window.scrollTo(0, 0);
}


// Make the Previous and Next buttons work
prevButton.onclick = function () {
  if (current > 0) { showPrinciple(current - 1); }
};

nextButton.onclick = function () {
  if (current < principles.length - 1) {
    showPrinciple(current + 1);
  } else {
    showScore();
  }
};


// START THE QUIZ
buildMenu();
showPrinciple(0);
