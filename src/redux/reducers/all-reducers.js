// This is main reducer file where Each and every reducer that we define will be passed inside combineReducers with a key (of any name)


import { combineReducers } from "@reduxjs/toolkit"
import todoReducer from './todo-reducer'

let allReducers = combineReducers({
    todoState : todoReducer

})


export default allReducers