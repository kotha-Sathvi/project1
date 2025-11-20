// script.js — small, dependency-free to-do logic with localStorage
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const clearDoneBtn = document.getElementById('clear-done');
const clearAllBtn = document.getElementById('clear-all');
const stats = document.getElementById('stats');

let todos = [];

// Utilities
const save = ()=> localStorage.setItem('todos_v1', JSON.stringify(todos));
const load = ()=> JSON.parse(localStorage.getItem('todos_v1') || '[]');

function render(){
  list.innerHTML = '';
  todos.forEach((t, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (t.done ? ' completed' : '');
    // checkbox
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.addEventListener('change', ()=>{
      todos[idx].done = cb.checked;
      save();
      render();
    });
    li.appendChild(cb);
    // label
    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = t.text;
    // editing on double click
    label.addEventListener('dblclick', ()=>{
      const input = document.createElement('input');
      input.type = 'text';
      input.value = t.text;
      input.className = 'edit-input';
      input.addEventListener('keydown', (e)=>{
        if(e.key === 'Enter'){ finishEdit(); }
        if(e.key === 'Escape'){ render(); }
      });
      input.addEventListener('blur', finishEdit);
      function finishEdit(){
        const newVal = input.value.trim();
        if(newVal) todos[idx].text = newVal;
        save();
        render();
      }
      li.replaceChild(input, label);
      input.focus();
      input.select();
    });
    li.appendChild(label);
    // delete button
    const del = document.createElement('button');
    del.setAttribute('aria-label','Delete to-do');
    del.textContent = '✕';
    del.addEventListener('click', ()=>{
      todos.splice(idx,1);
      save();
      render();
    });
    li.appendChild(del);
    list.appendChild(li);
  });
  stats.textContent = `${todos.length} item${todos.length !== 1 ? 's' : ''} · ${todos.filter(t=>t.done).length} done`;
}

// events
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  todos.unshift({text, done:false});
  input.value = '';
  save();
  render();
});

clearDoneBtn.addEventListener('click', ()=>{
  todos = todos.filter(t=>!t.done);
  save();
  render();
});

clearAllBtn.addEventListener('click', ()=>{
  if(!confirm('Clear ALL to-dos?')) return;
  todos = [];
  save();
  render();
});

// init
todos = load();
render();
