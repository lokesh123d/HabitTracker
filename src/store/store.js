import { configureStore } from '@reduxjs/toolkit'

import habitReducer from './habit-slice'

export const store = configureStore({
  reducer: {
    habit: habitReducer,
  },
})

export default store