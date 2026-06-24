let taskdata = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const coloum = [todo, progress, done];
let drageditem = null;

function addtask(title, des, column) {
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${des}</p>
        <button>Delete</button>
    `;

    column.appendChild(div);

    div.addEventListener("drag", (e) => {
        drageditem = div;
    });

    const deletebtn = div.querySelector("button");
    deletebtn.addEventListener("click",()=>{
        div.remove();
        updatetaskcount();
    })

    return div;
}

function updatetaskcount() {
    coloum.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        taskdata[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector("h2").innerText,
            desc: t.querySelector("p").innerText,
        }));

        localStorage.setItem("tasks", JSON.stringify(taskdata));
        count.innerText = tasks.length;
    });
}

if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            addtask(task.title, task.desc, column);
        });
    }

    updatetaskcount();
}

const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        drageditem = task;
    });
});

function addDrageEventsOnColumn(coloumn) {
    coloumn.addEventListener("dragenter", (e) => {
        e.preventDefault();
        coloumn.classList.add("hover-over");
    });

    coloumn.addEventListener("dragleave", (e) => {
        e.preventDefault();
        coloumn.classList.remove("hover-over");
    });

    coloumn.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    coloumn.addEventListener("drop", (e) => {
        e.preventDefault();

        console.log("dropped", drageditem, coloumn);

        coloumn.appendChild(drageditem);
        coloumn.classList.remove("hover-over");

        updatetaskcount();

        coloum.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            count.innerText = tasks.length;
        });
    });
}

addDrageEventsOnColumn(todo);
addDrageEventsOnColumn(progress);
addDrageEventsOnColumn(done);

/* modal related logic */

const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".bg");
const addTaskButton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
});

addTaskButton.addEventListener("click", () => {
    const tasktitle = document.querySelector("#task-title-input").value;
    const taskDes = document.querySelector("#task-des-input").value;

    addtask(tasktitle, taskDes, todo);

    updatetaskcount();

    modal.classList.remove("active");
});