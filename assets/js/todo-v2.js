// onemli not
// CORS dediğimiz bir güvenlik protokolü var. Bu protokol normalde client üzerinden, backend servislerine erişim olmasını engeller
// yani backend servisini geliştiren kişi, eğer siz frontend tarafından servise erişecekseniz CORS ayarları yapmak zorundadır
// Cross-Origin Resource Sharing

// dummyjson da bu ayar yapılmış durumda yani test ederken sorun yok

// https://dummyjson.com/todos?delay=5000

const todoList = document.querySelector('#todoList');
const todoForm = document.querySelector('#todoForm');
const taskInput = document.querySelector('#taskInput');
const todoUpdateDialog = document.querySelector('#todoUpdateDialog');
const todoUpdateForm = document.querySelector('#todoUpdateForm');
const taskUpdateInput = document.querySelector('#taskUpdateInput');
const dialogCancelBtn = document.querySelector('#dialogCancelBtn');
let todoUpdateId = 0;

let todos = [];

function bindTodoBtns() {
  document.querySelectorAll('#todoList input[type="checkbox"]')
    .forEach(x => 
      x.addEventListener('click', async () => {
        // 2 kez parent'a gitmek cok saglikli degil, gerekirse her bir elemente id vermek daha stabil cozum olur
        // const todoId = parseInt(x.parentElement.parentElement.dataset["id"]);
        const todoId = parseInt(x.dataset["id"]);
        // x.checked
        await fetch('http://127.0.0.1:5000/todos/' + todoId, {
          method: 'PUT', 
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            {
              isComplete: x.checked
            }
          )
        });

        todos.find(x => x.id === todoId).isComplete = x.checked;

        // tekrar render ihtiyaci olmamasinin sebebi, zaten islemi arayuzde yapmis olmamiz
        // renderTodos();

      })
    );

  document.querySelectorAll('#todoList .editBtn')
    .forEach(x => 
      x.addEventListener('click', () => {
        todoUpdateId = parseInt(x.dataset["id"]);
        taskUpdateInput.value = todos.find(x => x.id === todoUpdateId).task;
        todoUpdateDialog.showModal();
      })
    );

  document.querySelectorAll('#todoList .delBtn')
    .forEach(x => 
      x.addEventListener('click', async () => {
        if(!confirm('Emin misin?')) {
          return;
        }

        const todoId = parseInt(x.dataset["id"]);

        await fetch('http://127.0.0.1:5000/todos/' + todoId, { method: 'DELETE' });

        todos = todos.filter(x => x.id !== todoId);
        // alt. olarak silmek istedigim todonun hangi sirada oldugunu ogrenip splice ile silebilirim (meh...)

        renderTodos();
      })
    );
}

function renderTodos() {
  todoList.innerHTML = todos.map(x => `<li>
      <label><input data-id="${x.id}" type="checkbox" ${x.isComplete ? "checked" : ""}>${x.task}</label>
      <button data-id="${x.id}" class="editBtn">✏️</button>
      <button data-id="${x.id}" class="delBtn">❌</button>
    </li>`).join('');

  bindTodoBtns();
}

async function fetchTodos() {
  // fetch('https://dummyjson.com/todos')
  //   .then(res => res.json())
  //   .then(todoResult => renderTodos(todoResult.todos));

  // const req = await fetch('https://dummyjson.com/todos');
  // const todoRes = await req.json();
  const todoRes = await fetch('http://127.0.0.1:5000/todos').then(r => r.json());
  return todoRes;
}

function bindTodoFormEvents() {
  todoForm.addEventListener('submit', async e => {
    e.preventDefault();
    const task = taskInput.value.trim();

    // inverted if ile return yazimini arastirabilirsiniz
    if(task === '') { return; }

    const newTodo = await fetch('http://127.0.0.1:5000/todos', 
      { 
        method: 'POST', 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          {
            task: task
          }
        )
      }
    ).then(r => r.json());

    todos.push(newTodo);

    // formun icindeki verileri temizler
    todoForm.reset();

    renderTodos();
  });

  dialogCancelBtn.addEventListener('click', () => todoUpdateDialog.close());

  todoUpdateForm.addEventListener('submit', async () => {
    // method dialog oldugu icin e.preventDefault dememe gerek kalmiyor
    const task = taskUpdateInput.value.trim();

    if(task === '') { return; }

    const updatedTodo = await fetch('http://127.0.0.1:5000/todos/' + todoUpdateId, 
      { 
        method: 'PUT', 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          {
            task: task
          }
        )
      }
    ).then(r => r.json());

    todos.find(x => x.id === todoUpdateId).task = task;

    // formun icindeki verileri temizler
    todoUpdateForm.reset();

    renderTodos();

  });
}

async function init() {
  bindTodoFormEvents();
  todos = await fetchTodos();
  renderTodos();
}

init();