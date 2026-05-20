import { useState } from "react"
import CounterApp from "./CounterApp.jsx"
import TodoListApp from "./TodoListApp.jsx"

function ButtonPageApp( {setPage} ) {
    return (
        <>
            <h1>App 목록</h1>
            <ul>
                <li><button
                    style={{width: "200px", height: "200px", fontSize: "1.5rem"}}
                    onClick={() => setPage("counterapp")}
                >🔢 CounterApp</button></li>
                <li><button
                    style={{width: "200px", height: "200px", fontSize: "1.5rem"}}
                    onClick={() => setPage("todolistapp")}
                >📝 TodoListApp</button></li>
            </ul>
        </>
    )
}

export default function HomeApp() {
    const [page, setPage] = useState("home")
    return (
        <>
            {/* page가 home이면 <ButtonPageApp /> */}
            {page === "home" && <ButtonPageApp setPage={setPage}/>}

            {/* page가 home이 아니면, home으로 가는 버튼 만들자*/}
            {page !== "home" &&
             <button 
             style={{
                position: "fixed",
                left: "10px",
                bottom: "10px",
                cursor: "pointer",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "##eee",
                padding: "6px"
             }}
             onClick={() => setPage("home")}>
                🏠 Home
             </button>}

            {/* page가 counterapp이면 <CounterApp /> */}
            {page === "counterapp" && <CounterApp />}

            {/* page가 todolistapp이면 <TodoListApp /> */}
            {page === "todolist" && <TodoListApp />}
        </>
    )
}