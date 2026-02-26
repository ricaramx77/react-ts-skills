import type { JSX } from "react";
import "./App.css";
import { Greeting } from "./components/Greeting";

function App(): JSX.Element {
  return (
    <div>
      <Greeting name='Ricardo' />
    </div>
  );
}

export default App;
