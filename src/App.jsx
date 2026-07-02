import authService from "./appwrite/auth";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { Footer, Header } from "./components";
import { login, logout } from "./store/authSlice";

const App = () => {

  const [loading, setLoading] = useState(true)
  useEffect(()=>{
authService.getCurrentUser().then((userData)=>{
  if(userData){
    dispatch(login(userData))
  }else{
    dispatch(logout())
  }
}).finally(()=>setLoading(false))}

  return (
    <div>App</div>
  )
}
export default App