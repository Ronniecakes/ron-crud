import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, saveTasks } from "../utils/localStorage";
import bgImage from "/bgg.png";

const TaskForm = () => {
  const [title, setTitle] = useState(""); 
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !date || !details) {
      alert("All fields are required!");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title,
      date,
      details,
    };

    const tasks = getTasks();
    saveTasks([...tasks, newTask]);

    navigate("/all-task");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-[#ffbf4a] p-8 rounded-2xl w-[360px] space-y-4"
      >
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl outline-none text-sm bg-white"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl outline-none text-sm bg-white"
        />

        <textarea
          placeholder="Details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full px-4 py-3 rounded-xl outline-none text-sm h-28 resize-none bg-white"
        />

        <button
          type="submit"
          className="w-full bg-[#0011ff] text-white py-3 rounded-xl font-semibold mt-2 hover:opacity-90 transition"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
