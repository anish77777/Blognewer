import React from 'react'

const Button = ({ children, type = "button", bgcolor = "linear-gradient(to right, #4f46e5, #8b5cf6)", textcolor = "text-white", className = "", ...props }) => {
    return (
        <button className={`px-4 py-2 rounded-full ${bgcolor} ${textcolor} ${className}`} {...props} type={type}>
            {children}
        </button>
    )
}

export default Button