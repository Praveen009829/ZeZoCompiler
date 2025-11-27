import React from "react";

export default function OutputBox({ output }) {
  return (
    <div className="output-box">
      <h3>Output</h3>
      <pre>{output.stdout}</pre>

      {output.stderr && (
        <>
          <h3 style={{ color: "orange" }}>Errors</h3>
          <pre>{output.stderr}</pre>
        </>
      )}

      {output.compile_error && (
        <>
          <h3 style={{ color: "red" }}>Compile Error</h3>
          <pre>{output.compile_error}</pre>
        </>
      )}
    </div>
  );
}
