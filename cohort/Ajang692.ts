interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ajang Deng",
  location: "Kakuma, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Learn web development",
    "Build useful software solutions"
  ],
  githubUrl: "https://github.com/Ajang692"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));