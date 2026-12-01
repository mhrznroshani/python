const tasks=[{
    id:1,
    title:"Learn javascript",
    details:"methods",
    category:"Study",//different lists
    priority: "High", //high,med,low
    completed:false,
    dueDate:"2026-12-05" //deadline 
},
{
    id:2,
    title:"gym",
    details:"biceps",
    category:"Extra",
    priority: "Medium", 
    completed:true,
    dueDate:"2026-12-04" 
    
},
{
    id:3,
    title:"Cleaning",
    details:"balcony and bedroom",
    category:"Today",
    priority: "High", 
    completed:true,
    dueDate:"2026-12-04" 
},
{id:4,
    title:"Learn Japanese",
    details:"chapter 9",
    category:"Study",
    priority: "Low", 
    completed:false,
    dueDate:"2026-12-06" },
{
    id:5,
    title:"Walking by the river",
    details:"@5pm",
    category:"Extra",
    priority: "Low", 
    completed:false,
    dueDate:"2026-12-07" 
},
{
    id:6,
    title:"Learn finance",
    details:"important terms",
    category:"Study",
    priority: "Medium", 
    completed:true,
    dueDate:"2026-12-07" 
},
{
    id:7,
    title:"Painting",
    details:"@8pm downtown",
    category:"Today",
    priority: "High", 
    completed:false,
    dueDate:"2026-12-05" 
},
{
    id:8,
    title:"make pasta for mom",
    details:"empty pantry",
    category:"Extra",
    priority: "Medium", 
    completed:true,
    dueDate:"2026-12-05" 
}
];
//alltasks
function displayTasks(){
    tasks.forEach(task=>{
       console.log(task.title);
})
}

//find completed task
function getCompletedTask(){
   return tasks.filter(task => task.completed);
}

//find highpriority tasks
function getHighPTask(){
    return tasks.filter(task=>task.priority==="High");
}

//count completed task
function countCompletedTask(){
    return tasks.filter(task=>task.completed).length;
}

//cmpletion percentage
function completionPercentage(){
    if (tasks.length === 0) return 0;
    const percentage =((countCompletedTask())/tasks.length)*100;
    return Math.round(percentage);
}

//adding new tasks
function addTask(title, category, priority, dueDate,details=""){
    const newTask={
        id:tasks.length+1,
        title: title,
        details:details,
        category: category,
        priority: priority,
        completed: false,
        dueDate: dueDate
    };
    tasks.push(newTask);
}

addTask("pizza party","Study","High","2026-12-05","addnewhome");
console.log(tasks);
