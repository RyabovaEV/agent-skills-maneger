export type Skill = {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
};

export let SKILLS: Skill[] = [
    {
        id: "1",
        name: "JavaScript",
        description: "Programming language for web development",
        category: "Programming",
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01"
    },
    {
        id: "2",
        name: "TypeScript",
        description: "Typed superset of JavaScript",
        category: "Programming",
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01"
    }
];

export async function addSkill(skill: Skill) {
    await new Promise((resolve) => setTimeout(resolve, 3000))
    SKILLS = [...SKILLS, skill]
    console.log("Skill added:", SKILLS)
    return getSkill()
}   

export async function getSkill() {
    await new Promise((resolve) => 
        setTimeout(() => {
            resolve(null)
        }, 3000))
    return [...SKILLS]
}