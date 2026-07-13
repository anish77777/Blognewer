import React, { useId } from 'react'

const Select = ({ options, label, className = "", ...props }, ref) => {
    const id = useId()
    return (
        <div className='w-full'>
            {label && <label
                htmlFor={id}
                className='inline-block mb-1 pl-1 text-gray-700'>
                {label}
            </label>}
            <select
                {...props}
                id={id}
                ref={ref}
                className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}>
                {options?.map((option) => {
                    const val = typeof option === "object" ? option.value : option;
                    const label = typeof option === "object" ? option.label : option;
                    return (
                        <option key={val} value={val}>
                            {label}
                        </option>
                    )
                })}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)