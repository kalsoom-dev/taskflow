/* ================================================
   app.js — TaskFlow
   CS4717 Web Technologies I
   ================================================ */


/* ------------------------------------------------
   LESSON 1: VARIABLES & ARRAYS
   
   We store all tasks in one array called "tasks"
   Each task is an object with 5 properties:
   id, title, description, status, due
   
   This is our "database" for now (no backend yet)
   ------------------------------------------------ */

var tasks = [
  {
    id: 1,
    title: "Design landing page wireframe",
    description: "Sketch the layout for the home screen.",
    status: "Done",
    due: "2026-05-20"
  },
  {
    id: 2,
    title: "Set up GitHub repository",
    description: "Create repo and push initial files.",
    status: "Done",
    due: "2026-05-21"
  },
  {
    id: 3,
    title: "Write HTML skeleton",
    description: "Build semantic HTML structure.",
    status: "In Progress",
    due: "2026-05-25"
  },
  {
    id: 4,
    title: "Apply CSS styling",
    description: "Use flexbox for layout and spacing.",
    status: "In Progress",
    due: "2026-05-28"
  },
  {
    id: 5,
    title: "Add JavaScript interactions",
    description: "DOM events: add, delete, validate.",
    status: "Todo",
    due: "2026-06-01"
  }
];

/* This counter gives every new task a unique id */
var nextId = 6;


/* ------------------------------------------------
   LESSON 2: DOM SELECTION
   
   We use document.getElementById() to find HTML
   elements and store them in variables.
   
   We do this ONCE at the top — then reuse them.
   We never search the page again and again.
   ------------------------------------------------ */

var taskList      = document.getElementById("taskList");
var taskTitle     = document.getElementById("taskTitle");
var taskDesc      = document.getElementById("taskDesc");
var taskStatus    = document.getElementById("taskStatus");
var taskDue       = document.getElementById("taskDue");
var createBtn     = document.getElementById("createBtn");
var clearBtn      = document.getElementById("clearBtn");
var validationMsg = document.getElementById("validationMsg");


/* ------------------------------------------------
   LESSON 3: FUNCTIONS
   
   A function is a block of code with a name.
   You define it once, then call it whenever needed.
   
   Syntax:
   function functionName() {
     // code here
   }
   ------------------------------------------------ */


/* FUNCTION 1: getBadgeClass
   Takes a status string and returns the correct
   CSS class name for the coloured badge.
   
   "Todo"        → blue badge
   "In Progress" → yellow badge
   "Done"        → green badge             */

function getBadgeClass(status) {
  if (status === "Todo") {
    return "badge badge-todo";
  }
  if (status === "In Progress") {
    return "badge badge-inprogress";
  }
  if (status === "Done") {
    return "badge badge-done";
  }
  return "badge";
}


/* FUNCTION 2: renderTasks
   This is the MOST IMPORTANT function.
   
   It reads the tasks array and draws every task
   on the page as an <li> element.
   
   We call this function every time tasks change
   (after adding or deleting).                   */

function renderTasks() {

  /* Step A: Clear the list first
     innerHTML = "" means "empty this element"  */
  taskList.innerHTML = "";

  /* Step B: Loop through every task in the array
     i starts at 0, goes up by 1 each time,
     stops when i reaches the end of the array   */
  for (var i = 0; i < tasks.length; i++) {

    var task = tasks[i];   /* current task object */

    /* Step C: Create a new <li> element */
    var li = document.createElement("li");
    li.className = "task-item";

    /* Step D: Format due date
       If task.due exists → show it
       If not → show "No due date"              */
    var dueText = "";
    if (task.due) {
      dueText = "Due: " + task.due;
    } else {
      dueText = "No due date";
    }

    /* Step E: Build the inside HTML of the <li>
       We use the task's data to fill in the values
       data-id stores the task id on the button
       so we know which task to delete later      */
    li.innerHTML =
      '<div class="task-info">' +
        '<p class="task-title-text">' + task.title + '</p>' +
        '<div class="task-meta">' +
          '<span class="' + getBadgeClass(task.status) + '">' + task.status + '</span>' +
          '<span class="task-due">' + dueText + '</span>' +
        '</div>' +
      '</div>' +
      '<button class="btn btn-danger delete-btn" data-id="' + task.id + '">Delete</button>';

    /* Step F: Add this <li> to the <ul> on the page */
    taskList.appendChild(li);
  }

  /* Step G: After rendering, attach delete events
     (explained in next function below)          */
  attachDeleteEvents();
}


