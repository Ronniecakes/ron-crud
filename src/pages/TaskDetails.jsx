import { useParams } from "react-router-dom";
import { getTasks } from "../utils/localStorage";
import bgImage from "/bgg.png"; 

const TaskDetails = () => {
  const { id } = useParams();
  const task = getTasks().find((t) => t.id === id);

  if (!task) return <p className="text-center mt-10">Task not found</p>;

  return (
    <div
      className="min-h-screen flex flex-col items-center py-10 px-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        {task.title}
      </h1>

    
      <div className="bg-yellow-400 p-4 rounded-2xl w-full max-w-2xl shadow-lg">
        
        <div className="bg-white rounded-xl p-6 shadow-md">
          
       
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-700">Details</h2>
            <span className="text-sm text-gray-500">
              Due: {task.date}
            </span>
          </div>

  
          <p className="text-gray-600 leading-relaxed">
            {task.details}
          </p>

        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
