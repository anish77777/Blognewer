import { configureStore } from "@reduxjs/toolkit";
import authReducer from './authSlice'
const store = configureStore({
    reducer: {
        auth: authReducer
        // useSelecto((state)=>{
        //  return state.auth.user  
        // })
        // meaning store can be like {
        // {  "auth": {
        //     "status": false,
        //     "userData": null
        //   },
        //   "posts": {
        //     "allPosts": [],
        //     "loading": false
        //   },
        //   "theme": {
        //     "mode": "dark"
        //   }
        // }
        //     }
        // )}
    }
})
// so to access store => state.auth.user =>
    // we need auth name in reducer key to access it 
export default store