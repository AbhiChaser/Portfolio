export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  badge: string;
  summary: string;
  details: string[];
  icon: string;
  accent: string;
}

export const achievementsData: Achievement[] = [
  {
    id: "hackerrank-orchestrate-2026",
    title: "HackerRank Orchestrate 2026",
    organization: "HackerRank",
    year: "2026",
    badge: "Rank #1252",
    summary:
      "Achieved Rank #1252 in the HackerRank Orchestrate 2026 competitive programming challenge, demonstrating algorithmic problem-solving and structured code optimization.",
    details: [
      "Secured competitive standing (Rank #1252) among thousands of national and global participants.",
      "Solved algorithmic problem statements requiring efficient space-time complexity analysis.",
      "Applied structured data structures and logic under timed competition constraints."
    ],
    icon: "Trophy",
    accent: "#00E5FF"
  },
  {
    id: "ieee-spark-futures-2026",
    title: "IEEE Spark Engineering Futures",
    organization: "IEEE / IEEE TryEngineering",
    year: "2026",
    badge: "Organizing Committee & Grant Recipient",
    summary:
      "Awarded Certificate of Appreciation as an Organizing Committee Member for the IEEE TryEngineering STEM Grant 2026 initiative.",
    details: [
      "Served actively on the Organizing Committee for the IEEE Spark Engineering Futures program.",
      "Contributed to community STEM initiatives funded under the prestigious IEEE TryEngineering STEM Grant 2026.",
      "Facilitated technology workshops and collaborative engineering outreach for emerging technical talent.",
      "Honored with an official Certificate of Appreciation for leadership and execution."
    ],
    icon: "Award",
    accent: "#8B5CF6"
  }
];
