// src/components/LanguageSelector.jsx
import React from "react";

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <div className="mb-3">
      <label className="mr-2 font-semibold">Language:</label>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="border p-2 rounded bg-white text-black"
      >
        <option value="python">Python</option>
        <option value="cpp">C++</option>
        <option value="java">Java</option>
        <option value="javascript">JavaScript</option>
      </select>
    </div>
  );
}
