import { Route, Routes, useNavigate } from "react-router-dom"
import Header from "./components/Header"
import Login from "./components/auth/login"
import headerImg from "./assets/bg-desktop-dark.jpg"
import Signup from "./components/auth/Signup"
import { useEffect } from "react"
import {useSelector } from "react-redux"


function App() {

  
  const navigate = useNavigate()
  const state= useSelector((state:any)=> state.userDetais)

  // useEffect(() => {
  //   console.log('mounted')
  //   const checkIfSignedIn = async () => {
  //     await onAuthStateChanged(auth, (user) => {
  //       if (!user) {
  //         navigate('/login')
  //       }
  //     })
  //   }
  //   checkIfSignedIn()
  // }, [])


  // useEffect(()=>{
  //   if(state?.userId === undefined || state?.userId === ''){
  //     navigate('/login')
  //   }
  // }, [])

  return (
    <div className="font-sans relative ">
      <div className="min-h-screen bg-[#181824]">
        <img src={headerImg} className="w-full " />
      </div>
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Routes>

    </div>
  )
}

export default App
