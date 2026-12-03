export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { category: "Languages", skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "AI & ML", skills: ["Scikit-learn", "PyTorch", "TensorFlow", "Pandas", "NumPy", "OpenCV", "RAG", "LLMs", "LangChain", "ChromaDB", "Gemini API"] },
  { category: "Development", skills: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { category: "Database", skills: ["MySQL", "MongoDB"] },
  { category: "Tools", skills: ["Git", "GitHub", "Docker", "MLflow", "VS Code"] },
];
