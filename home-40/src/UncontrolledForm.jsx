import { useRef } from "react";

export default function UncontrolledForm() {
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    alert("Ви ввели: " + inputRef.current.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Uncontrolled Form</h2>

      <input
        type="text"
        ref={inputRef}
        placeholder="Введіть текст"
      />

      <button type="submit">submit</button>
    </form>
  );
}
