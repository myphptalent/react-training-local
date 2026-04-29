import Stopwatch from "./components/Stopwatch";
import SearchDebounce from "./components/SearchDebounce";
import Users from "./components/Users";
{/* Main App Component */}
function App() {
  return (
    <div className="container">
      <h1>React Hooks Practice Task-2</h1>
      <Stopwatch />
      <hr/>
      <SearchDebounce />
      <hr />
      <Users />
    </div>
  );
}
export default App;