import { Container, Typography } from '@mui/material'
import React from 'react'
import AddHabitForm from './component/add-habit-fomr'
import HabitList from './component/HabitList'
import HabitStats from './component/habit-stats'

const App = () => {
  return (
    <div>
      <Container maxWidth='md'>
<Typography component='h1' variant='h2' align='center'>
  Habit Tracker
</Typography>
<AddHabitForm/>
<HabitList/>
<HabitStats/>
      </Container>
    </div>
  )
}

export default App