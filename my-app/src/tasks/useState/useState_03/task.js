import { useState } from "react"

/*Создай компонент, который отображает число, которое может быть только 0 → 1 → 2 → 0 → … по кругу при каждом клике на кнопку. */
function Number(){
    const [count,setCount] = useState(0)
    const increment = () => setCount((count + 1) % 3)
    return(
        <div>
            <p>Счетчик {count}</p>
            <button onClick={increment}>+1</button>
        </div>
    )
}