import { skills } from "./skills.js";

export const analyzeResume = (text) => {
  // normalize text
  const cleanText = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " "); // remove symbols

  let matchedSkills = [];
  let missingSkills = [];

  skills.forEach((skill) => {
    const skillRegex = new RegExp(`\\b${skill}\\b`, "i");

    if (skillRegex.test(cleanText)) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const score = Math.round(
    (matchedSkills.length / skills.length) * 100
  );

  return {
    score,
    matchedSkills,
    missingSkills,
    suggestions: [
      "Add more technical skills",
      "Include projects section",
      "Use action verbs",
      "Add achievements"
    ]
  };
};