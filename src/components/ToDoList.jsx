import ToDoListButton from "./ToDoListButton"
function ToDoList(props) {
    props.tasks.sort((a, b) => b.id - a.id); //untuk mengurutkan id dari kecil ke besar agar yang terbaru paling teratas

    return (
        <div className="wrapper">
            <ul>
                {
                    props.tasks.map((item)=>{
                        let radioCompleted = '';
                        let classCompleted = '';
                        if(item.completed == false){
                            radioCompleted = '◻️';
                        }else{
                            radioCompleted = '✅';
                            classCompleted = 'strike';
                        }
                        return (
                            <li key={item.id}>
                                <div className='left'><button onClick={() => props.setCompleted(item.id)}>{radioCompleted}</button></div>
                                <div className={`center ${classCompleted}`}>{item.task}</div>
                                <div className='right'>
                                    <ToDoListButton id={item.id} tasks={props.tasks} move={props.move} deleteTask={props.deleteTask}/>
                                </div>
                            </li>
                        )
                    })
                }
            </ul>
    </div>
    )
    }

    export default ToDoList