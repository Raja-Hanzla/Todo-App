// Local Storage items chek
let Tasks_section_All = document.querySelector('.Tasks-alltasks');
let Tasks_section_Active = document.querySelector('.Tasks-active');
let Tasks_section_Completed = document.querySelector('.Tasks-Completed');
let Tasks_section_Today = document.querySelector('.Tasks-Today');
if (!localStorage.getItem('AllTask')) {
    localStorage.setItem('AllTask', JSON.stringify([]));
    localStorage.setItem('ActiveTask', JSON.stringify([]));
    localStorage.setItem('CompletedTask', JSON.stringify([]));
    localStorage.setItem('TodayTask', JSON.stringify([]));
    EmptyState();
}


if (localStorage.length) {
    let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
    let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
    // Today tasks filter
    let todayDate = new Date().toISOString().split('T')[0];
    Todaytasks_Storage = Todaytasks_Storage.filter(task => task.CreationDate == todayDate);
    // Dom rendering
    Alltask_Storage.forEach(task => {
        const time = task.id;
        const status = task.done == true ? "done" : "active";
        const TaskValue = task.WorkTodo;
        const taskitem = document.createElement('tr');
        taskitem.classList.add('row-task');
        taskitem.setAttribute('data-id', time);
        taskitem.setAttribute('id', time);
        taskitem.setAttribute('data-status', `${status}`)
        taskitem.innerHTML = `
     <td class="done-active"><img src="Images/circle-svg.svg" alt="" class="active-svg"></td>
     <td class="task">${TaskValue}</td>
                                <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `

        Tasks_section_All.append(taskitem);
        if (status == "done") {
            taskitem.innerHTML = `
        <td class="done-active"><img src="Images/done-task-svg.svg" alt="" class="done-svg"></td>
        <td class="task">${TaskValue}</td>
        <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
        <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
        </td>
        `
            Tasks_section_Completed.append(taskitem.cloneNode(true));
        }
        else {
            Tasks_section_Active.append(taskitem.cloneNode(true));
        }
    });
    Todaytasks_Storage.forEach(task => {
        const time = task.id;
        const status = task.done == true ? "done" : "active";
        const TaskValue = task.WorkTodo;
        const taskitem = document.createElement('tr');
        taskitem.classList.add('row-task');
        taskitem.setAttribute('data-id', time);
        taskitem.setAttribute('id', time);
        taskitem.setAttribute('data-status', `${status}`);
        taskitem.innerHTML = `
     <td class="done-active"><img src="Images/circle-svg.svg" alt="" class="active-svg"></td>
     <td class="task">${TaskValue}</td>
                                <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `
        if (status == "done") {
            taskitem.innerHTML = `
        <td class="done-active"><img src="Images/done-task-svg.svg" alt="" class="done-svg"></td>
        <td class="task">${TaskValue}</td>
        <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
        <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
        </td>
        `
        }
        Tasks_section_Today.append(taskitem);

    })
    //  detect all taks and show corresponding length of items 
    detectTasks();
    EmptyState();

}
// ShowToast 

const ShowToast = (message) => {
    const ExistingToast = document.querySelector('.toast');
    if (ExistingToast) {
        ExistingToast.remove();
    }
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = message;
    document.body.append(toast)
    setTimeout(() => {
        document.querySelector('.toast').remove();
    }, 2000)

}

let addtaskbtn_Pc = document.querySelectorAll('.addtask-btn-pc');
let addtaskbtn_Mobile = document.querySelector('.addtask-btn-mobile');
let addtask_Area = document.querySelectorAll('.input-task');
let AddBtn = document.querySelectorAll('.add');

