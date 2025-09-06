import { collection, getDocs, where } from "firebase/firestore"
import { useEffect, useMemo, useState } from "react"
import { auth, db } from "../../config/firebase"

const DUMMY_DATA = [
    {
        isChecked: false,
        val: "Complete JS course",
    },
    {
        isChecked: true,
        val: "Read",
    },
    {
        isChecked: false,
        val: "10mins Meditation",
    },
    {
        isChecked: true,
        val: "Wash cloth",
    },
    {
        isChecked: false,
        val: "Sing",
    },
]


const ShowTodos = () => {

    const nav: string[] = ['all', 'active', 'completed']
    const [todoData, setTodoData] = useState<any[]>([])


    useEffect(() => {
        const getData = async () => {
            const querySnapshot = await getDocs(collection(db, "todos"), where('userId', '==', ))

            const todos: any[] = []
            querySnapshot.forEach((doc) => {
                console.log(doc)
                todos.push({...doc.data()})
            })

            setTodoData(todos)
        }
getData()
    }, [])

    console.log(todoData)

    const [toggle, setToggle] = useState<string>('all')

    const filteredData = useMemo(() => {
        switch (toggle) {
            case "active":
                return todoData.filter(each => each.isChecked === false)
                break;
            case "completed":
                return todoData.filter(each => each.isChecked === true)
                break;
            default:
                return todoData
        }
    }, [nav])


    return (
        <main className="bg-[#25273C] rounded-md flex flex-col space-y-0">
            {filteredData.length === 0 && <p className="text-center mt-5 text-[#a4a6ea]">No data...</p>}
            {filteredData.map((eachData) => (
                <div className="border-b-2 py-3 px-6 border-[#33354A] flex space-x-6" key={Math.random()*10}>
                    <input type="checkbox" className="cursor-pointer w-5 h-5 outline-none rounded-full appearance-none checked:bg-[#A27BF5] checked:border border-2 border-gray-400 transition-all ease-in-out duration-300 checked:after:content-['✓'] after: text-white after:absolute after:px-0.5 after:font-extrabold after:text-sm after:text-center" checked={eachData.isChecked} />
                    <p className={`text-gray-300 ${eachData.isChecked && ' line-through text-gray-600'}`}>{eachData.todo}</p>
                </div>

            ))}
            <div className="flex justify-between items-center px-6 text-[#494A67] text-[12px] font-bold py-3">
                <p>{filteredData.length} items left</p>
                <div className="flex space-x-4 items-center ">
                    {nav.map((eachNav) => (
                        <p className="cursor-pointer" onClick={() => setToggle(eachNav)}>{eachNav.slice(0, 1).toUpperCase() + eachNav.slice(1)}</p>
                    ))}
                </div>
                <div className="cursor-pointer">Clear Completed</div>
            </div>
        </main>
    )
}

export default ShowTodos