import { createRequire } from "module";
const require = createRequire(import.meta.url);

const pdf = require("pdf-parse");

export const extractText = async (buffer) => {
  try {
    const data = await pdf(buffer);
    return data.text || "";
  } catch (err) {
    console.log("PDF ERROR:", err);
    return "";
  }
};