// Page switch
let alltasks = document.querySelector('.alltasks');
let activeTasks = document.querySelector('.active');
let completed = document.querySelector('.completed');
let today = document.querySelector('.today');
let Alltasks_tab = document.querySelector('.All-Task');
let Active_tasks_tab = document.querySelector('.Active-Task');
let Completed_tab = document.querySelector('.Completed-Task');
let Today_tab = document.querySelector('.Today-Task');
let active_tab = alltasks;
let Active_tab_Highlight = Alltasks_tab;
Active_tasks_tab.addEventListener('click', function () {
    if (addtaskbtn_Mobile.style.display === "none") {
        addtaskbtn_Mobile.style.display = "flex";
    }
    active_tab.style.display = "none";
    activeTasks.style.display = "block";
    Active_tab_Highlight.classList.remove('active-tab');
    Active_tab_Highlight = Active_tasks_tab;
    Active_tab_Highlight.classList.add('active-tab');
    active_tab = activeTasks;
    document.querySelectorAll('.input-task, .edit-task').forEach(el => el.style.display = 'none');
});
Completed_tab.addEventListener('click', function () {
    active_tab.style.display = "none";
    completed.style.display = "block";
    Active_tab_Highlight.classList.remove('active-tab');
    Active_tab_Highlight = Completed_tab;
    Active_tab_Highlight.classList.add('active-tab');
    active_tab = completed;
    document.querySelectorAll('.input-task, .edit-task').forEach(el => el.style.display = 'none');
    addtaskbtn_Mobile.style.display = "none";

});
Alltasks_tab.addEventListener('click', function () {
    if (addtaskbtn_Mobile.style.display === "none") {
        addtaskbtn_Mobile.style.display = "flex";
    }
    active_tab.style.display = "none";
    alltasks.style.display = "block";
    Active_tab_Highlight.classList.remove('active-tab');
    Active_tab_Highlight = Alltasks_tab;
    Active_tab_Highlight.classList.add('active-tab');
    active_tab = alltasks;
    document.querySelectorAll('.input-task, .edit-task').forEach(el => el.style.display = 'none');
});
Today_tab.addEventListener('click', function () {
    if (addtaskbtn_Mobile.style.display === "none") {
        addtaskbtn_Mobile.style.display = "flex";
    }
    active_tab.style.display = "none";
    today.style.display = "block";
    Active_tab_Highlight.classList.remove('active-tab');
    Active_tab_Highlight = Today_tab;
    Active_tab_Highlight.classList.add('active-tab');
    active_tab = today;
    document.querySelectorAll('.input-task, .edit-task').forEach(el => el.style.display = 'none');
});

addtaskbtn_Mobile.addEventListener('click', function () {
    active_tab.querySelector('.input-task').style.display = "flex";
})


// Add task click

addtaskbtn_Pc.forEach(btn =>
    btn.addEventListener('click', function (e) {
        const inputarea = e.target.closest('header').nextElementSibling;
        inputarea.style.display = "flex";
    })
)
// Enter key support
document.querySelectorAll('.input-work').forEach(input => {
    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') e.target.nextElementSibling.click();
    });
});

