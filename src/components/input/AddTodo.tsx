import { addDoc, collection } from "firebase/firestore"
import { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { auth, db } from "../../config/firebase"
import { onAuthStateChanged } from "firebase/auth"
import useNotification from "antd/es/notification/useNotification"
import useSelection from "antd/es/table/hooks/useSelection"
import { useSelector } from "react-redux"

const AddTodo = () => {
    const navigate = useNavigate()
    const [todoVal, setTodoVal] = useState<string>('')
    const [todoDone, setTodoDone] = useState<boolean>(false)
    const [message, contextHolder] = useNotification()
    const {useremail, userId} = useSelector((state:any) => state.userDetails)

    const todoCollection = collection(db, "todos")

    // const getUserEmail = ():string=>{
    //     return auth.currentUser?.email ?? 'No email Found'
    // }
    // const getUserId = ():string=>{
    //     return auth.currentUser?.uid ?? '0'
    // }

    console.log(useremail, userId)

    const handleAddTodo = async (e: FormEvent) => {
        e.preventDefault()

        try {
            await addDoc(todoCollection, {
                isChecked: todoDone,
                todo: todoVal,
                userId: userId
            })
            message.success({
                message: 'Todo added Successfully'
            })

        } catch (error:any) {
            message.error({
                message: error.message
            })
        }



    }
    return (
        <main className="w-[480px]">
            {contextHolder}
            <section className="mb-8 flex justify-between items-center">
                <h1 className="text-white text-3xl font-semibold">Hello, {useremail}</h1>
                <button className="text-xl cursor-pointer text-gray-400 hover:text-white" onClick={() => navigate('login')}>Login</button>
            </section>

            <form onSubmit={handleAddTodo}>
                <div className="bg-[#25273C] px-3 py-2 rounded-md flex justify-between items-center">
                    <div className="flex items-center space-x-4 min-w-[80%]">
                        <input type="checkbox" className="cursor-pointer w-5 h-5 outline-none rounded-full appearance-none checked:bg-[#A27BF5] checked:border border-2 border-gray-400 transition-all ease-in-out duration-300 checked:after:content-['✓'] after: text-white after:absolute after:px-0.5 after:font-extrabold after:text-sm after:text-center" checked={todoDone} onChange={(e) => setTodoDone(e.target.checked)} />
                        <input type="text" placeholder="Create a new todo...." className="w-full placeholder:text-[#5F6278] outline-none text-white" onChange={(e) => setTodoVal(e.target.value)} />
                    </div>

                    <div className="w-[15%]">
                        <button type="submit" className="text-white border px-3 border-gray-700 rounded-md cursor-pointer hover:bg-[#A27BF5] hover:transition-all duration-200">+Add</button>
                    </div>
                </div>
            </form>
        </main>
    )
}

export default AddTodo