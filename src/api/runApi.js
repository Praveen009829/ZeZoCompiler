import axios from "axios";

const API_URL = "https://avjjs6308a.execute-api.ap-south-1.amazonaws.com/execute";

export const runCode = async ({ language, code, stdin }) => {
  try {
    const res = await axios.post(API_URL, {
      language,
      code,
      stdin
    });

    // Lambda returns: { stdout, stderr, compile_error, exitCode }
    return res.data;
  } catch (err) {
    return {
      stdout: "",
      stderr: err?.response?.data?.message || "Network/API error",
      compile_error: err?.response?.data || "",
      exitCode: -1
    };
  }
};
