// here we will write all actions and payload. 


export const ADD_TODO = "todos/added"
export const REMOVE_TODO = "todos/remove"
// these are just variables that we are creating here.  // here we are importing them so we can use them outside these files. 

export const addTodo = (text) => ({
  type: ADD_TODO, 
  payload: text
}) //creating a fun which is known as action creator. 


export const removeTodo = ( index ) => ({
  type: REMOVE_TODO, 
  payload: index
})


