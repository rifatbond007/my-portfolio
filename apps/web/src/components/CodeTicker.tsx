import { useEffect, useState } from "react";

const SNIPPETS: { lang: string; code: string }[] = [
  { lang: "C++", code: 'cout << "New_Folder" << endl;' },
  { lang: "C", code: 'printf("New_Folder\\n");' },
  { lang: "JavaScript", code: 'console.log("New_Folder");' },
  { lang: "TypeScript", code: 'const team: string = "New_Folder";' },
  { lang: "Go", code: 'fmt.Println("New_Folder")' },
  { lang: "Rust", code: 'println!("New_Folder");' },
  { lang: "Python", code: 'print("New_Folder")' },
  { lang: "Node.js", code: "$ node new_folder.js" },
  { lang: "Docker", code: "$ docker run new_folder:latest" },
];

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;
const GAP_MS = 300;

/** Types each snippet out, holds it, erases it, then moves to the next language. */
export function CodeTicker() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const { lang, code } = SNIPPETS[index];

  useEffect(() => {
    // Reduced motion: no typing, just swap whole lines.
    if (reduced) {
      const t = setTimeout(() => setIndex((i) => (i + 1) % SNIPPETS.length), HOLD_MS + 1000);
      return () => clearTimeout(t);
    }

    let t: ReturnType<typeof setTimeout>;
    if (!deleting && length < code.length) {
      t = setTimeout(() => setLength((l) => l + 1), TYPE_MS);
    } else if (!deleting) {
      t = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (length > 0) {
      t = setTimeout(() => setLength((l) => l - 1), DELETE_MS);
    } else {
      t = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % SNIPPETS.length);
      }, GAP_MS);
    }
    return () => clearTimeout(t);
  }, [reduced, deleting, length, code]);

  return (
    <div className="flex min-w-0 items-center gap-2 text-xs">
      <span className="sr-only">Writes code in {SNIPPETS.map((s) => s.lang).join(", ")}.</span>
      <span
        aria-hidden
        className="shrink-0 border border-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent"
      >
        {lang}
      </span>
      <code aria-hidden className="min-w-0 truncate text-muted">
        {reduced ? code : code.slice(0, length)}
        <span className="ml-px inline-block h-3.5 w-[2px] translate-y-0.5 bg-fg motion-safe:animate-caret" />
      </code>
    </div>
  );
}
