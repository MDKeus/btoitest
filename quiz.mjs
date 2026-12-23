// Multiple choice quiz for MyST {anywidget}. Set question/options/answer in the page.
// "answer" can be the correct option's text (word or sentence) or its number (1 = first).

// misschien opnieuw maken zonder AI volgens https://www.youtube.com/watch?v=_uGidH28tgA https://mystmd.org/guide/widgets 
// nu door Claude laten maken, chat kwijt, prompt: make a simple multiple choice quiz thing that I can put in the project files and easily call it and change the question and answers" binnen een chat waar ik al een vraag had gesteld over myst syntax

const CSS = `
.q{border:1px solid #8886;border-radius:8px;padding:1em;margin:-1em 0}
b{display:block;margin:0 0 .75em}
button{display:block;width:100%;text-align:left;margin:.4em 0;padding:.6em .8em;font:inherit;color:inherit;
background:none;border:1px solid #8888;border-radius:6px;cursor:pointer}
button:hover{background:#8882}.ok{border-color:#2e9e4f;background:#2e9e4f33}.no{border-color:#d64545;background:#d6454533}`;
const norm = (s) => String(s).trim().toLowerCase();
const h = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || '' });

function render({ model, el }) {
  const [question, options, answer, why = ''] = ['question', 'options', 'answer', 'explanation'].map((k) => model.get(k));
  const box = h('div', '', 'q');
  el.append(h('style', CSS), box);

  const byText = Array.isArray(options) ? options.findIndex((o) => norm(o) === norm(answer)) : -1;
  const right = byText >= 0 ? byText : Number(answer) - 1;
  if (!question || !options?.[right]) return void (box.textContent = 'Quiz error: "answer" must match one of the "options".');

  const msg = h('p');
  box.append(h('b', question));
  const btns = options.map((o, i) => {
    const b = h('button', o);
    b.onclick = () => {
      btns.forEach((x) => (x.className = ''));
      b.className = i === right ? 'ok' : 'no';
      msg.textContent = i === right ? `Klopt! ${why}` : 'Onjuist. Bekijk de hint.';
    };
    return b;
  });
  box.append(...btns, msg);
}
export default { render };
