import { getTasks, saveTasks } from "../utils/localStorage";
import TaskCard from "../components/TaskCard";
import bgImage from "/bgg.png";

const AllTasks = () => {
  const tasks = getTasks();

  const handleDelete = (id) => {
    const filtered = tasks.filter(task => task.id !== id);
    saveTasks(filtered);
    window.location.reload();
  };

  return (
    <div
      className="min-h-screen flex justify-center items-start px-4"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-3xl mt-16">
        <h2 className="text-center text-xl font-semibold mb-6 text-gray-700">
          Task List
        </h2>

        <div className="bg-yellow-400 rounded-2xl p-6 space-y-4">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllTasks;