// Add Task button click 
AddBtn.forEach(btn =>
    btn.addEventListener('click', function (e) {
        AddTask(e);
    })
)
// Add task fucntion
const AddTask = (e) => {
    let TaskValue = e.target.previousElementSibling.value;
    if (!TaskValue) {
        ShowToast("No task typed");
        return;
    }
    if (TaskValue.length > 60) {
        ShowToast("Too long");
        return;
    }
    const AlreadyExists = Tasks_section_All.querySelectorAll('.task');
    let isDuplicate = false;
    AlreadyExists.forEach(Task => {
        const TextExist = Task.textContent;
        if (TextExist == TaskValue) {
            isDuplicate = true
        }
    }
    )
    if (isDuplicate === true) {
        ShowToast("Task already exists");
        return;
    }
    // Remove none heading if is 
    if (Tasks_section_All.querySelector('.emptystateheading')) {
        Tasks_section_All.querySelector('.emptystateheading').remove();

    }
    // Remove none heading if is 
    if (Tasks_section_Active.querySelector('.emptystateheading')) {
        Tasks_section_Active.querySelector('.emptystateheading').remove();

    } // Remove none heading if is 
    if (Tasks_section_Completed.querySelector('.emptystateheading')) {
        Tasks_section_Completed.querySelector('.emptystateheading').remove();

    } // Remove none heading if is 
    if (Tasks_section_Today.querySelector('.emptystateheading')) {
        Tasks_section_Today.querySelector('.emptystateheading').remove();

    }
    // setup input bar
    e.target.previousElementSibling.value = '';
    e.target.parentNode.style.display = "none";
    const today = new Date();
    const date = today.toISOString().split('T')[0];
    const time = today.getHours() + '.' + today.getMinutes() + '.' + today.getSeconds() + '.' + today.getMilliseconds();
    const task = {
        CreationDate: date,
        done: false,
        WorkTodo: TaskValue,
        id: time,
    }
    // Local storage

    let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
    let Activetask_Storage = JSON.parse(localStorage.getItem('ActiveTask')) || [];
    let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
    localStorage.removeItem('AllTask');
    localStorage.removeItem('ActiveTask');
    localStorage.removeItem('TodayTask');
    Alltask_Storage.push(task);
    Activetask_Storage.push(task);
    Todaytasks_Storage.push(task);
    localStorage.setItem('AllTask', JSON.stringify(Alltask_Storage));
    localStorage.setItem('ActiveTask', JSON.stringify(Activetask_Storage));
    localStorage.setItem('TodayTask', JSON.stringify(Todaytasks_Storage));

    // Dom manipulation

    const taskitem = document.createElement('tr');
    taskitem.classList.add('row-task');
    taskitem.setAttribute('data-id', time);
    taskitem.setAttribute('id', time);
    taskitem.setAttribute('data-status', 'active')
    taskitem.innerHTML = `
     <td class="done-active"><img src="Images/circle-svg.svg" alt="" class="active-svg"></td>
     <td class="task">${TaskValue}</td>
                                <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `

    Tasks_section_All.append(taskitem);
    Tasks_section_Today.append(taskitem.cloneNode(true));
    Tasks_section_Active.append(taskitem.cloneNode(true));

    //  detect all taks and show corresponding length of items 
    const LengthTasks_All = document.querySelectorAll('.Tasks-alltasks .row-task').length;
    const LengthTasks_Active = document.querySelectorAll('.Tasks-active .row-task').length;
    const LengthTasks_Today = document.querySelectorAll('.Tasks-Today .row-task').length;
    const Alltask_num = document.querySelector('.number-items-all');
    const Activetask_num = document.querySelector('.number-items-active');
    const Todaytask_num = document.querySelector('.number-items-today');
    Alltask_num.textContent = LengthTasks_All;
    Activetask_num.textContent = LengthTasks_Active;
    Todaytask_num.textContent = LengthTasks_Today;
    // Bottom logic
    const DoneTasksAll = document.querySelectorAll(`.Tasks-alltasks [data-status = "done"]`).length;
    const DoneTasksToday = document.querySelectorAll(`.Tasks-Today [data-status = "done"]`).length;
    const taskdoneAll_Bottom = document.querySelector('.tasks-r-c-alltasks');
    const taskdoneActive_Bottom = document.querySelector('.tasks-r-c-active');
    const taskdoneToday_Bottom = document.querySelector('.tasks-r-c-today');
    taskdoneAll_Bottom.querySelector('.total-tasks').textContent = LengthTasks_All + " tasks total";
    taskdoneAll_Bottom.querySelector('.done-tasks').textContent = DoneTasksAll + " completed";
    taskdoneActive_Bottom.querySelector('.total-tasks').textContent = LengthTasks_Active + " tasks total";
    taskdoneActive_Bottom.querySelector('.done-tasks').textContent = "0" + " completed";
    taskdoneToday_Bottom.querySelector('.total-tasks').textContent = LengthTasks_Today + " tasks total";
    taskdoneToday_Bottom.querySelector('.done-tasks').textContent = DoneTasksToday + " completed";
}

//   complete task function

