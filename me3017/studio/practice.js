(() => {
  const panel = document.getElementById("practice");
  const bank = window.me3017PracticeQuestions;
  if (!panel || !bank) return;

  const count = document.getElementById("practice-count");
  const questions = document.getElementById("practice-questions");
  const formsByLesson = new Map();

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function typeset(node) {
    window.renderMathInElement?.(node, {
      delimiters: [
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      trust: false
    });
  }

  function makeFigure(diagram) {
    const figure = element("figure", "practice-figure");
    for (const [left, path, right] of diagram.rows) {
      const row = element("div", "practice-figure-row");
      row.append(element("span", "", left), element("span", "practice-figure-path", path), element("span", "", right));
      figure.append(row);
    }
    figure.append(element("figcaption", "", diagram.caption));
    return figure;
  }

  function makeAnswer(question) {
    if (question.options) {
      const choices = element("div", "practice-choices");
      for (const [index, option] of question.options.entries()) {
        const label = element("label", "practice-choice");
        const input = element("input");
        input.type = "radio";
        input.name = "answer";
        input.value = String(index);
        label.append(input, element("span", "", option.label));
        choices.append(label);
      }
      return choices;
    }

    const label = element("label", "practice-answer");
    const input = element("input");
    input.type = "text";
    input.name = "answer";
    input.autocomplete = "off";
    input.spellcheck = false;
    label.append(element("span", "", "Answer"), input, element("span", "", question.unit));
    return label;
  }

  function grade(question, response) {
    if (question.options) {
      if (response === null) return { message: "Choose an answer." };
      const index = Number(response);
      return { correct: index === question.answer, message: question.options[index].feedback };
    }

    let text = response.trim().replaceAll("−", "-");
    if (/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d*)?(?:e[+-]?\d+)?$/i.test(text)) text = text.replaceAll(",", "");
    const validNumber = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    const value = Number(text);
    if (!validNumber.test(text) || !Number.isFinite(value)) {
      return { message: "Enter a number in the units shown. Scientific notation such as 3e3 also works." };
    }

    const matches = expected => Math.abs(value - expected) <= question.tolerance;
    if (matches(question.answer)) return { correct: true, message: question.feedback };
    const mistake = question.mistakes?.find(item => matches(item.value));
    return { correct: false, message: mistake?.feedback ?? question.tryAgain };
  }

  function makeQuestion(question, index) {
    const form = element("form", "practice-question");
    const fieldset = element("fieldset");
    const prompt = element("legend", "", (index + 1) + ". " + question.prompt);
    fieldset.append(prompt);
    if (question.diagram) fieldset.append(makeFigure(question.diagram));
    fieldset.append(makeAnswer(question));

    const actions = element("div", "practice-actions");
    const checkButton = element("button", "", "Check answer");
    checkButton.type = "submit";
    const hintButton = element("button");
    hintButton.type = "button";
    actions.append(checkButton, hintButton);

    const feedback = element("p", "practice-feedback");
    feedback.setAttribute("aria-live", "polite");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const result = grade(question, new FormData(form).get("answer"));
      const prefix = result.correct === undefined ? "" : result.correct ? "Correct. " : "Try again. ";
      feedback.textContent = prefix + result.message;
      typeset(feedback);
      feedback.dataset.correct = String(result.correct === true);
    });

    const hints = element("ol", "practice-hints");
    hints.setAttribute("aria-live", "polite");
    let shown = 0;
    hintButton.textContent = "Show " + question.hints[0][0].toLowerCase() + " hint";
    hintButton.addEventListener("click", () => {
      const [title, text] = question.hints[shown];
      const hint = element("li");
      hint.append(element("strong", "", title + " "), document.createTextNode(text));
      typeset(hint);
      hints.append(hint);
      const next = question.hints[++shown];
      hintButton.textContent = next ? "Show " + next[0].toLowerCase() + " hint" : "All hints shown";
      hintButton.disabled = !next;
    });

    const solution = element("details", "practice-solution");
    solution.append(element("summary", "", "Worked solution"));
    for (const step of question.solution) solution.append(element("p", "", step));
    form.append(fieldset, actions, feedback, hints, solution);
    typeset(form);
    return form;
  }

  function show(number) {
    number = "E" + String(number).replace(/^E/i, "").padStart(2, "0");
    const lessonQuestions = bank[number];
    panel.hidden = !lessonQuestions?.length;
    if (panel.hidden) return;
    count.textContent = lessonQuestions.length === 1 ? "1 question" : lessonQuestions.length + " questions";
    if (!formsByLesson.has(number)) formsByLesson.set(number, lessonQuestions.map(makeQuestion));
    questions.replaceChildren(...formsByLesson.get(number));
  }

  window.me3017Practice = { show };
})();
