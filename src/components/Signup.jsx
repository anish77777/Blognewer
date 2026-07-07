import React from 'react'
import {useState} from 'react'
import {useForm} from 'react-hook-form'
import {useNavigate} from 'react-router-dom'
import authService from '../appwrite/auth'
import {useDispatch} from 'react-redux'
import {Link} from 'react-router-dom'
import {Button,Input,Logo} from './index'
import { login as authLogin } from '../store/authSlice'

const Signup = () => {  
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register,handleSubmit} = useForm()
    const [error,setError] = useState("")

    const signup = async(data) =>{
        setError("")
        try {
            const session = await authService.createAccount(data)
            if(session){
                const userData = await authService.getCurrentUser()
                if(userData){
                    dispatch(authLogin(userData))
                }
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }
  return (
    <div 
    className='flex items-center justify-center w-full p-6'
    >
        <div
        className='mx-auto w-full max-w-md bg-gray-100 rounded-xl p-10 border border-gray-200'
        >
            <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[100px]">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-2xl font-bold leading-tight">
                Sign Up to your account
            </h2>
            <p className="mt-2 text-center text-base text-black/60">
                Already have an account?
                <Link to="/login"
                className='font-medium text-primary transition-all duration-200 hover:underline'
                >Login</Link>
            </p>
            {error && <p className="text-red-500 text-center mt-8">{error}</p>}
            <form onSubmit={handleSubmit(signup)} className='mt-8'>
                <div className="space-y-5">
                    <Input
                    label="Name : "
                    placeholder="Enter your name"
                    type="text"
                    {...register("name", {
                        required: true,
                        validate: {
                            matchPatern: (value) => /^[a-zA-Z ]+$/.test(value) || "Name must contain only letters and spaces"
                        }
                    })}
                    />
                    <Input
                    label="Email : "
                    placeholder="Enter your email"
                    type="email"
                    {...register("email", {
                        required: true,
                        validate: {
                            matchPatern: (value) => /^[a-zA-Z ]+$/.test(value) || "Name must contain only letters and spaces"
                        }
                    })}
                    />
                    <Input
                    label="Password : "
                    placeholder="Enter your password"
                    type="password"
                    {...register("password", {
                        required: true,
                        validate: {
                            matchPatern: (value) => /^[a-zA-Z ]+$/.test(value) || "Name must contain only letters and spaces"
                        }
                    })}
                    />
                    <Button type="submit" className="w-full">
                        Sign Up
                    </Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Signup