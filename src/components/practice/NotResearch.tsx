/** The reminder that internal and simulated feedback is not research with users. */
export function NotResearch() {
  return (
    <aside aria-labelledby="not-research" className="max-w-read rounded-md border-l-4 border-ink bg-wash p-4">
      <h2 id="not-research" className="font-semibold">What does not count as user research</h2>
      <p className="mt-1 text-ink-2">
        Stakeholder feedback, internal reviews, expert evaluations and AI-simulated users can be useful, but none of them is
        equivalent to research with people who represent your users. They tell you what colleagues, experts or a model
        think. Treat their output as assumptions to test, and say so when you present it.
      </p>
    </aside>
  );
}
