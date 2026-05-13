import { useEffect, useState } from "react";

const CodingBackground = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const codeSnippets = [
      "import { Flutter } from 'framework';",
      "const architect = new Developer('Rohit');",
      "architect.build({ scalable: true });",
      "while(success) { keepCoding(); }",
      "const ui = renderPremiumExperience();",
      "git commit -m 'Release feature'",
      "npm run deploy:future",
      "await db.sync('cloud');",
      "export default Greatness;",
    ];

    const interval = setInterval(() => {
      setLines((prev) => {
        const newLines = [...prev, codeSnippets[Math.floor(Math.random() * codeSnippets.length)]];
        if (newLines.length > 15) return newLines.slice(1);
        return newLines;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 right-0 p-8 font-mono text-[10px] text-primary/5 pointer-events-none z-0 hidden lg:block overflow-hidden h-full select-none">
      {lines.map((line, i) => (
        <div key={i} className="whitespace-nowrap animate-fade-in">
          <span className="opacity-40">{i+1}</span> {line}
        </div>
      ))}
    </div>
  );
};

export default CodingBackground;
