import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { BrowserRouter } from 'react-router-dom'


// strict mode - development mode me render ko double render karta hai to check for side effects
// provider - redux store ko access karne ke liye
// browser router - react router ko access karne ke liye
// createRoot - react ko DOM me render karne ke liye
// store - redux store ko access karne ke liye


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
