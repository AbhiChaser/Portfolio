export interface Quote {
  id: string;
  category: string;
  theme: string;
  text: string;
  author: string;
  accentPhrases: string[];
}

export const quotesSectionData = {
  sectionTitle: "BEYOND THE CODE. BEYOND THE ORDINARY.",
  subtitle: "Personal Philosophy & Core Principles",
  quotes: [
    {
      id: "quote-work-ethic",
      category: "QUOTE 01",
      theme: "WORK ETHIC",
      text: "I don't believe in waiting for the perfect moment. I build, experiment, fail, learn, and build again. My standards are high, my curiosity relentless, and my ambitions never let me settle. I may take detours, but I never abandon the destination. For me, hard work isn't about looking busy — it's about turning ideas into something real.",
      author: "Abhinav Raj",
      accentPhrases: [
        "I build, experiment, fail, learn, and build again.",
        "turning ideas into something real."
      ]
    },
    {
      id: "quote-personality",
      category: "QUOTE 02",
      theme: "PERSONALITY",
      text: "I'm a curious mind with an ambitious spirit — someone who questions the ordinary, thinks beyond limitations, and finds excitement in possibilities. I'm analytical yet creative, rational yet emotional, independent yet always eager to learn.",
      author: "Abhinav Raj",
      accentPhrases: [
        "questions the ordinary, thinks beyond limitations",
        "analytical yet creative, rational yet emotional"
      ]
    }
  ]
};
