// modern kutuphane tooling vb kullanmiyorsak
// yazdigimiz js icin vanilla js diyoruz
// vanilla js yazarken yorum satiri eklediginizde
// turkce karakter kullanmamaya calisin
// birden bire bilgisayarinizda calisan kod, yayinda calismayabiliyor

// todo obje template'i
// const todo = {
//   id: 1,
//   task: 'id neydi iyice anla',
//   isComplete: false
// }

// todos = yapilacak isler
let todos = [];
if(localStorage.getItem('todos') !== null) {
  todos = JSON.parse(localStorage.todos);

  // for dongusu ile yapabilecegimiz bir islemin
  // kisa kodu
  // todoList.innerHTML = todos.map(x => `<li>${x}</li>`).join('');

  for (const todo of todos) {
    todoList.innerHTML += `<li><label><input type='checkbox'>${todo.task}</label></li>`;
  }
}

// elementi yakalama yontemleri
// document.getElementById('taskInput')
// document.querySelector('#taskInput')

// eger bir elemente id verdiysek, 
// bu element js'de dogrudan erisilebilir oluyor
// fakat modern js yapisi yani moduller kullanirsak bu calismaz

// fonksiyon isimleri her zaman fiil olmalidir
// her fonksiyon tek bir is yapmalidir
// getTodoVal -> get todo value -> todo'nun degerini getir/al
// eger fonksiyon bize bir sey donmuyor fakat yine de islem yapiyorsa
// bu tip fonksiyonlara void denir
function getTodoVal() {
  // console.log(taskInput.value);
  return taskInput.value;
}

// haftaya Ela sunum - http status kodları ve methodları

// js string ve dizi methodları - sık kullanılanlarını İrem sunum

// append = ekle
function appendTodo(e) {
  e.preventDefault();

  // todoList.innerHTML = '<li>' + taskInput.value + '</li>';
  const todoVal = taskInput.value.trim();
  if(todoVal !== '') {
    // todos dizisine ekle
    todos.push({
      id: crypto.randomUUID(),
      task: todoVal,
      isComplete: false,
    });
    localStorage.todos = JSON.stringify(todos);

    // dom uzerinde sayfaya ekle
    todoList.innerHTML += `<li><label><input type='checkbox'>${todoVal}</label></li>`;

    // burada dogrudan input alanini modifiye ediyorum
    // yani todoVal degiskenini degistirmem ise yaramaz
    // zaten constant yani degistiremem de
    taskInput.value = '';
  }
}

const todoForm = document.querySelector('#todoForm');
todoForm.addEventListener('submit', appendTodo);

// prevent = engellemek, onune gecmek
// default = on tanimli davranis
// preventDefault()

// js'de bir fonksiyonu cagirmak icin
// fonksiyon adini yazip sonuna () ekleriz
// ama bu fonksiyonu farkli bir komutun daha sonra kendi istediginde
// calistirabilmesi icin sadece fonksiyon adini yazariz


const googleLink = document.getElementById('googleLink');
// event -> e
// event = olay
// bir event listener ekledigimizde, cagrilan fonksiyona
// mutlaka event parametresi de kendiliginden gonderilir
googleLink.addEventListener('click', function(event) {
  event.preventDefault();
});

// string ifadeleri programatik olarak kullanabilmek icin
// farkli veri turune donusturmeye parse etmek diyoruz
// '["eklenen","hatırlanıyor"]'
// JSON.parse ve JSON.stringify

// arrow function
// strict eşitlik

// value type - ref type
// primitive variables - ilkel degiskenler
// objeler

// let name = 5;
// let otherName = name; // Orhan
// name = 8;

// console.log(name);
// console.log(otherName);

// js icinde diziler ve objeler referans tipidir
let names = ['Orhan', 'Furkan']; // 0x0001
// ... spread operatoru
// js icinde dizinin veya objenin deger haline gelmesini saglar
let otherNames = [...names]; // 0x0001
names[1] = 'Kıvanç';
otherNames.push('Furkan');

// console.log(names);
// console.log(otherNames);

const students = ['Sena', 'İrem']; // 0x0001
const otherStudents = ['Sena', 'İrem']; // 0x0002

// console.log(students === otherStudents)

// dongunun her bir islemine iterasyon - iteration
const numbers = [1, 2, 3, 4, 5];
numbers[0] = 10;
numbers.unshift(1);
// console.log(numbers);
// js de value type ve reference type

// function checkNumbers(number) {
//   return number > 2;
// }

// const filteredNumbers = numbers.filter(checkNumbers);

const filteredNumbers = numbers.filter(x => x > 2);

// console.log(filteredNumbers);

// arrow function
// => fat arrow

// this kelimesini kapsam olarak klasik fonksiyonlardan farkli algiliyor
// bir ust scope'u goruyor

// promise - söz
// success - başarılı
// fail - hata
// callback fn - tamamlandığımda çağırmam gereken fonksiyon
// eğer bir promise işlemini tamamlarsa işlem sonucunda ne yapmalı?

// promise -> pending -> fulfilled|rejected

// cache - önbellek

// xml - extensible markup language
// json - javascript object notation

// parse -> string olarak aldığımız bir değeri programatik olarak
// kullanılabilir hale getirmek -> bu işlem esnasında da tip dönüştürmek

// const todoList = [
//   {
//     "id": 1,
//     "task":"json öğret",
//     "isComplete": false
//   }
// ]

// '[{"id":1,"task":"deneme","isComplete":false},{"id":1,"task":"id nedir öğren","isComplete":false},{"id":"e1003087-6e27-43c6-9db4-44e0c8c8c92b","task":"deneme 2","isComplete":false}]'

// '[{ "id": 1, "task":"json öğret", "isComplete": false}]'

// todoList[0].id

