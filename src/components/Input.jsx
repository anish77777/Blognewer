import React, { useId } from 'react'

const Input = React.forwardRef(
    function Input({ label, type = "text", className = "", ...props }, ref) {
        const id = useId()
        return (
            <div className='w-full'>
                {label && <label
                    htmlFor={id}
                    className='inline-block mb-1 pl-1 text-gray-700'>
                    {label}
                </label>}
                <input
                    type={type}
                    className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
                    ref={ref}
                    {...props}
                    id={id}
                />
            </div>
        )
    }
)



export default Input    
// forwardRef - ref ko maintain karta hai 
// useId - ek unique id create karta hai
// React.memo - component ko memoize karta hai
// refs ko parent se child me pass karne ke liye use hota hai
// aur fir child se parent me bhi pass karne ke liye use hota hai


// forwardRef is a higher-order component in React that allows a component to forward a ref attribute to a child component.
// It's useful when you need to access the DOM node of a child component from a parent component.
// React.forwardRef(function MyComponent(props, ref) { ... });
// useId - ek unique id create karta hai
// React.memo - component ko memoize karta hai