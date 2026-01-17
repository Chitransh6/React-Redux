import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../Feature/Counter/CounterSlice'

export default configureStore({
  reducer: { counter: counterReducer,},
})