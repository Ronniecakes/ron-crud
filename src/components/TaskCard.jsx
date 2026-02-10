import { Link } from "react-router-dom";
import editIcon from "/edit.png";
import deleteIcon from "/delete.png";

const TaskCard = ({ task, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
      <div>
        <Link
          to={`/task/${task.id}`}
          className="text-lg font-medium text-purple-700 hover:underline"
        >
          {task.title}
        </Link>
        <p className="text-sm text-gray-500">
          Due: {task.date}
        </p>
      </div>

      <div className="flex gap-3 items-center">
        <Link to={`/edit/${task.id}`}>
          <img
            src={editIcon}
            alt="Edit"
            className="w-8 h-8 hover:scale-110 transition"
          />
        </Link>

        <button onClick={() => onDelete(task.id)}>
          <img
            src={deleteIcon}
            alt="Delete"
            className="w-6 h-6 hover:scale-110 transition"
          />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
