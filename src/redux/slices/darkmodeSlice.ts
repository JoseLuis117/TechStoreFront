import { createSlice } from '@reduxjs/toolkit'

export interface CounterState {
    isDarkMode:boolean
}

const initialState: CounterState = {
    isDarkMode:JSON.parse(localStorage.getItem('darkmode')!)
}

export const darkModeSlice = createSlice({
    name: 'darkmode',
    initialState,
    reducers: {
        toggelDark: (state) => {
            state.isDarkMode = !state.isDarkMode;
            localStorage.setItem('darkmode',JSON.stringify(state.isDarkMode));
        },
    },
})

// Action creators are generated for each case reducer function
export const { toggelDark } = darkModeSlice.actions

export default darkModeSlice.reducer