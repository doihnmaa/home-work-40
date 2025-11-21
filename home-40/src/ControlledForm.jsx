import { useState } from "react";

export default function ControlledForm() {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Ви ввели: " + text);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Controlled Form</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введіть текст"
      />

      <button type="submit">submit</button>
    </form>
  );
}
