// Simple multiple choice quiz for MyST's {anywidget} directive.
// You don't need to edit this file: set questions and answers in your page.

const CSS = `
  .quiz { border: 1px solid #8886; border-radius: 8px; padding: 1em; margin: 1em 0; }
  .question { font-weight: 600; margin: 0 0 0.75em; }
  button { display: block; width: 100%; text-align: left; margin: 0.4em 0;
           padding: 0.6em 0.8em; font: inherit; color: inherit; background: transparent;
           border: 1px solid #8888; border-radius: 6px; cursor: pointer; }
  button:hover { background: #8882; }
  button.correct { border-color: #2e9e4f; background: #2e9e4f33; }
  button.wrong { border-color: #d64545; background: #d6454533; }
  .feedback { margin: 0.75em 0 0; min-height: 1.5em; }
`;

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function render({ model, el }) {
  const question = model.get('question');
  const options = model.get('options');
  const answer = Number(model.get('answer')); // 1 = first option
  const explanation = model.get('explanation') || '';

  const box = make('div', 'quiz');
  el.append(make('style', '', CSS), box);

  if (!question || !Array.isArray(options) || !(answer >= 1 && answer <= options.length)) {
    box.textContent = 'Quiz setup error: check "question", "options" and "answer".';
    return;
  }

  const feedback = make('p', 'feedback');
  feedback.setAttribute('aria-live', 'polite');
  box.append(make('p', 'question', question));

  const buttons = options.map((option, i) => {
    const button = make('button', '', option);
    button.type = 'button';
    button.addEventListener('click', () => {
      buttons.forEach((b) => (b.className = ''));
      const isCorrect = i + 1 === answer;
      button.className = isCorrect ? 'correct' : 'wrong';
      feedback.textContent = isCorrect
        ? `✓ Correct! ${explanation}`
        : '✗ Not quite, try again.';
    });
    box.append(button);
    return button;
  });

  box.append(feedback);
}

export default { render };
