import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth } from '../../config/firebase'
import { notification } from 'antd'

const Signup = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [message, contextHolder] = notification.useNotification()

    const handleSignUp = async (e: FormEvent) => {
        e.preventDefault()
        await createUserWithEmailAndPassword(auth, email, password)
            .then((userCred) => {
                if(userCred.user){
                    message.success({
                        message:"Signed up successfully"
                    })
                    setTimeout(()=>{
                        navigate('/login')
                    }, 500)
                }
            })
            .catch((error)=>{
                message.error({
                    message:error.message
                })
            })
    }
    return (
        <div className="absolute top-10 flex items-center justify-center w-full mx-auto">
            {contextHolder}
            <main className="w-[480px]">
                <section className="mb-8 flex space-x-2 items-center">
                    <h1 className="text-white text-3xl font-semibold">WELCOME👋</h1>
                </section>
                <form className="flex flex-col space-y-4 bg-[#1e1f2ddc] px-4 py-8 rounded-lg shadow-2xl" onSubmit={handleSignUp}>
                    {/* <div>
                        <label htmlFor="username" className="text-gray-300">Username</label>
                        <input type="username" placeholder="JohnDoe" name="email" className="bg-[#25273C] placeholder:text-gray-500 px-3 py-2 rounded-md flex justify-between items-center outline-none w-full text-white" />
                    </div> */}
                    <div>
                        <label htmlFor="email" className="text-gray-300">Email Address</label>
                        <input type="email" required placeholder="johndoe@email.com..." name="email" onChange={(e)=>setEmail(e.target.value)} className="bg-[#25273C] placeholder:text-gray-500 px-3 py-2 rounded-md flex justify-between items-center outline-none w-full text-white" />
                    </div>


                    <div>
                        <label htmlFor="password" className="text-gray-300">Password</label>
                        <input type="password" required placeholder="********" name="password" onChange={(e)=>setPassword(e.target.value)} className="bg-[#25273C] placeholder:text-gray-500 px-3 py-2 rounded-md flex justify-between items-center outline-none w-full text-white" />
                    </div>

                    <div>
                        <input type="submit" value="Sign-Up" className="w-full text-center bg-[#25273C] py-2 mt-6 text-white rounded-md cursor-pointer hover:bg-transparent hover:border hover:border-gray-500 hover:transition-all duration-200" />
                    </div>

                    <div>
                        <p className="text-center text-sm underline text-purple-800 cursor-pointer hover:opacity-70 transition-all duration-200" onClick={() => navigate('/login')}>Already have an account?Login</p>
                    </div>
                </form>
            </main>
        </div>
    )
}

export default Signup