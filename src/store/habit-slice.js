import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  habits: [],
  isLoading:false,
  error:null
};


export const fetchHabits =createAsyncThunk('habits/fetchHabits',async ()=>{
    const Mockhabit = await fetch('https://api.mockfly.dev/mocks/31c1567a-52f9-42a0-83fe-04774420904e/habit')
  return await Mockhabit.json();
    
})

const habitSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabit: (state, action) => {
      const newHabit = {
        id: Date.now().toString(),
        name: action.payload.name,
        frequency: action.payload.frequency,
        completedDates: [],
        createdAt: new Date().toISOString(),
      };

      state.habits.push(newHabit);
    },
    toggleHabit: (state, action) => {
      const habit = state.habits.find((h) => h.id == action.payload.id);
      if (habit) {
        const index = habit.completedDates.indexOf(action.payload.date);
        if (index > -1) {
          habit.completedDates.splice(index, 1);
        } else {
          habit.completedDates.push(action.payload.date);
        }
      }
    },
    removeHabit:(state,action)=>{
     state.habits  =  state.habits.filter((habit)=>{
        if(habit.id!=action.payload.id){
            return habit
        }
      })
    }
  },
  extraReducers:(builder)=>{
builder.addCase(fetchHabits.pending,(state)=>{
    state.isLoading=true;
})
.addCase(fetchHabits.fulfilled,(state,action)=>{
    state.isLoading =false;
    state.habits = action.payload;
})
.addCase(fetchHabits.rejected,(state,action)=>{
state.isLoading = false;
state.error = action.error.message || 'Failed to fetch Habits'
})
  }
});

export const { addHabit, toggleHabit ,removeHabit } = habitSlice.actions;
export default habitSlice.reducer;
