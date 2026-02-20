// onemli not
// CORS dediğimiz bir güvenlik protokolü var. Bu protokol normalde client üzerinden, backend servislerine erişim olmasını engeller
// yani backend servisini geliştiren kişi, eğer siz frontend tarafından servise erişecekseniz CORS ayarları yapmak zorundadır
// Cross-Origin Resource Sharing

// dummyjson da bu ayar yapılmış durumda yani test ederken sorun yok

// https://dummyjson.com/todos?delay=5000

const todoList = document.querySelector('#todoList');
const todoForm = document.querySelector('#todoForm');
const taskInput = document.querySelector('#taskInput');

function renderTodos(todos) {
  todoList.innerHTML = todos.map(x => `<li>${x.task}</li>`).join('');
}

async function fetchTodos() {
  // fetch('https://dummyjson.com/todos')
  //   .then(res => res.json())
  //   .then(todoResult => renderTodos(todoResult.todos));

  // const req = await fetch('https://dummyjson.com/todos');
  // const todoRes = await req.json();

  const todoRes = await fetch('http://127.0.0.1:5000/todos').then(r => r.json());
  renderTodos(todoRes);
}

function bindTodoFormEvents() {
  todoForm.addEventListener('submit', async e => {
    e.preventDefault();
    const task = taskInput.value.trim();

    // inverted if ile return yazimini arastirabilirsiniz
    if(task === '') { return; }

    await fetch('http://127.0.0.1:5000/todos', 
      { 
        method: 'POST', 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          {
            task: task
          }
        )
      }
    );

    // formun icindeki verileri temizler
    todoForm.reset();

    fetchTodos();
  });
}

function init() {
  bindTodoFormEvents();
  fetchTodos();
}

init();