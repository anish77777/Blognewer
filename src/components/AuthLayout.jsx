// protected layout

import React,{ useEffect, useState} from 'react'
import { useSelector } from 'react-redux'
import {useNavigate} from 'react-router-dom'
 
const Protected = ({children, authentication = true}) => {
    const navigate = useNavigate()
    const authStatus = useSelector((state) => state.auth.status)
    const [loader,setLoader] = useState(true)

    useEffect(() => {
        // if (authStatus === true){
        //  navigate("/")}
         //}else if(!authentication && authStatus !== authentication){
          //navigate("/login")
         // }
      
        if(authentication && authStatus !== authentication){
          // This condn is for dashboard and other protected pages
            // CONDITION: page requires login (authentication=true) BUT user is not logged in (authStatus=false)
            // authentication=true  → this is a protected page (e.g. dashboard, add post, edit post)
            // authStatus=false     → user is NOT logged in
            // authStatus !== authentication → false !== true → condition is TRUE
            // ACTION: redirect the unauthenticated user to the login page
            navigate("/login")
        }else if(!authentication && authStatus !== authentication){
            // This condn is for login and signup pages
            // CONDITION: page requires being logged OUT (authentication=false) AND user is NOT logged in (authStatus=false)
            // !authentication=true → this is a public page (e.g. /login, /signup)
            // authStatus=false     → user is NOT logged in
            // authStatus !== authentication → false !== false → condition is TRUE
             //so this condition catches NOT-logged-in users on public pages (not logged-in users on login page)
            // for home page → authentication=true and authStatus=false → condition 1 fires → redirects back to /login ✅
            navigate("/") // accidentally works via redirect chain: / → /login
        }
        setLoader(false)
    }, [authStatus, navigate, authentication])
    
  return (
    loader ? <> Loading ... </> : <>
    {children}
    </>
  )
}

export default Protected