const CompleteTask_removetask = (e) => {
    const Tr_Click = e.target.closest('tr');
    const status = Tr_Click.getAttribute('data-status');
    if (status == 'active') {
        Tr_Click.removeAttribute('data-status');
        Tr_Click.setAttribute('data-status', 'done');
        const id = Tr_Click.getAttribute('data-id');
        // local storage change 
        let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
        let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
        let Activetask_Storage = JSON.parse(localStorage.getItem('ActiveTask')) || [];
        let CompletedTaskk_Storage = JSON.parse(localStorage.getItem('CompletedTask')) || [];
        const task_Clicked = Activetask_Storage.find(task => task.id === id);
        task_Clicked.done = true;
        CompletedTaskk_Storage.push(task_Clicked);
        localStorage.setItem('CompletedTask', JSON.stringify(CompletedTaskk_Storage));
        Activetask_Storage = Activetask_Storage.filter(task => task.id !== id);
        Alltask_Storage = Alltask_Storage.filter(task => task.id !== id);
        Todaytasks_Storage = Todaytasks_Storage.filter(task => task.id !== id);
        Alltask_Storage.push(task_Clicked);
        Todaytasks_Storage.push(task_Clicked);
        localStorage.setItem('ActiveTask', JSON.stringify(Activetask_Storage));
        localStorage.setItem('AllTask', JSON.stringify(Alltask_Storage));
        localStorage.setItem('TodayTask', JSON.stringify(Todaytasks_Storage));
        // Dom manipulation
        const oldtrs = document.querySelectorAll(`[data-id= "${task_Clicked.id}"]`);
        oldtrs.forEach(tr => {
            tr.remove();
        })
        const taskitem = document.createElement('tr');
        taskitem.classList.add('row-task');
        taskitem.setAttribute('data-id', task_Clicked.id);
        taskitem.setAttribute('id', task_Clicked.id);
        taskitem.setAttribute('data-status', 'done')
        taskitem.innerHTML = `
     <td class="done-active"><img src="Images/done-task-svg.svg" alt="" class="done-svg"></td>
     <td class="task">${task_Clicked.WorkTodo}</td>
                                <td class="edit"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `

        Tasks_section_All.append(taskitem);
        Tasks_section_Today.append(taskitem.cloneNode(true));
        Tasks_section_Completed.append(taskitem.cloneNode(true));

        //  detect all taks and show corresponding length of items 
        detectTasks();
    }
    if (status == 'done') {
        Tr_Click.removeAttribute('data-status');
        Tr_Click.setAttribute('data-status', 'active');
        const id = Tr_Click.getAttribute('data-id');
        let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
        let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
        let Activetask_Storage = JSON.parse(localStorage.getItem('ActiveTask')) || [];
        let CompletedTaskk_Storage = JSON.parse(localStorage.getItem('CompletedTask')) || [];
        const task_Clicked = CompletedTaskk_Storage.find(task => task.id === id);
        task_Clicked.done = false;
        Activetask_Storage.push(task_Clicked);
        localStorage.setItem('ActiveTask', JSON.stringify(Activetask_Storage));
        CompletedTaskk_Storage = CompletedTaskk_Storage.filter(task => task.id !== id);
        Alltask_Storage = Alltask_Storage.filter(task => task.id !== id);
        Todaytasks_Storage = Todaytasks_Storage.filter(task => task.id !== id);
        Alltask_Storage.push(task_Clicked);
        Todaytasks_Storage.push(task_Clicked);
        localStorage.setItem('CompletedTask', JSON.stringify(CompletedTaskk_Storage));
        localStorage.setItem('AllTask', JSON.stringify(Alltask_Storage));
        localStorage.setItem('TodayTask', JSON.stringify(Todaytasks_Storage));
        // Dom manipulation
        const oldtrs = document.querySelectorAll(`[data-id= "${task_Clicked.id}"]`);
        oldtrs.forEach(tr => {
            tr.remove();
        })
        const taskitem = document.createElement('tr');
        taskitem.classList.add('row-task');
        taskitem.setAttribute('data-id', task_Clicked.id);
        taskitem.setAttribute('id', task_Clicked.id);
        taskitem.setAttribute('data-status', 'active')
        taskitem.innerHTML = `
     <td class="done-active"><img src="Images/circle-svg.svg" alt="" class="active-svg"></td>
     <td class="task">${task_Clicked.WorkTodo}</td>
                                <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `

        Tasks_section_All.append(taskitem);
        Tasks_section_Today.append(taskitem.cloneNode(true));
        Tasks_section_Active.append(taskitem.cloneNode(true));

        //  detect all taks and show corresponding length of items 
        detectTasks();
    }
    // Remove empty state heading if is 
    if (Tasks_section_Completed.querySelector('.emptystateheading')) {
        Tasks_section_Completed.querySelector('.emptystateheading').remove();

    }
    // Remove empty state heading if is 
    if (Tasks_section_Active.querySelector('.emptystateheading')) {
        Tasks_section_Active.querySelector('.emptystateheading').remove();

    }
    EmptyState();
}

