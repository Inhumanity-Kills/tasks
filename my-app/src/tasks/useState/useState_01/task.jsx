// Создай компонент, который отображает число и кнопку. Каждый раз, когда нажимаешь кнопку, число увеличивается на 1.

import { useState } from "react"

function Button(){
    const [count, setCount] = useState(0)
    const handleClick = () => setCount(count + 1)
    return(
        <div>
            <p>Счетчик: <button onClick={handleClick}>{count}+ 1</button></p>
        </div>
    )
}
