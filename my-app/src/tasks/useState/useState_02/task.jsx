/*Создай компонент, который отображает число и две кнопки:

Кнопка +1 — увеличивает число на 1.

Кнопка -1 — уменьшает число на 1. */

import { useState } from "react"

function Click (){
    const [count, setCount] = useState(0)
    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)
    return(
        <div>
            <p>Счетчик: {count}</p>
            <button onClick={increment}>+1</button>
            <button onClick={decrement}>-1</button>
        </div>
    )
}