import { useEffect, useState } from "react";

// Shape of a task document returned by the server (MongoDB adds `_id`)
interface Task {
  _id: string;
  title: string;
  done: boolean;
}

// Fetch all tasks from the API
async function getTasks(): Promise<Task[]> {
  const res = await fetch("http://localhost:5000/tasks");
  return res.json();
}

// Create a new task; throws if the server rejects it (e.g. title too short)
async function createTask(title: string): Promise<Task> {
  const res = await fetch("http://localhost:5000/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error("Validation failed");
  return res.json();
}

export default function App() {
  // List of tasks shown on the page
  const [tasks, setTasks] = useState<Task[]>([]);
  // Controlled value of the "new task" input
  const [title, setTitle] = useState<string>("");
  // Validation error message, or null when there is none
  const [error, setError] = useState<string | null>(null);

  // Load existing tasks once when the component first mounts
  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  // Keep the input value in sync with state
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  // Submit the form: create the task, add it to the top of the list, reset the input
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stop the browser from reloading the page
    try {
      const newTask = await createTask(title);
      setTasks((prev) => [newTask, ...prev]);
      setTitle("");
      setError(null);
    } catch {
      setError("Title must be at least 3 characters");
    }
  };

  return (
    <div>
      {/* Form to add a new task */}
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={handleChange} />
        <button>Add</button>
      </form>

      {/* Show the error only when there is one */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Render the task list */}
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}
