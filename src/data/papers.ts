// One entry per paper. Shown on /papers and in the homepage Papers section.
// Keep summaries plain and checkable against each paper's abstract.
export const ME = "Raghav Kachroo";

export type Paper = {
  title: string;
  authors: string[];
  venue: string;
  date: string;
  href: string; // main link (the paper)
  links: { label: string; href: string }[];
  summary: string;
};

export const PAPERS: Paper[] = [
  {
    title: "How Much of a Retrieval Gain Is Noise?",
    authors: [ME],
    venue: "arXiv preprint",
    date: "Dec 2026",
    href: "https://arxiv.org/abs/2612.10224",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2612.10224" },
      { label: "tool (retriewell)", href: "https://github.com/Mister-Raggs/retriewell" },
      { label: "blog post", href: "/blog/benchmark-noise/" },
    ],
    summary:
      "Retrieval benchmarks describe each image or video several ways and count every description as its own test. On MSVD, counting them properly makes the error bars 3.4 times wider, and 4 of 10 comparisons between fine-tuned models stop being significant.",
  },
  {
    title: "Different Students, Different Physics: Teacher–Student Comparisons on Physics-IQ Verified",
    authors: [ME],
    venue: "arXiv preprint",
    date: "Dec 2026",
    href: "https://arxiv.org/abs/2612.09119",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2612.09119" },
      { label: "code and data", href: "https://github.com/Mister-Raggs/distill-physics-iq" },
      { label: "leaderboard entry", href: "https://github.com/google-deepmind/physics-IQ-benchmark/pull/106" },
    ],
    summary:
      "Do few-step video models get worse at predicting physics than the models they were distilled from? On Wan 2.2 the 4-step student lands within noise of its 40-step teacher. On Wan 2.1 the distilled model scores 3.3 points lower, and a LoRA from the same repository scored 4.6 points higher in an exploratory run, which may explain part of an earlier reported gain.",
  },
  {
    title: "TRAI: An AI-Driven Mobile Application to Reduce the Gap Between Triage and Care",
    authors: ["Ruturaj Ghatage", "Joseph C. Ahn", "Hayden Pour", "Aaron Boussina", "Vishal Nagarajan", ME, "Alexander H. Yang", "Mattheus Ramsis", "Rohit Loomba", "Shamim Nemati"],
    venue: "IEEE EMBC 2025",
    date: "Jul 2025",
    href: "https://doi.org/10.1109/EMBC58623.2025.11252667",
    links: [{ label: "paper", href: "https://doi.org/10.1109/EMBC58623.2025.11252667" }],
    summary:
      "A mobile app that uses an LLM for patient triage and clinical data gathering. I built its BioBERT decision-support service and cut inference from 16 s to 5 s with caching and batching.",
  },
];
