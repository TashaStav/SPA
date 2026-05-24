(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      e.crossOrigin === `use-credentials`
        ? (t.credentials = `include`)
        : e.crossOrigin === `anonymous`
          ? (t.credentials = `omit`)
          : (t.credentials = `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = document.getElementById(`root`),
  t = { tasks: JSON.parse(localStorage.getItem(`tasks`)) || [] };
function n() {
  localStorage.setItem(`tasks`, JSON.stringify(t.tasks));
}
var r = () => {
  let e = location.pathname;
  ((e === `/` || e === `/index.html`) && i(),
    e === `/add` && o(),
    e === `/done` && c());
};
function i() {
  e.innerHTML = `<h1>Список задач</h1>`;
  let n = t.tasks.filter((e) => !e.completed);
  n.length === 0
    ? (e.innerHTML += `<p>Список задач пуст</p>`)
    : n.forEach((t) => {
        ((e.innerHTML += `<div class="task">`),
          t.completed
            ? (e.innerHTML += `<span class="completed"> ${t.text} </span>`)
            : (e.innerHTML += `<span> ${t.text} </span>`),
          t.completed ||
            (e.innerHTML += `<button onclick="completeTask(${t.id})"> Закрыть </button>`),
          (e.innerHTML += `</div>`));
      });
}
function a(e) {
  (t.tasks.forEach((t) => {
    t.id === e && (t.completed = !0);
  }),
    n(),
    r());
}
function o() {
  e.innerHTML = `
    <h1>Добавить задачу</h1>
    <input type="text" id="taskInput">
    <button onclick="addTask()">Добавить</button>
`;
}
function s() {
  let e = document.getElementById(`taskInput`),
    i = { id: Date.now(), text: e.value, completed: !1 };
  (t.tasks.push(i), n(), history.pushState(null, ``, `/`), r());
}
function c() {
  e.innerHTML = `<h1>Закрытые задачи</h1>`;
  let n = t.tasks.filter((e) => e.completed);
  n.length === 0
    ? (e.innerHTML += `<p>Закрытых задач нет</p>`)
    : n.forEach((t) => {
        e.innerHTML += `
            <div class="task">
            <span class="completed">
            ${t.text}
          </span>
        </div>
      `;
      });
}
(window.addEventListener(`load`, () => {
  r();
}),
  window.addEventListener(`popstate`, () => {
    r();
  }),
  window.addEventListener(`click`, (e) => {
    if (!e.target.matches(`a`)) return;
    e.preventDefault();
    let t = e.target.getAttribute(`href`);
    (history.pushState(null, ``, t), r());
  }),
  (window.addTask = s),
  (window.completeTask = a));
