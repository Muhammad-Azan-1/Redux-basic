
//* This is the main store file where our all reducers will be stored inside configureStore method reducer key.

import { configureStore  } from "@reduxjs/toolkit";
import allReducers from "../reducers/all-reducers";

export const store  = configureStore({
    reducer : allReducers // Every reducer we define will be stored here

})