//find the elements(doc.queerysel then 1st brac id)

const container = document.querySelector(".container");
const todoForm = document.querySelector(".todo-form");
const todoInput = document.querySelector("#inputTodo");
const todoAddButton = document.querySelector("#addTodoButton");

//find todo id
const todoLists = document.getElementById("lists")

//message 
const message = document.getElementById ("message");


//show message function 
const showMessage = (text, status) => {
    message.textContent = text;
    message.classList.add(`bg-${status}`);
    setTimeout(()=> {
        message.textContent = "";
        message.classList.remove(`bg-${status}`);
    }, 1000)
}


//create todo function receive todo id, value


const createTodo = (todoId, todoValue) => {
    const todoElement = document.createElement("li");
    todoElement.id = todoId;
    todoElement.classList.add("li-style");
    todoElement. innerHTML = `
     <span> ${todoValue} </span>      
     <span> <button class="btn" id="deleteButton">  
      <i class="fa fa-trash">  </i> </button> </span>
    `;

    todoLists.appendChild(todoElement);

    const deleteButton = todoElement.querySelector("#deleteButton");
    deleteButton.addEventListener("click", deleteTodo);
};

// delete Todo
const deleteTodo = (event) => {
    const selectedTodo = event.target.closest("li");
        

    selectedTodo.remove();

    showMessage("todo is deleted","danger");
    
    
    let todos = getTodosFromLocalStorage();
    todos = todos.filter((todo) => todo.todoId != selectedTodo.id);
    
};



// get todos from local storage

const getTodosFromLocalStorage = () => {
    return localStorage.getItem("mytodos") ? JSON.       
    parse(localStorage.getItem("mytodos")) : []; 
}



// add TODO FUNCTION

const addTodo = (event) => {
    event.preventDefault();

    const todoValue = todoInput.value;
    console.log(todoInput.value);




    //unique id generation
    const todoId = Date.now().toString();
    //create toDo
    createTodo (todoId, todoValue);
    //show message method
    showMessage("to is added", "success");
     


    //add todo to localstoage section//
    const todos = getTodosFromLocalStorage();
    todos.push({todoId, todoValue})                              //push on array//
    localStorage.setItem("mytodos", JSON.stringify(todos));      //put array on localstorage//
    
    todoInput.value="";
};

//load todos
const loadTodos = () => {
    const todos = getTodosFromLocalStorage();
    todos.map((todo) => createTodo(todo.todoId, todo.todoValue))
};

// addingListers, if click submit then we can find

todoForm.addEventListener("submit", addTodo);
window.addEventListener("DOMContentLoaded", loadTodos);


