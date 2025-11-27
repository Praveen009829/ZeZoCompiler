import React from "react";

export default function InputBox({ stdin, setStdin }) {
  return (
    <textarea
      className="input-box"
      rows="5"
      placeholder="Enter input here…"
      value={stdin}
      onChange={(e) => setStdin(e.target.value)}
    />
  );
}
