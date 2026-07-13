import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
// import { BrowserRouter } from 'react-router-dom'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './Pages/HomePage.jsx'
import Post from './Pages/Post.jsx'
import AddPost from './Pages/AddPost.jsx'
import EditPost from './Pages/EditPost.jsx'
import Allpost from './Pages/Allpost.jsx'
import { AuthLayout } from './components/index.js'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/login",
        element:(
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        ),
      },
      {
        path: "/signup",
        element: 
        <AuthLayout authentication={false}>
          <Signup />
        </AuthLayout>
        ,
      },
      {
        path: "/post/:slug",
        element: <Post />,
      },
      {
        path: "/add-post",
        element:
        <AuthLayout authentication={true}>
          <AddPost />
        </AuthLayout>
        ,
      },
      {
        path: "/edit-post/:slug",
        element:
        <AuthLayout authentication={true}>
          <EditPost />
        </AuthLayout>,
      },
      {
        path: "/all-posts",
        element:
        <AuthLayout authentication={true}>
          <Allpost />
        </AuthLayout>,
      },
    ],
  },
])
  

// strict mode - development mode me render ko double render karta hai to check for side effects
// provider - redux store ko access karne ke liye
// browser router - react router ko access karne ke liye
// createRoot - react ko DOM me render karne ke liye
// store - redux store ko access karne ke liye


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </Provider>
  </React.StrictMode>,
)
