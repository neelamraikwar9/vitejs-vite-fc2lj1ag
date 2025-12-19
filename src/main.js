import { createStore } from 'redux';
import todosReducer from './todosReducer';
import { addTodo, removeTodo } from './actions'  // we used these action creaters. 

// const store = createStore(todosReducer, window.__REDUX_DEVTOOLS_EXTENSTION__ && window__REDUX_DEVTOOLS_EXTENTIONS__()); 

const store= createStore(todosReducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

store.subscribe(() => {
  console.log(store.getState())
  updateTodoList();
})


const todoInput = document.querySelector("#todoInput");
const addTodos = document.querySelector("#addTodo");
const todoList = document.querySelector("#todoList");

const addTodoHandler = () => {
  const todoValue = todoInput.value

  if(todoValue){
    // store.dispatch({ type: "ADD_TODO", payload: todoValue }); // here will pass the action creator function instead of this type and payload because in the action creator fun we already have these objects. 

    store.dispatch(addTodo(todoValue)); // we r passng todoValue to the addTodo fun. 

  }
};

window.removeTodoHandler = (index) => {
  // store.dispatch({type: "REMOVE_TODO", payload: index})
  store.dispatch(removeTodo(index));
}

addTodos.addEventListener("click", addTodoHandler);

const updateTodoList = () => {
  const state = store.getState();
  todoList.innerHTML = state.todos.map((todo, index) => { 
    return `<li>${todo} <button onClick="removeTodoHandler(${index})">Remove</button></li>`}).join(""); //this is not able to read the fun for that for that we are assigning our fun to winow. now it will access the fun easily. 
};
updateTodoList();