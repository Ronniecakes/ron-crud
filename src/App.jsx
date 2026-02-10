import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AllTasks from "./pages/AllTasks";
import TaskDetails from "./pages/TaskDetails";
import EditTask from "./pages/EditTask";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-task" element={<AllTasks />} />
        <Route path="/task/:id" element={<TaskDetails />} />
        <Route path="/edit/:id" element={<EditTask />} />
      </Routes>
    </>
  );
}

export default App;
