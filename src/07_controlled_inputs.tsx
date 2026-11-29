// Kata 07 — Controlled inputs (text, checkbox, select)

import { useState } from "react";

const colours = ["red", "green", "blue"];

export function Profile() {
  // A small profile form with three live-bound inputs:
  //   - a text field for the person's name
  //   - a checkbox where they agree to something
  //   - a dropdown to pick a colour (red, green, or blue)
  // As the user edits any of them, an "echo" line at the bottom
  // updates in real time to mirror the current state, formatted as:
  //   "<name> | yes/no | <color>"
  // Initial state: name is empty, the box is unticked, colour is red.
  // (The echo line is tagged `data-testid="echo"` for the test.)
  const [name, setName] = useState("");
  const [hasAgreed, setAgreed] = useState(false);
  const [colour, setColour] = useState<string>("red");

  return (
    <>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      ></input>
      <input
        type="checkbox"
        checked={hasAgreed}
        onChange={(event) => setAgreed(event.target.checked)}
      ></input>
      <select
        value={colour}
        onChange={(event) => setColour(event.target.value)}
      >
        {colours.map((colour) => (
          <option value={colour}>{colour}</option>
        ))}
      </select>
      <p data-testid="echo">
        {`${name} | ${hasAgreed ? "yes" : "no"} | ${colour}` }
      </p>
    </>
  );
}
