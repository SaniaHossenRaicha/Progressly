
// const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

// export async function getInitialTasks() {

//     const response = await fetch(API_URL);

//     if (!response.ok) {
//         throw new Error("Unable to load tasks.");
//     }

//     const data = await response.json();

//     return data;
// }




const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

// Meaningful initial task titles
const initialTaskTitles = [
    "Drink 8 glasses of water",
    "Read 20 pages of a book",
    "Study for 2 hours",
    "Practice JavaScript for 1 hour",
    "Go for a 20-minute walk",
    "Revise today's class notes",
    "Learn 5 new English words",
    "Organize your study desk",
    "Exercise for 30 minutes",
    "Sleep for at least 7 hours"
];

export async function getInitialTasks() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to load tasks.");
    }

    const data = await response.json();

    const tasks = data.map(function (task, index) {

        return {
            id: task.id,
            title: initialTaskTitles[index] || task.title,
            completed: task.completed
        };

    });

    return tasks;
}
