const input = document.getElementById('domain-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('domain-list');

let domains = [];

browser.storage.sync.get({ domains: [] }).then((data) => {
  domains = data.domains;
  render();
});

addBtn.addEventListener('click', add);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') add();
});

function add() {
  const raw = input.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!raw || domains.includes(raw)) return;
  domains.push(raw);
  save();
  input.value = '';
  input.focus();
}

function remove(domain) {
  domains = domains.filter(d => d !== domain);
  save();
}

function save() {
  browser.storage.sync.set({ domains }).then(render);
}

function render() {
  list.innerHTML = '';
  domains.forEach(domain => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = domain;
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.addEventListener('click', () => remove(domain));
    li.append(span, btn);
    list.appendChild(li);
  });
}
