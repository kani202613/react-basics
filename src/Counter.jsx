import {useState} from "react";
function Counter(){
    const [count,setCount] = useState(0);

    return(
        <div className="box">
            <h1>Counter: {count}</h1>
            <button onClick={()=>setCount(count+1)}>+    </button>
            <button onClick={()=> count > 0 && setCount(count-1)}>-</button>
            <button onClick={()=>setCount(0)}>RESET</button>
        </div>
    );
}
export default Counter;
