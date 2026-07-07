import React,{useState} from 'react'
import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import authService from '../appwrite/auth'
import { useDispatch } from 'react-redux'
import {Link} from 'react-router-dom'
import {Button,Input,Logo} from './index'
import { login as authLogin } from '../store/authSlice'

const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register,handleSubmit} = useForm()
    const [error,setError] = useState("")

    // here data is coming from useForm() which is an object with email and password
    // and we are passing it to authService.login()
    // bro we are passing function to handle submit
    // and handle submit is calling login function with data
    // and login function is calling authService.login with data
    // HOW LOGIN RECEICE DATA FROM HANDLE SUBMIT
    const login = async(data) =>{
        setError("")
        try {
            const session = await authService.login(data)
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
    className="flex items-center justify-center w-full p-6"
    >
        <div className=" mx-auto w-full max-w-md bg-gray-100 rounded-xl p-10 border border-gray-200">
            <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[100px]">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-2xl font-bold leading-tight">
                Login to your account
            </h2>
            <p className="mt-2 text-center text-base text-black/60">
                Don't have any account?
                <Link to="/signup"
                className='font-medium text-primary transition-all duration-200 hover:underline'
                >Sign Up</Link>
            </p>
            {error && <p className="text-red-500 text-center mt-8">{error}</p>}
            <form onSubmit={handleSubmit(login)} className='mt-8'>
                <div className="space-y-5">
                    <Input
                    label="Email : "
                    placeholder="Enter your email"
                    type="email"
                    {...register("email", {
                        required: true,
                        validate: {
                            matchPatern: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "Email address must be valid"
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
                            matchPatern: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "Password must be valid"
                        }
                    })}
                    />
                    <Button type="submit" className="w-full">
                        Login
                    </Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login