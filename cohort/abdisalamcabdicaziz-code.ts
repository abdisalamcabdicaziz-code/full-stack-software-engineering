interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdisalam Abdiaziz",
  location: "Kenya",
  goals: [
    "Build full-stack web applications",
    "Master TypeScript and backend APIs",
    "Collaborate on team software projects",
  ],
  githubUrl: "https://github.com/abdisalamcabdicaziz-code",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
