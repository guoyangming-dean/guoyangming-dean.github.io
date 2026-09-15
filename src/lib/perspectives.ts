export interface PerspectiveEntry {
  title: string;
  author: string;
  year: string;
  type: string;
  summary: string;
  keyIdeas: string[];
  sourceUrl: string;
  relatedInterview: {
    title: string;
    href: string;
  };
}

export const perspectives: PerspectiveEntry[] = [
  {
    title: "The Bitter Lesson",
    author: "Rich Sutton",
    year: "2019",
    type: "Essay",
    summary:
      "General methods that scale with computation ultimately outperform approaches built around human knowledge and handcrafted structure.",
    keyIdeas: [
      "Human knowledge can produce short-term gains, but computation-driven methods repeatedly overtake it as scale increases.",
      "Search and learning are the general methods that continue to improve when more computation becomes available.",
      "The durable path is to build systems that discover useful complexity instead of encoding it by hand.",
    ],
    sourceUrl: "https://www.cs.utexas.edu/~eunsol/courses/data/bitter_lesson.pdf",
    relatedInterview: {
      title: "Discussed in the Xie Saining interview",
      href: "/interviews/01-xiesaining/#perspective-the-bitter-lesson",
    },
  },
  {
    title: "A Path Towards Autonomous Machine Intelligence",
    author: "Yann LeCun",
    year: "2022",
    type: "Position paper",
    summary:
      "A proposed architecture for autonomous agents that learn world models, reason, and plan at multiple levels of abstraction.",
    keyIdeas: [
      "Machines should learn predictive world models primarily through self-supervised observation.",
      "JEPA-style representations should retain information that is useful and predictable rather than reconstructing every detail.",
      "Intelligent agents need hierarchical planning across multiple abstractions and time scales, guided by intrinsic objectives.",
    ],
    sourceUrl: "https://openreview.net/pdf?id=BZ5a1r-kVsf",
    relatedInterview: {
      title: "Discussed in the Xie Saining interview",
      href: "/interviews/01-xiesaining/#perspective-a-path-towards-autonomous-machine-intelligence",
    },
  },
];
