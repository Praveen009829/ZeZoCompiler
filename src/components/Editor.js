import React from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditor({ language, code, setCode }) {
  return (
    <Editor
      height="400px"
      theme="vs-dark"
      language={language === "javascript" ? "javascript" : language}
      value={code}
      onChange={setCode}
    />
  );
}
