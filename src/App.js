import React, { useState } from "react";
import CodeEditor from "./components/Editor";
import InputBox from "./components/InputBox";
import OutputBox from "./components/OutputBox";
import { runCode } from "./api/runApi";

export default function App() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("print(5+7)");
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState({});
  const [loading, setLoading] = useState(false);

  const run = async () => {
    setLoading(true);
    const result = await runCode({ language, code, stdin });
    setOutput(result);
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Online Compiler</h1>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="python">Python</option>
        <option value="javascript">Node.js</option>
        <option value="cpp">C++</option>
        <option value="java">Java</option>
      </select>

      <CodeEditor language={language} code={code} setCode={setCode} />

      <h3>Input</h3>
      <InputBox stdin={stdin} setStdin={setStdin} />

      <button onClick={run} disabled={loading}>
        {loading ? "Running..." : "Run Code"}
      </button>

      <OutputBox output={output} />
    </div>
  );
}
