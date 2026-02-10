import { useParams, useNavigate } from "react-router-dom";
import { getTasks, saveTasks } from "../utils/localStorage";
import { useState, useEffect } from "react";
import bgImage from "/bgg.png"; 

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const tasks = getTasks();
  const task = tasks.find((t) => t.id === id);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDate(task.date);
      setDetails(task.details);
    }
  }, [task]);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!title || !date || !details) {
      alert("All fields are required!");
      return;
    }

    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, title, date, details } : t
    );

    saveTasks(updatedTasks);
    navigate("/all-task");
  };

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Task not found</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center py-10 px-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Edit Task
      </h1>

      <div className="bg-yellow-400 p-4 rounded-2xl w-full max-w-2xl shadow-lg">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <form onSubmit={handleUpdate} className="space-y-4">
            <input
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="date"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <textarea
              className="w-full border border-gray-300 rounded-md px-4 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            <button
              className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
            >
              Update Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTask;
