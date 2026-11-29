// Kata 06 — Events
import { JSX } from "react";

type Props = { onPick: (color: string) => void };

const colours = ["red", "green", "blue"];

export function ColorPicker({ onPick }: Props): JSX.Element {
  return (
    <>
      {colours.map((colour) => {
        return <button key={colour} onClick={() => onPick(colour)}>{colour}</button>;
      })}
    </>
  );
}
