import { notification } from "antd"
import { signInWithEmailAndPassword } from "firebase/auth"
import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { auth } from "../../config/firebase"
import { useDispatch } from "react-redux"
import { setUser } from "../../store/storeUserDetails"




const Login = () => {
    const navigate = useNavigate()

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [message, contextHolder] = notification.useNotification()
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const dispatch = useDispatch()

    const handleLogin = async(e:FormEvent)=>{
        e.preventDefault()
        try{
            setIsLoading(true)
             await signInWithEmailAndPassword(auth, email, password)
            .then((userCred)=>{
                if(userCred.user){
                    message.success({
                        message:'Logged In Successfully'
                    })
                    setIsLoading(false)
                    const d = dispatch(setUser({email: userCred.user.email, id: userCred.user.uid}))

                    console.log(d)
                    setTimeout(() => {
                        navigate('/')
                    }, 500);
                }else{
                    console.log("s")
                }
            })
            .catch((err)=>{
                message.error({
                    message: err.message
                })
                // setIsLoading(false)
            })
        }catch(err){
            message.error({
                message: 'An Error Occured'
            })
            
        }finally{
            setIsLoading(false)
        }
       
    }


    return (
        <div className="absolute top-10 flex items-center justify-center w-full mx-auto">
            {contextHolder}
            <main className="w-[480px]">
                <section className="mb-8 flex space-x-2 items-center">
                    
                    <h1 className="text-white text-3xl font-semibold">L  O  G  I  N</h1>
                </section>
                <form className="flex flex-col space-y-4 bg-[#1e1f2ddc] px-4 py-8 rounded-lg shadow-2xl" onSubmit={handleLogin}>
                    <div>
                        <label htmlFor="email" className="text-gray-300">Email Address</label>
                        <input type="email" placeholder="johndoe@email.com..." name="email" onChange={(e)=>setEmail(e.target.value)} className="bg-[#25273C] placeholder:text-gray-500 px-3 py-2 rounded-md flex justify-between items-center outline-none w-full text-white" />
                    </div>


                    <div>
                        <label htmlFor="password" className="text-gray-300">Password</label>
                        <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="********" name="password" className="bg-[#25273C] placeholder:text-gray-500 px-3 py-2 rounded-md flex justify-between items-center outline-none w-full text-white"/>
                    </div>

                    <div>
                        <input type="submit" value={isLoading? 'Loading...' : "Login" } className={`w-full text-center bg-[#25273C] py-2 mt-6 text-white rounded-md cursor-pointer hover:bg-transparent hover:border hover:border-gray-500 hover:transition-all duration-200 ${isLoading && "disabled:opacity-30"}`} disabled={isLoading}/>
                    </div>

                    <div>
                        <p className="text-center text-sm underline text-purple-800 cursor-pointer hover:opacity-70 transition-all duration-200" onClick={()=>navigate('/signup')}>Don't have an account? Sign-Up</p>
                    </div>
                </form>
            </main>
        </div>
    )
}

export default Login