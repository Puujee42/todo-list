import { TodoCard } from "./TodoCard";

export function TodoList(props){
    const {selectedTab,todos} = props
    const fileteredTodoList = selectedTab === "All" ? todos : selectedTab === "Complete" ? todos.filter(val=>val.complete) : todos.filter(val=>!val.complete)
    return(
        <>
            {fileteredTodoList.map((todo,todoIndex)=>{
                return(
                    <TodoCard key={todoIndex} todoIndex = {todos.findIndex(val=>val.input === todo.input)} {...props} todo={todo} />
                )
            })}
        </>
    )
}