/* FUNCTION 3: attachDeleteEvents
   
   After renderTasks draws the list, we need to
   add a click listener to every Delete button.
   
   querySelectorAll returns ALL elements with
   that class as a list.                         */

function attachDeleteEvents() {

  /* Get all delete buttons on the page */
  var deleteButtons = document.querySelectorAll(".delete-btn");

  /* Loop through each button and add click event */
  for (var i = 0; i < deleteButtons.length; i++) {

    deleteButtons[i].addEventListener("click", function () {

      /* Read data-id from the clicked button
         getAttribute("data-id") gives us a string
         parseInt() converts string → number       */
      var idToDelete = parseInt(this.getAttribute("data-id"));

      /* Remove the task from the array
         filter() keeps only tasks where id
         does NOT match the one we want to delete  */
      tasks = tasks.filter(function (task) {
        return task.id !== idToDelete;
      });

      /* Redraw the list without the deleted task */
      renderTasks();
    });
  }
}


/* FUNCTION 4: showValidation
   
   Shows or hides the error message.
   
   true  → add class "visible" → message appears
   false → remove class "visible" → message hides */

function showValidation(show) {
  if (show === true) {
    validationMsg.classList.add("visible");
  } else {
    validationMsg.classList.remove("visible");
  }
}


/* FUNCTION 5: clearForm
   
   Resets all form fields back to empty/default.
   Called after adding a task, or clicking Clear. */

function clearForm() {
  taskTitle.value  = "";
  taskDesc.value   = "";
  taskStatus.value = "Todo";
  taskDue.value    = "";
  showValidation(false);
}


/* ------------------------------------------------
   LESSON 4: EVENT HANDLING
   
   addEventListener("click", function() { ... })
   means: "when this element is clicked, run this"
   
   The function inside runs ONLY when clicked —
   not immediately when the page loads.
   ------------------------------------------------ */


/* EVENT 1: Create Task button clicked */
createBtn.addEventListener("click", function () {

  /* Read value from each form field
     .value gives us what the user typed
     .trim() removes spaces from start and end    */
  var title  = taskTitle.value.trim();
  var desc   = taskDesc.value.trim();
  var status = taskStatus.value;
  var due    = taskDue.value;

  /* VALIDATION: title must not be empty
     If title is empty string "" → show error
     return stops the function here              */
  if (title === "") {
    showValidation(true);
    taskTitle.focus();
    return;
  }

  /* Hide error if it was showing */
  showValidation(false);

  /* Build new task object with all field values */
  var newTask = {
    id:          nextId,
    title:       title,
    description: desc,
    status:      status,
    due:         due
  };

  /* Increase the id counter for next task */
  nextId = nextId + 1;

  /* Add new task to the end of the array */
  tasks.push(newTask);

  /* Redraw the list with the new task */
  renderTasks();

  /* Clear the form so it's ready for next task */
  clearForm();
});


/* EVENT 2: Clear button clicked */
clearBtn.addEventListener("click", function () {
  clearForm();
});


/* EVENT 3: User types in title field
   Hide the error message as soon as they type   */
taskTitle.addEventListener("input", function () {
  if (taskTitle.value.trim() !== "") {
    showValidation(false);
  }
});


/* ------------------------------------------------
   LESSON 5: RUNNING CODE ON PAGE LOAD
   
   This line is at the bottom of the file.
   When the browser finishes loading the page,
   it runs this file top to bottom.
   
   renderTasks() is called here once to draw
   the 5 hard-coded starter tasks immediately.
   ------------------------------------------------ */

renderTasks();
