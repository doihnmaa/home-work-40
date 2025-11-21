import ControlledForm from "./ControlledForm";
import UncontrolledForm from "./UncontrolledForm";
import DataFetcher from "./DataFetcher";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Homework40</h1>

      <ControlledForm />
      <hr />

      <UncontrolledForm />
      <hr />

      <DataFetcher />
    </div>
  );
}
