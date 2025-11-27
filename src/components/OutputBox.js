import React from "react";

export default function OutputBox({ output }) {
  if (!output || Object.keys(output).length === 0) {
    return (
      <div className="output-box bg-black text-green-400 p-4 rounded mt-4 h-48 overflow-auto">
        <pre>Output will appear here...</pre>
      </div>
    );
  }

  // Ensure no crash from objects
  const safe = (val) =>
    typeof val === "object" ? JSON.stringify(val, null, 2) : val || "";

  return (
    <div className="output-box bg-black text-green-400 p-4 rounded mt-4 h-48 overflow-auto">
      {/* STDOUT */}
      {output.stdout && (
        <>
          <h3 className="text-green-400">Output</h3>
          <pre>{safe(output.stdout)}</pre>
        </>
      )}

      {/* STDERR */}
      {output.stderr && (
        <>
          <h3 className="text-yellow-400">Errors</h3>
          <pre>{safe(output.stderr)}</pre>
        </>
      )}

      {/* COMPILE ERROR */}
      {output.compile_error && (
        <>
          <h3 className="text-red-500">Compile Error</h3>
          <pre>{safe(output.compile_error)}</pre>
        </>
      )}

      {/* FALLBACK: if everything empty */}
      {!output.stdout &&
        !output.stderr &&
        !output.compile_error && (
          <pre>{safe(output)}</pre>
        )}
    </div>
  );
}
