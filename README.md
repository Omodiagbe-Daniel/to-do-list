# To-Do List App

A responsive and interactive **To-Do List application** built with HTML, CSS, and JavaScript. The project allows users to create, edit, complete, and delete tasks while storing task data in the browser's local storage.

This project was completed as part of my **freeCodeCamp JavaScript learning journey** and helped me strengthen my understanding of JavaScript, DOM manipulation, event handling, data storage, and working with arrays and objects.


## ✨ Features

* Add new tasks
* Edit existing tasks
* Mark tasks as completed
* Delete tasks
* Cancel task creation or editing
* Confirm before discarding changes
* Store tasks using browser `localStorage`
* Automatically restore saved tasks when the application is reopened
* Generate unique task IDs
* Remove special characters when generating task IDs
* Responsive and user-friendly interface

## 🛠️ Technologies Used

* **HTML5** — Structure and semantic markup
* **CSS3** — Styling, layout, and responsive design
* **JavaScript (ES6+)** — Application logic and DOM manipulation
* **Local Storage API** — Persistent storage of tasks
* **Git & GitHub** — Version control and project hosting

## 📚 What I Learned

Building this project gave me practical experience with several important JavaScript concepts.

### DOM Manipulation

I learned how to select and manipulate HTML elements dynamically using methods such as:

```js
document.querySelector()
document.createElement()
element.classList.add()
element.classList.remove()
```

### Event Handling

I practiced responding to user interactions such as button clicks and form submissions using event listeners.

```js
element.addEventListener("click", () => {
  // Handle event
});
```

### Working with Arrays and Objects

Tasks are represented as objects and stored inside an array. I practiced adding, finding, updating, and removing objects from arrays.

Some of the methods and concepts I worked with include:

* `find()`
* `findIndex()`
* `forEach()`
* `shift()`

### JSON and Local Storage

One of the most important concepts I learned was how to save JavaScript data in the browser using `localStorage`.

Since `localStorage` stores data as strings, I used:

```js
JSON.stringify()
```

to convert JavaScript data into a JSON string before saving it.

When retrieving the data, I used:

```js
JSON.parse()
```

to convert it back into usable JavaScript data.

For example:

```js
localStorage.setItem("data", JSON.stringify(taskData));
```

and:

```js
const taskData = JSON.parse(localStorage.getItem("data")) || [];
```

### Regular Expressions

I also learned how regular expressions can be used to manipulate strings, including removing unwanted special characters when generating task IDs.

### Template Literals

I used template literals to dynamically construct strings and HTML content.

```js
`${titleInput.value}-${Date.now()}`
```

### Conditional Logic

The application uses conditional logic to determine what should happen based on the current state of a task, form, or user interaction.

## 📁 Project Structure

```text
to-do-list/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## ⚙️ How to Run the Project

### 1. Clone the repository

```bash
https://github.com/Omodiagbe-Daniel/to-do-list.git
```

### 2. Navigate into the project folder

```bash
cd to-do-app
```

### 3. Open the project

Open `index.html` in your browser.

Alternatively, you can use **VS Code Live Server** to run the project locally.

## 💡 How It Works

When a user creates a task, the application collects the information from the form and creates a task object.

The task is then added to the task array and saved to `localStorage`.

When the application is loaded, it checks whether previously saved tasks exist. If they do, the data is retrieved, parsed, and displayed on the page.

This allows tasks to remain available even after the browser page is refreshed.

## 🔮 Future Improvements

Some improvements I may add in the future include:

* [ ] Add task categories
* [ ] Add task priority levels
* [ ] Add due dates and reminders
* [ ] Add task filtering and sorting
* [ ] Add a search feature
* [ ] Add dark/light mode
* [ ] Improve accessibility
* [ ] Add backend/database support
* [ ] Add user authentication

## 🎯 Project Purpose

The main purpose of this project was to move beyond writing isolated JavaScript exercises and build a functional application that combines **HTML, CSS, and JavaScript**.

It also provided practical experience with managing application state, manipulating the DOM, handling user input, and persisting data using browser storage.

## 🙏 Acknowledgement

This project was completed as part of the **JavaScript curriculum on freeCodeCamp**, which provided the learning material and project requirements that guided the development process.

## 👨‍💻 Author

**Omodiagbe Daniel Onosetale**

Computer Engineering Graduate | Software Development Learner

* GitHub: https://github.com/Omodiagbe-Daniel
* LinkedIn: linkedin.com/in/daniel-omodiagbe-3a448123a

---

⭐ If you found this project interesting, feel free to explore the repository and follow my progress as I continue developing my software engineering skills.

