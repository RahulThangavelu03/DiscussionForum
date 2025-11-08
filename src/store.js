import { configureStore } from '@reduxjs/toolkit'
import PostSlice from './Features/PostSlice'



 export const store=configureStore({

    reducer:{

posts:PostSlice

    }


})