// completetask click 

[Tasks_section_Active, Tasks_section_All, Tasks_section_Today, Tasks_section_Completed].forEach(tbody => {
    tbody.addEventListener('click', function (e) {
        if (e.target.closest('.done-active')) {
            CompleteTask_removetask(e)
        }
        if (e.target.closest('.delete')) {
            deleteTask(e);
        }
        if (e.target.closest('.edit')) {
            EditTask_Trigger(e);
        }
    })
}
)
// Function for delete 
const deleteTask = (e) => {
    const TrRow = e.target.closest('.row-task');
    const id = TrRow.getAttribute('id');
    // LocalStorage work
    let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
    let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
    let Activetask_Storage = JSON.parse(localStorage.getItem('ActiveTask')) || [];
    let CompletedTaskk_Storage = JSON.parse(localStorage.getItem('CompletedTask')) || [];
    const item = Alltask_Storage.filter(item => item.id === id);
    Alltask_Storage = Alltask_Storage.filter(item => item.id !== id);
    Todaytasks_Storage = Todaytasks_Storage.filter(item => item.id !== id);
    Activetask_Storage = Activetask_Storage.filter(item => item.id !== id);
    CompletedTaskk_Storage = CompletedTaskk_Storage.filter(item => item.id !== id);
    localStorage.setItem('ActiveTask', JSON.stringify(Activetask_Storage));
    localStorage.setItem('AllTask', JSON.stringify(Alltask_Storage));
    localStorage.setItem('TodayTask', JSON.stringify(Todaytasks_Storage));
    localStorage.setItem('CompletedTask', JSON.stringify(CompletedTaskk_Storage));
    // Dom manipulation
    const domtr = document.querySelectorAll(`[data-id="${id}"]`)
    domtr.forEach(tr => {
        tr.remove();
    })
    //  detect all taks and show corresponding length of items 
    detectTasks();
    EmptyState();

}
//  detect all taks and show corresponding length of items 
function detectTasks() {
    const LengthTasks_All = document.querySelectorAll('.Tasks-alltasks .row-task').length;
    const LengthTasks_Active = document.querySelectorAll('.Tasks-active .row-task').length;
    const LengthTasks_Today = document.querySelectorAll('.Tasks-Today .row-task').length;
    const LengthTasks_Completed = document.querySelectorAll('.Tasks-Completed .row-task').length;
    const CompletedTask_num = document.querySelector('.number-items-completed');
    const Alltask_num = document.querySelector('.number-items-all');
    const Activetask_num = document.querySelector('.number-items-active');
    const Todaytask_num = document.querySelector('.number-items-today');
    CompletedTask_num.textContent = LengthTasks_Completed
    Alltask_num.textContent = LengthTasks_All;
    Activetask_num.textContent = LengthTasks_Active;
    Todaytask_num.textContent = LengthTasks_Today;
    const DoneTasksAll = document.querySelectorAll(`.Tasks-alltasks [data-status = "done"]`).length;
    const DoneTasksToday = document.querySelectorAll(`.Tasks-Today [data-status = "done"]`).length;
    const taskdoneAll_Bottom = document.querySelector('.tasks-r-c-alltasks');
    const taskdoneActive_Bottom = document.querySelector('.tasks-r-c-active');
    const taskdoneToday_Bottom = document.querySelector('.tasks-r-c-today');
    const taskCompleted_Bottom = document.querySelector('.tasks-r-c-completed');
    taskdoneAll_Bottom.querySelector('.total-tasks').textContent = LengthTasks_All + " tasks total";
    taskdoneAll_Bottom.querySelector('.done-tasks').textContent = DoneTasksAll + " completed";
    taskdoneActive_Bottom.querySelector('.total-tasks').textContent = LengthTasks_Active + " tasks total";
    taskdoneActive_Bottom.querySelector('.done-tasks').textContent = "0" + " completed";
    taskdoneToday_Bottom.querySelector('.total-tasks').textContent = LengthTasks_Today + " tasks total";
    taskdoneToday_Bottom.querySelector('.done-tasks').textContent = DoneTasksToday + " completed";
    taskCompleted_Bottom.querySelector('.total-tasks').textContent = DoneTasksAll + " tasks total";
    taskCompleted_Bottom.querySelector('.done-tasks').textContent = DoneTasksAll + " completed";
}

