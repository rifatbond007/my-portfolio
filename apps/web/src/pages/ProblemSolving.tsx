import { Card, Chip } from "../components/Card";
import { PlatformCard } from "../components/PlatformCard";
import { Folder } from "lucide-react";
import { CodeTicker } from "../components/CodeTicker";

const teamPic = new URL("../assets/images/team-new-folder.jpg", import.meta.url).href;

const platforms = [
  { platform: "Codeforces", details: "Pupil • 40+ Contests • Data Structures & Algorithms", solved: "500+", label: "Solved" },
  { platform: "LeetCode", details: "Interview Preparation • Problem Patterns • Daily Practice", solved: "300+", label: "Solved" },
  { platform: "CodeChef", details: "Competitive Programming • 2★ (Two Star) Rated", solved: "100+", label: "Solved" },
];

export default function ProblemSolving() {
  return (
    <Card title="Problem Solving">
      <figure className="mb-6 overflow-hidden rounded-md border bg-card">
        <div className="relative">
          <img
            src={teamPic}
            alt="Team New_Folder: three teammates standing together on campus"
            loading="lazy"
            decoding="async"
            className="aspect-video w-full bg-hover object-cover object-[50%_30%]"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-accent bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
            <Folder className="h-3.5 w-3.5" aria-hidden />
            Team
          </span>
        </div>
        <figcaption className="flex flex-col gap-2 border-t p-4">
          <span className="text-lg font-bold">New_Folder</span>
          <CodeTicker />
        </figcaption>
      </figure>
      <ul className="divide-y">
        {platforms.map((p) => (
          <PlatformCard
            key={p.platform}
            platform={p.platform}
            details={p.details}
            solved={p.solved}
            label={p.label}
          />
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        <Chip>Top 30% Active</Chip>
        <Chip>C++ / Python / DSA / Algo</Chip>
      </div>
    </Card>
  );
}
