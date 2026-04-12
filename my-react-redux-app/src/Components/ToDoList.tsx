import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { addTodo, removeTodo } from "../features/todos/todoAction";
import { useState } from "react";

const TodoList: React.FC = () =>{
    const [todoText, setTodoText] = useState("");
    const dispatch: AppDispatch = useDispatch();

    const todos = useSelector((state: RootState) => state.todos)

    const emojiMap: { [key: string]: string } = {    hamburguesa: '🍔',    pizza: '🍕',    sushi: '🍣',    sandia: '🍉',    manzana: '🍎',    limon: '🍋',    tomate: '🍅',    pepino: '🥒',    zanahoria: '🥕',    pimiento: '🌶️',    berenjena: '🍆',    uva: '🍇',    fresa: '🍓',    kiwi: '🥝',    piña: '🍍',    naranja: '🍊',    pera: '🍐',    melón: '🍈',    aguacate: '🥑',    cebolla: '🧅',    ajo: '🧄',    batata: '🍠',    maíz: '🌽',    brócoli: '🥦',    coliflor: '🥬',    champiñón: '🍄'}
    
    const handleAddTodo = () => {
        const mappedText = emojiMap[todoText.toLowerCase()] || todoText;
        if(mappedText.trim()){
            dispatch(addTodo(mappedText));
            setTodoText("");
        }
        
       
    }
    const handleRemoveTodo = (id: number) => {
        dispatch(removeTodo(id));
    }

    return (
        <div>
            <em>
                Made With Redux Toolkit
            </em>
            <h1>Emoji Todo List</h1>
            <input type="text"
            value={todoText}
            onChange={(e)=> setTodoText(e.target.value)}
            onKeyDown={(e) => {
                if(e.key==="Enter"){
                    handleAddTodo();
                }
            }}
            placeholder="Add a new To Do"
            />
            <ul>
                {
                    todos.map((todo) => (
                        <li key = {todo.id} onClick={() => handleRemoveTodo(todo.id)}>{todo.text}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default TodoList;