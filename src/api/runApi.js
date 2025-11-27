import axios from "axios";

const API_URL = "https://avjjs6308a.execute-api.ap-south-1.amazonaws.com/execute";

export const runCode = async ({ language, code, stdin }) => {
  try {
    const response = await axios.post(API_URL, {
      language,
      code,
      stdin
    });

    return response.data;
  } catch (error) {
    return {
      stderr: "Network/API error",
      stdout: "",
      compile_error: error?.response?.data ?? "",
      exitCode: -1
    };
  }
};
