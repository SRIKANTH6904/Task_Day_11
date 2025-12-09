
const Task_2=()=>{
    const box=true
    return(
        <>
       {box? <div className="bg-green-400 h-50 w-50 rounded  display-flex justify-items-center m-30" >
        
            <div><h3>This is box</h3></div>
        </div> :""}
        </>
    )
}
export default Task_2;