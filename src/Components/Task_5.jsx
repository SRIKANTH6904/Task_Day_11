const Task_5=()=>{
    const signal="red"
    return(
        <>
        <button className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">{signal==="red"&&"Stop"}</button>
        <button className="px-6 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500 transition">{ signal==="Yellow"&&"Get Ready"}</button>
        <button className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">{ signal==="Green"&&"Go"}</button>
        </>
    )
}

export default Task_5;