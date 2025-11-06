// Todo reducer file

import { createSlice ,nanoid } from "@reduxjs/toolkit";


const initialState = {
    todos : [{id : 1 , text : "Nextjs Learning"} ]
}

let todoSlice = createSlice({
    name : 'todo',
    initialState,
    reducers : {
        //* "Case Reducers": The functions we write inside the reducers object (like addTodo, removeTodo) are called "case reducers". 
        //* Each one only knows how to handle one specific action type.


        // addTodo case reducer
        addTodo : (state , action)=>{ // state = current state , action = action object send by dispatch function
            console.log("--- 1. INSIDE addTodo REDUCER ---");
            console.log("Payload received:", action.payload);
            const newTodo = {
              id:nanoid(),
              text: action.payload
            }
            state.todos.push(newTodo)
            
        },

        /// removeTodo case reducer
        removeTodo : (state , action)=>{
          state.todos = state.todos.filter((items)=> items.id != action.payload)
        }
    }
})

//! Must read


//! 2 Most important things here !

//? 1

//* 1 createSlice automatically generates one single/root reducer function for all case reducers called Slice Reducer (which can be acess todoSlice.reducer)

//* This main reducer *//

// Looks at the action.type of any action that is dispatched.

// Internally runs the correct case reducer (like addTodo) if the action type matches.

// Uses the Immer library, which is why you can write "mutating" logic (like state.push(action.payload)) safely.


export default todoSlice.reducer // we can import it like todoReducr in any file



//? 2

//* 2 createSlice Also Creates "Action Creators" When createSlice runs, it doesn't just make the reducer. It also looks at every case reducer you wrote
//* (like addTodo, removeTodo) and automatically creates a matching "action creator" function for each one.

//* It puts all these new functions inside the todoSlice.actions object.


//* -------------------------------------------

// This is what createSlice does for you automatically:

// todoSlice.actions = {

//   // This is an "action creator" function
//   addTodo: (payload) => {
//     return {
//       type: 'todos/addTodo', // It creates the type string for you!
//       payload: payload
//     }
//   },

//   removeTodo: (payload) => {
//     return {
//       type: 'todos/removeTodo',
//       payload: payload
//     }
//   }
//   // ...and so on for all your reducers
// }

 //* -------------------------------------------


//* What Do These Action Creators Do?

// An action creator function's only job is to create and return an action object.

// When you call addTodo({ id: 1, text: 'Test' })...

// ...it doesn't run your reducer logic.

// ...it just runs that simple function above and returns this object: { type: 'todos/addTodo', payload: { id: 1, text: 'Test' } }


export const {addTodo , removeTodo} = todoSlice.actions