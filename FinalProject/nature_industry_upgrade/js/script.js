const description = document.getElementById('description');
const transformButton = document.getElementById('transformButton');
const resetButton = document.getElementById('resetButton');
const sceneCaption = document.getElementById('sceneCaption');
const progressSteps = [...document.querySelectorAll('.progress-step')];

const stages = [
  {
    className: 'stage-nature',
    description: 'A peaceful world of nature.',
    caption: 'A LIVING LANDSCAPE',
    button: 'BEGIN TRANSFORMATION'
  },
  {
    className: 'stage-transition',
    description: 'The landscape begins to change. Industry moves into the natural world.',
    caption: 'A WORLD IN TRANSITION',
    button: 'CONTINUE TRANSFORMATION'
  },
  {
    className: 'stage-industry',
    description: 'Industry has taken over. What remains of the natural world?',
    caption: 'INDUSTRY TAKES OVER',
    button: 'RESTORE NATURE'
  }
];

let currentStage = 0;

function showStage(index) {
  currentStage = index;
  document.body.classList.remove('stage-nature', 'stage-transition', 'stage-industry');
  document.body.classList.add(stages[index].className);
  description.textContent = stages[index].description;
  sceneCaption.textContent = stages[index].caption;
  transformButton.textContent = stages[index].button;
  progressSteps.forEach((step, stepIndex) => {
    step.classList.toggle('active', stepIndex <= index);
  });
}

transformButton.addEventListener('click', () => {
  // The last button press returns the scene to its original natural state.
  showStage(currentStage === 2 ? 0 : currentStage + 1);
});

resetButton.addEventListener('click', () => showStage(0));
