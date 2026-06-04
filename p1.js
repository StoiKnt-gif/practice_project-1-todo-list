console.log("hello world")

let btn = document.getElementById("addbtn")

btn.addEventListener("click",()=>{
    let tim = document.getElementById("time").value
    let tsk = document.getElementById("task").value

    addtodo(tim,tsk)
})

function addtodo(tim,tsk){
    let progress = document.querySelector(".container")

    progress.innerHTML +=`<div class="todo">
            <div class="time">
                ${tim} 
            </div>
            <div class="task">
                ${tsk}
            </div>
            <div class="check">
                <form>
                    <input type="checkbox" name="check" id="check">
                </form>
            </div>
        </div>
        <div class="spear"></div>`
}