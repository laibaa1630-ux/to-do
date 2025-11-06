
function add(){
    const newTask =document.createElement ('li')
    const tasklist = document.getElementById ('tasklist')
    tasklist.appendChild(newTask)
    newTask.textContent = document.getElementById('inputTask').value
   document.getElementById('inputTask').value = " "

   deletetask(newTask)
}

function deletetask(newTask)
{
    const deletebtn = document.createElement('button') 
    deletebtn.textContent= "Delete"
    newTask.appendChild=('deletebtn')
    deletebtn.onclick = function(){
        newTask.remove()
    }

}
