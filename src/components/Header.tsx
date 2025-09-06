
import AddTodo from "./input/AddTodo"
import ShowTodos from "./Show Todos/ShowTodos"

const Header = () => {

    return (
        <main className="absolute top-10 flex items-center justify-center w-full mx-auto">

            <div className="flex flex-col space-y-12">
                <AddTodo />
                <ShowTodos />
            </div>

        </main>
    )
}

export default Header