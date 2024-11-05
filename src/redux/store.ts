import { configureStore } from '@reduxjs/toolkit'
import darkmodeReduce from './slices/darkmodeSlice'
import cartReducer from './slices/cartSlice'
import customerReducer from './slices/customerSlice';
import driverReducer from './slices/driverSlice';
export const store = configureStore({
    reducer: {
        isDarkMode: darkmodeReduce,
        cartReducer: cartReducer,
        userReducer: customerReducer,
        driverReducer: driverReducer
    },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch