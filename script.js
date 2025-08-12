const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(todo => addTodoToDOM(todo.text, todo.completed));
}

function addTodoToDOM(todoText, completed = false) {
    const li = document.createElement("li");
    li.textContent = todoText;

    if (completed) {
        li.classList.add("completed");
    }

   
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("done-btn");
    doneBtn.onclick = () => {
        li.classList.toggle("completed");
        saveTodos();
    };

    
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => {
        const newText = prompt("Edit task:", todoText);
        if (newText && newText.trim() !== "") {
            li.firstChild.textContent = newText;
            saveTodos();
        }
    };

   
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => {
        li.remove();
        saveTodos();
    };

    li.innerHTML = "";
    li.appendChild(document.createTextNode(todoText));
    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
}

function saveTodos() {
    const todos = Array.from(todoList.children).map(li => ({
        text: li.firstChild.textContent,
        completed: li.classList.contains("completed")
    }));
    localStorage.setItem("todos", JSON.stringify(todos));
}

addTodoBtn.addEventListener("click", () => {
    if (todoInput.value.trim() === "") {
        alert("Please enter a task name");
        return;
    }
    addTodoToDOM(todoInput.value);
    saveTodos();
    todoInput.value = "";
});

loadTodos();


document.getElementById("run-array-methods").addEventListener("click", () => {
    const data = [
        { name: "John", age: 20 },
        { name: "Sarah", age: 25 },
        { name: "Mike", age: 30 }
    ];
    const ages=data.map(p=>p.age);
    const names = data.map(p => p.name);
    const adults = data.filter(p => p.age >= 25);
    const totalAge = data.reduce((sum, p) => sum + p.age, 0);
    
    document.getElementById("array-output").innerHTML = ` 
    <p> all array : <br> ${names.join("  ,  ")} 
                       <br>${ages.join("  ,  ")}</p>
    <p>Names(use map): ${names.join(" ,  ")}</p>
        <p>Adults (25+) (use filter): ${adults.map(a => a.name).join(", ")}</p>
        <p>Total age (use reduce): ${totalAge}</p>
    `;
});


const quizQuestions = [
    { q: "What programming language is used to format and design the appearance of a web page?", options: ["css","c++", "c#" ], correct: 0 },
   
    { q: "The main language of the web is:", options: [ "Python","HTML", "C++"], correct:1 },
 { q: "50*2 + 2/25 = ?", options: ["4.08", "8", "100.08"], correct: 2 } 
];

let currentQuestion = 0;
const quizContainer = document.getElementById("quiz-container");
const quizResult = document.getElementById("quiz-result");

const nextBtn = document.createElement("button");
nextBtn.textContent = "Next ";
nextBtn.classList.add("nav-btn");

const backBtn = document.createElement("button");
backBtn.textContent = " Back";
backBtn.classList.add("nav-btn");

const submitBtn = document.getElementById("submit-quiz");
submitBtn.style.display = "none";

function showQuestion(index) {
    quizContainer.innerHTML = `
        <p>${quizQuestions[index].q}</p>
        ${quizQuestions[index].options.map((opt, i) =>
            `<label>
                <input type="radio" name="q${index}" value="${i}">
                ${opt}
            </label><br>`
        ).join("")}
    `;

    quizContainer.appendChild(backBtn);
    quizContainer.appendChild(nextBtn);

    backBtn.style.display = index === 0 ? "none" : "inline-block";
    nextBtn.style.display = index === quizQuestions.length - 1 ? "none" : "inline-block";
    submitBtn.style.display = index === quizQuestions.length - 1 ? "inline-block" : "none";
}

let answers = {};

function saveAnswer() {
    const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
    if (selected) {
        answers[currentQuestion] = parseInt(selected.value);
    }
}

function restoreAnswer() {
    if (answers[currentQuestion] !== undefined) {
        document.querySelector(`input[value="${answers[currentQuestion]}"]`).checked = true;
    }
}

showQuestion(currentQuestion);

nextBtn.addEventListener("click", () => {
    const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
    if (!selected) {
        alert("Please select an answer before continuing");
        return;
    }
    saveAnswer();
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
        restoreAnswer();
    }
});

backBtn.addEventListener("click", () => {
    saveAnswer();
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
        restoreAnswer();
    }
});

submitBtn.addEventListener("click", () => {
    const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
    if (!selected) {
        alert("Please select an answer before submitting");
        return;
    }
    saveAnswer();
    let score = 0;
    quizQuestions.forEach((q, i) => {
        if (answers[i] === q.correct) {
            score++;
        }
    });
    quizResult.textContent = `Your score: ${score} / ${quizQuestions.length}`;
});
