import "./App.css";
import { Card } from "./Components/Card";

function App() {
  const values: string[] = ["Value 1", "Value 2", "Value3"];
  const listItems = values.map((value, index) => <li key={index}>{value}</li>);

  return (
    <>
      <h1 className="title">Getting Started</h1>
      <h2>Testing on save formatting</h2>
      <Card />

      <ul>{listItems}</ul>
    </>
  );
}

export default App;
