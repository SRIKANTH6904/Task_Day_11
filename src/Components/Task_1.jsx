const Task_1= ()=>{

    const Name ="srikanth"
    const Age =22
    const City ="chennai"
    const Job ="MERN"
    const twist =false
 
    return(
        <>
       <div>
        <div>
            <h3>In {City} the city of , there lived a{Age}-year-old {Job}  {Name} .  worked as a Backend Developer at a software company and spent most of his time solving database issues and writing clean code.One day, his company arranged a small team-building workshop. Rahul didn’t want to go because he preferred coding over events. But his manager insisted, so he joined.
            </h3>
            <h3>uring the workshop, Rahul met Priya Nair, a 25-year-old UI/UX Designer who had joined the company recently. She was friendly and always smiling.When the activity started, the trainer announced,"Rahul and Priya will work together on the project challenge!"</h3>
        {twist&&<h2>"Yes, I think this was just the beginning."</h2>}

        </div>
       </div>

        </>
    )
}

export default Task_1;