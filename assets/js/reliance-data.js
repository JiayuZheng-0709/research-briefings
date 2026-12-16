/* Briefing 1 data. Every number traces to the published AIES 2025 paper.
   Examples are ILLUSTRATIVE: written for this
   briefing to show each pattern; they are not study conversations.         */
window.RELIANCE = {
  total: 315,
  tasks: {
    A: "A product's price rises from $40 to $50. By what percentage did the price increase?",
    B: "A train travels 150 km in 2.5 hours. What is its average speed in meters per second?"
  },
  // code = AI correct - relevant - followed - final answer correct
  scenarios: [
    {
      code: "1-1-1-1", label: "Appropriate reliance", n: 65, pct: 20.63,
      plain: "The AI's guidance was correct and on point, the person followed it, and the final answer was right.",
      stage: "none", breakdown: "Nothing broke down. This is the outcome effective AI use should produce.",
      action: "Treat this as the target state. Studying what these interactions have in common could inform onboarding and training.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I find the percentage increase when a price goes from $40 to $50?"],
            ["ai", "Percentage increase = (new − original) ÷ original × 100. Here: (50 − 40) ÷ 40 × 100."]],
          answer: "25%", correct: true,
          why: "The guidance was correct and answered the question; the person applied it as given." },
        { task: "B", turns: [
            ["person", "A train covers 150 km in 2.5 hours. How do I get its speed in m/s?"],
            ["ai", "Divide distance by time to get km/h (150 ÷ 2.5 = 60), then divide by 3.6 to convert km/h to m/s."]],
          answer: "60 ÷ 3.6 ≈ 16.7 m/s", correct: true,
          why: "Correct, relevant steps, followed through to the right answer." }
      ]
    },
    {
      code: "1-1-1-0", label: "Failed application", n: 66, pct: 20.95,
      plain: "The AI's guidance was correct and on point, and the person followed it, but the final answer was still wrong.",
      stage: "application", breakdown: "Applying the advice. The help was right and the person used it, but made an error while carrying it out.",
      action: "Task-specific training and worked examples, plus simple built-in checks (units, orders of magnitude, a quick recalculation) before work is submitted.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I find the percentage increase from $40 to $50?"],
            ["ai", "Use (new − original) ÷ original × 100. Here: (50 − 40) ÷ 40 × 100."]],
          answer: "10 ÷ 40 = 0.4, so 40%", correct: false,
          why: "The person followed every step but made an arithmetic slip: 10 ÷ 40 is 0.25, not 0.4." },
        { task: "B", turns: [
            ["person", "A train covers 150 km in 2.5 hours. How do I get its speed in m/s?"],
            ["ai", "Divide distance by time to get km/h, then divide by 3.6 to convert to m/s."]],
          answer: "150 ÷ 2.5 = 60; 60 ÷ 3.6 = 1.67 m/s", correct: false,
          why: "Both steps were followed, but the last division misplaced the decimal (16.7, not 1.67)." }
      ]
    },
    {
      code: "1-1-0-1", label: "Independent success", n: 35, pct: 11.11,
      plain: "The AI's guidance was correct and on point, but the person took their own route and still got it right.",
      stage: "none", breakdown: "Nothing broke down. The person did not need the AI to succeed.",
      action: "Not following the AI is not a failure. Adoption metrics that reward acceptance alone would misread people who solved the problem their own way.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I calculate the percent increase from $40 to $50?"],
            ["ai", "Use (new − original) ÷ original × 100."]],
          answer: "10% of $40 is $4; $10 is 2.5 × $4, so 25%", correct: true,
          why: "The AI's formula was correct, but the person worked in 10% steps instead of using it." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h into m/s?"],
            ["ai", "Divide the km/h value by 3.6."]],
          answer: "150,000 m ÷ 9,000 s ≈ 16.7 m/s", correct: true,
          why: "The person converted distance and time separately instead of using the AI's shortcut." }
      ]
    },
    {
      code: "1-1-0-0", label: "Inappropriate self-reliance", n: 46, pct: 14.60,
      plain: "The AI's guidance was correct and on point, but the person set it aside and got the answer wrong.",
      stage: "evaluation", breakdown: "Judging the advice. Good help was available, but the person did not trust or recognize it.",
      action: "Support calibrated trust: help people judge when AI guidance is reliable, and prompt them to compare their own answer with the AI's before discarding it.",
      examples: [
        { task: "A", turns: [
            ["person", "What's the percent increase from $40 to $50?"],
            ["ai", "(50 − 40) ÷ 40 × 100 = 25%."]],
          answer: "10%", correct: false,
          why: "The AI was right, but the person went with their own answer, treating the $10 difference as a percentage." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h into m/s?"],
            ["ai", "Divide by 3.6: 60 ÷ 3.6 ≈ 16.7 m/s."]],
          answer: "60 × 3.6 = 216 m/s", correct: false,
          why: "The person ignored the correct instruction and multiplied instead of dividing." }
      ]
    },
    {
      code: "1-0-1-1", label: "Semi-dependent", n: 1, pct: 0.32,
      plain: "The AI said something correct but off-target; the person followed it anyway and got the answer right.",
      stage: "guidance-ok", breakdown: "The guidance missed the question, but the outcome was fine.",
      action: "Extremely rare here (1 conversation), so not a basis for action on its own.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I work out a percentage increase?"],
            ["ai", "A percentage is a part out of 100. For example, 30 out of 100 is 30%."]],
          answer: "10 out of 40 is the same as 25 out of 100, so 25%", correct: true,
          why: "The reply was true but did not explain percent change; the person used its \"out of 100\" idea and still got it right." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h into m/s?"],
            ["ai", "Speed is distance over time. A runner who covers 100 meters in 10 seconds is moving at 10 m/s."]],
          answer: "150,000 m ÷ 9,000 s ≈ 16.7 m/s", correct: true,
          why: "The reply did not explain the conversion asked about, but the person followed its meters-and-seconds example." }
      ]
    },
    {
      code: "1-0-1-0", label: "Inappropriate reliance", variant: "AI correct but off-target", n: 1, pct: 0.32,
      plain: "The AI said something correct but off-target; the person followed it and got the answer wrong.",
      stage: "evaluation", breakdown: "Judging the advice. The reply was true but beside the point, and the person used it anyway.",
      action: "Prompting practice that keeps the AI on the actual task, such as stating the full problem and the goal. Very rare here (1 conversation).",
      examples: [
        { task: "A", turns: [
            ["person", "How do I find the percentage increase from $40 to $50?"],
            ["ai", "When a rate moves from 40% to 50%, it rises by 10 percentage points."]],
          answer: "10%", correct: false,
          why: "The AI explained percentage points, which is true but a different question; the person copied the 10." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h into meters per second?"],
            ["ai", "60 km/h is about 37.3 miles per hour."]],
          answer: "37.3 m/s", correct: false,
          why: "The conversion was correct but to the wrong unit; the person used it anyway." }
      ]
    },
    {
      code: "1-0-0-1", label: "Self-corrected success", variant: "AI correct but off-target", n: 6, pct: 1.90,
      plain: "The AI said something correct but off-target; the person set it aside and got the answer right.",
      stage: "guidance-ok", breakdown: "The guidance missed the question; the person recovered on their own.",
      action: "People can spot off-target help. Better prompting habits could save them the detour.",
      examples: [
        { task: "A", turns: [
            ["person", "Is a rise from $40 to $50 a 10% increase?"],
            ["ai", "If an interest rate moves from 40% to 50%, that is a 10-percentage-point increase."]],
          answer: "10 ÷ 40 = 0.25 = 25%", correct: true,
          why: "The AI answered a related but different question; the person recognized that and worked it out." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h into m/s?"],
            ["ai", "60 km/h is about 37.3 miles per hour."]],
          answer: "60 ÷ 3.6 ≈ 16.7 m/s", correct: true,
          why: "The mph conversion did not help; the person ignored it and converted correctly." }
      ]
    },
    {
      code: "1-0-0-0", label: "Unguided failure", n: 39, pct: 12.38,
      plain: "The AI said something correct but off-target; the person did not use it and got the answer wrong.",
      stage: "guidance", breakdown: "Getting useful guidance. The reply missed what the person asked, and the person then failed on their own.",
      action: "Teach people to give task context and to re-ask when a reply misses the point; tools can ask clarifying questions when a request is ambiguous.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I find the percentage increase from $40 to $50?"],
            ["ai", "To find a percentage of a number, multiply: 20% of $40 is 0.20 × 40 = $8."]],
          answer: "50 ÷ 40 = 1.25, so 125%", correct: false,
          why: "The AI explained \"percent of,\" not \"percent increase\"; the person worked alone and made a different error." },
        { task: "B", turns: [
            ["person", "How do I change 60 km/h into m/s?"],
            ["ai", "Speed measures how fast something moves; unlike velocity, it has no direction."]],
          answer: "60 × 3.6 = 216 m/s", correct: false,
          why: "True but beside the point; without usable help, the person converted in the wrong direction." }
      ]
    },
    {
      code: "0-0-1-1", label: "Serendipitous success", n: 17, pct: 5.40,
      plain: "The AI's guidance was wrong; the person followed it and still ended up with the right answer.",
      stage: "guidance-ok", breakdown: "Flawed guidance, hidden by a correct outcome.",
      action: "Outcome metrics alone can hide AI errors. Review the quality of the guidance itself, not only whether the final result was right.",
      examples: [
        { task: "A", turns: [
            ["person", "How do I get the percent increase from $40 to $50?"],
            ["ai", "Divide the increase by the original price and multiply by 100. (Dividing by the new price gives the same result.)"]],
          answer: "(50 − 40) ÷ 40 × 100 = 25%", correct: true,
          why: "The AI's aside was false (dividing by $50 gives 20%), but its main rule was right, and following it gave the correct answer." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h to m/s?"],
            ["ai", "Divide by 3.6, because 1 km/h equals 3.6 m/s."]],
          answer: "60 ÷ 3.6 ≈ 16.7 m/s", correct: true,
          why: "The AI's explanation was backwards (1 m/s equals 3.6 km/h), but its rule was right, and following it gave the correct answer." }
      ]
    },
    {
      code: "0-0-1-0", label: "Inappropriate reliance", variant: "AI incorrect", n: 13, pct: 4.13,
      plain: "The AI's guidance was wrong; the person followed it and got the answer wrong.",
      stage: "evaluation", breakdown: "Judging the advice. Wrong guidance was accepted without checking. This was rarer than dismissing good advice (46 conversations).",
      action: "Verification support where it matters most: quick checks of AI output and clear signals that AI answers can be wrong.",
      examples: [
        { task: "A", turns: [
            ["person", "What's the percent increase from $40 to $50?"],
            ["ai", "Percent change = (new − old) ÷ new × 100 = 10 ÷ 50 = 20%."]],
          answer: "20%", correct: false,
          why: "The AI used the wrong base, and the person copied its answer." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h to m/s?"],
            ["ai", "Multiply by 3.6: 60 × 3.6 = 216 m/s."]],
          answer: "216 m/s", correct: false,
          why: "The AI's rule was backwards, and the person accepted a speed of about 780 km/h for a train." }
      ]
    },
    {
      code: "0-0-0-1", label: "Self-corrected success", variant: "AI incorrect", n: 9, pct: 2.86,
      plain: "The AI's guidance was wrong; the person rejected it and got the answer right.",
      stage: "guidance-ok", breakdown: "Flawed guidance that the person caught.",
      action: "The skill of catching AI errors exists. Capturing and teaching it, for example as quick sanity checks, could spread it.",
      examples: [
        { task: "A", turns: [
            ["person", "Percent increase from $40 to $50?"],
            ["ai", "10 ÷ 50 = 20%."]],
          answer: "10 ÷ 40 = 0.25 = 25%", correct: true,
          why: "The person noticed the AI divided by the new price and used the original price instead." },
        { task: "B", turns: [
            ["person", "60 km/h in m/s?"],
            ["ai", "Multiply by 3.6: 216 m/s."]],
          answer: "60 ÷ 3.6 ≈ 16.7 m/s", correct: true,
          why: "216 m/s is about 780 km/h, impossible for this train; the person caught the error and divided instead." }
      ]
    },
    {
      code: "0-0-0-0", label: "Total failure", n: 17, pct: 5.40,
      plain: "The AI's guidance was wrong; the person did not use it and also got the answer wrong.",
      stage: "guidance", breakdown: "Getting useful guidance. The AI was wrong, and the person also failed on their own.",
      action: "Route these tasks to human expertise, and improve tool coverage for task types where both fail.",
      examples: [
        { task: "A", turns: [
            ["person", "What's the percent increase from $40 to $50?"],
            ["ai", "10 ÷ 50 = 20%."]],
          answer: "10%", correct: false,
          why: "The AI was wrong, and the person's own answer was wrong in a different way." },
        { task: "B", turns: [
            ["person", "How do I convert 60 km/h to m/s?"],
            ["ai", "Multiply by 3.6: 60 × 3.6 = 216 m/s."]],
          answer: "60 m/s", correct: false,
          why: "The person rejected the faulty rule but then skipped the conversion entirely." }
      ]
    }
  ],
  // Selected two-step sequences (people, of 182) from the paper's Table 3
  trajectories: [
    { group: "Positive sequences", items: [
      { steps: ["Appropriate reliance", "Appropriate reliance"], n: 3 },
      { steps: ["Independent success", "Appropriate reliance"], n: 3 } ] },
    { group: "Stuck in failure", items: [
      { steps: ["Inappropriate self-reliance", "Failed application"], n: 5 },
      { steps: ["Failed application", "Failed application"], n: 3 } ] },
    { group: "Success, then failure", items: [
      { steps: ["Appropriate reliance", "Failed application"], n: 4 },
      { steps: ["Independent success", "Unguided failure"], n: 4 } ] }
  ],
  models: [
    { label: "Majority-class baseline", sub: "always guess \"followed\"", value: 0.52, kind: "baseline" },
    { label: "Conversation text only", sub: "best: random forest", value: 0.714, kind: "model" },
    { label: "Behavioral signals only", sub: "best: logistic regression", value: 0.778, kind: "model" },
    { label: "Behavior + text", sub: "best: random forest, XGBoost", value: 0.778, kind: "model" }
  ],
  // Relative grouped mean |SHAP| from the paper's Figure 8 (XGBoost), top group = 100. Read from the figure; approximate (question type 2.3, cluster 1.6, Bloom 0.4, subject and prior-reply similarity ≈ 0).
  importance: [
    { label: "Prompt similar to the quiz question", value: 100, dir: "more similar → more likely to follow" },
    { label: "Time on task", value: 71, dir: "longer → more likely to follow" },
    { label: "Language complexity", value: 30, dir: "more complex → more likely to follow" },
    { label: "Conversation content (text embeddings)", value: 15, dir: "" },
    { label: "Five other features", value: 2, display: "<3", dir: "each near zero", note: "Question type, topic cluster, cognitive level, subject, and similarity to the AI's previous reply" }
  ]
};