// Empty State heading
function EmptyState() {
    const heading = document.createElement('h3');
    heading.classList.add('emptystateheading')
    heading.innerHTML = "No tasks Yet";
    const sections = [
        Tasks_section_All,
        Tasks_section_Active,
        Tasks_section_Completed,
        Tasks_section_Today,
    ]
    sections.forEach(section => {
        const HasElement = section.querySelectorAll('.row-task').length;
        const HasEmptyState = section.querySelector('.emptystateheading');
        if (!HasElement && !HasEmptyState) {
            section.append(heading.cloneNode(true))
        }
    })
}

function EditTask_Trigger(e) {
    const TaskTr = e.target.closest('.row-task');
    const tabDiv = e.target.closest('.alltasks, .active, .today');
    const editBar = tabDiv.querySelector('.edit-task');
    editBar.style.display = "flex";
    editBar.querySelector('.edit-task-btn').addEventListener('click', function () {
        const Newvalue = editBar.querySelector('.input-work-edit').value;
        if (!Newvalue) {
            ShowToast('Please enter value');
            return;
        }
        if (Newvalue.length > 60) {
            ShowToast('Too long');
            return;
        }
        editBar.querySelector('.input-work-edit').value = ''
        editBar.style.display = 'none';
        // localStorage perhaps
        const id = TaskTr.getAttribute('data-id');
        const status = TaskTr.getAttribute('data-status');
        let Alltask_Storage = JSON.parse(localStorage.getItem('AllTask')) || [];
        let Todaytasks_Storage = JSON.parse(localStorage.getItem('TodayTask')) || [];
        let Activetask_Storage = JSON.parse(localStorage.getItem('ActiveTask')) || [];
        const TaskFilter = Alltask_Storage.find(task => task.id == id);
        TaskFilter.WorkTodo = Newvalue;
        Activetask_Storage = Activetask_Storage.filter(task => task.id !== id);
        Alltask_Storage = Alltask_Storage.filter(task => task.id !== id);
        Todaytasks_Storage = Todaytasks_Storage.filter(task => task.id !== id);
        Alltask_Storage.push(TaskFilter);
        Activetask_Storage.push(TaskFilter);
        let todayDate = new Date().toISOString().split('T')[0];
        if (TaskFilter.CreationDate == todayDate) {
            Todaytasks_Storage.push(TaskFilter);
        }
        localStorage.setItem('AllTask', JSON.stringify(Alltask_Storage));
        localStorage.setItem('ActiveTask', JSON.stringify(Activetask_Storage));
        localStorage.setItem('TodayTask', JSON.stringify(Todaytasks_Storage));
        // Dom manipulation
        document.querySelectorAll(`[data-id = "${id}"]`).forEach(task => task.remove())
        const taskitem = document.createElement('tr');
        taskitem.classList.add('row-task');
        taskitem.setAttribute('data-id', id);
        taskitem.setAttribute('id', id);
        taskitem.setAttribute('data-status', 'active')
        taskitem.innerHTML = `
     <td class="done-active"><img src="Images/circle-svg.svg" alt="" class="active-svg"></td>
     <td class="task">${Newvalue}</td>
                                <td class="edit"><img src="Images/edit-icon-svg.svg" alt="" class="edit-icon"></td>
                                <td class="delete"><img src="Images/delete-btn-svg.svg" alt="" class="delete-btn-svg">
                                </td>
                                `

        Tasks_section_All.append(taskitem);
        Tasks_section_Today.append(taskitem.cloneNode(true));
        Tasks_section_Active.append(taskitem.cloneNode(true));
    }, { once: true })
}


// Adjust height
// fontsize flaw
// bottom fontsize
// tabs height flaw