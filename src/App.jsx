import authService from "./appwrite/auth";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { Footer, Header } from "./components";
import { login, logout } from "./store/authSlice";
import "./app.css"
import "./Index.css"

const App = () => {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])
return (
    !loading ? (
        <div className="min-h-screen flex flex-wrap justify-center bg-gray-600">
            <div className="w-full block bg">
                <Header />
                <main>
              sdajfkjdfk
                </main>
                <Footer />
            </div>

        </div>
    ): null
  )
}
export default App  