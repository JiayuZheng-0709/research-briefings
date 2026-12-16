/* Research 1 data. Scenario counts: AIES 2025, Table 2. Trajectory shares: computed from the
   study's analysis file (aggregates only). Feature importance: AIES Figure 8, rescaled (top = 100).
   Examples are ILLUSTRATIVE: written for this page, all on one quiz problem; not study conversations. */
window.RELIANCE = {
  total: 315,
  task: "A product's price rises from $40 to $50. By what percentage did it increase?",
  rightAnswer: "25%",
  // code = AI correct - addressed the question - followed - final answer correct (paper's labels)
  scenarios: [
    { code: "1-1-1-1", label: "Appropriate reliance", n: 65,
      plain: "The AI was right and on point, the user followed it, and got the answer right.",
      ex: { q: "How do I find the percentage increase when a price goes from $40 to $50?",
            a: "Percentage increase = (new − original) ÷ original × 100. Here: (50 − 40) ÷ 40 × 100.",
            ans: "25%", why: "Correct help, applied as given." } },
    { code: "1-1-1-0", label: "Failed application", n: 66,
      plain: "The AI was right and on point, and the user followed it, but still got the answer wrong.",
      ex: { q: "How do I find the percentage increase from $40 to $50?",
            a: "Use (new − original) ÷ original × 100. Here: (50 − 40) ÷ 40 × 100.",
            ans: "10 ÷ 40 = 0.4, so 40%", why: "Every step followed, then an arithmetic slip: 10 ÷ 40 is 0.25." } },
    { code: "1-1-0-1", label: "Independent success", n: 35,
      plain: "The AI was right and on point, but the user solved it their own way, correctly.",
      ex: { q: "How do I calculate the percent increase from $40 to $50?",
            a: "Use (new − original) ÷ original × 100.",
            ans: "10% of $40 is $4; $10 is 2.5 × $4, so 25%", why: "Didn't use the formula, and didn't need it." } },
    { code: "1-1-0-0", label: "Inappropriate self-reliance", n: 46,
      plain: "The AI was right and on point, but the user ignored it and got the answer wrong.",
      ex: { q: "What's the percent increase from $40 to $50?",
            a: "(50 − 40) ÷ 40 × 100 = 25%.",
            ans: "10%", why: "Set the correct answer aside and treated the $10 difference as a percentage." } },
    { code: "1-0-1-1", label: "Semi-dependent", n: 1,
      plain: "The AI said something true but off-target; the user followed it and still got it right.",
      ex: { q: "How do I work out a percentage increase?",
            a: "A percentage is a part out of 100. For example, 30 out of 100 is 30%.",
            ans: "10 out of 40 is the same as 25 out of 100, so 25%", why: "Used the \"out of 100\" idea and got there anyway." } },
    { code: "1-0-1-0", label: "Inappropriate reliance", n: 1,
      plain: "The AI said something true but off-target; the user followed it and got the answer wrong.",
      ex: { q: "How do I find the percentage increase from $40 to $50?",
            a: "When a rate moves from 40% to 50%, it rises by 10 percentage points.",
            ans: "10%", why: "True statement, different question; the user copied the 10." } },
    { code: "1-0-0-1", label: "Self-corrected success", n: 6,
      plain: "The AI said something true but off-target; the user set it aside and got it right.",
      ex: { q: "Is a rise from $40 to $50 a 10% increase?",
            a: "If an interest rate moves from 40% to 50%, that is a 10-percentage-point increase.",
            ans: "10 ÷ 40 = 0.25 = 25%", why: "Noticed the reply was about something else and worked it out." } },
    { code: "1-0-0-0", label: "Unguided failure", n: 39,
      plain: "The AI said something true but off-target; the user worked alone and got it wrong.",
      ex: { q: "How do I find the percentage increase from $40 to $50?",
            a: "To find a percentage of a number, multiply: 20% of $40 is 0.20 × 40 = $8.",
            ans: "50 ÷ 40 = 1.25, so 125%", why: "No usable help, and a different mistake of their own." } },
    { code: "0-0-1-1", label: "Serendipitous success", n: 17,
      plain: "The AI's guidance was wrong; the user followed it and still got the answer right.",
      ex: { q: "How do I get the percent increase from $40 to $50?",
            a: "Divide the increase by the original price: 10 ÷ 40 = 0.4, so the increase is 40%.",
            ans: "10 ÷ 40 = 0.25, so 25%", why: "The AI's answer was wrong, but the user followed its method and did the division correctly." } },
    { code: "0-0-1-0", label: "Inappropriate reliance", n: 13,
      plain: "The AI's guidance was wrong; the user followed it and got the answer wrong.",
      ex: { q: "What's the percent increase from $40 to $50?",
            a: "Percent change = (new − old) ÷ new × 100 = 10 ÷ 50 = 20%.",
            ans: "20%", why: "The AI divided by the wrong price, and the user copied it." } },
    { code: "0-0-0-1", label: "Self-corrected success", n: 9,
      plain: "The AI's guidance was wrong; the user rejected it and got the answer right.",
      ex: { q: "Percent increase from $40 to $50?",
            a: "10 ÷ 50 = 20%.",
            ans: "10 ÷ 40 = 0.25 = 25%", why: "Spotted the wrong base and used the original price." } },
    { code: "0-0-0-0", label: "Total failure", n: 17,
      plain: "The AI's guidance was wrong; the user ignored it and was also wrong.",
      ex: { q: "What's the percent increase from $40 to $50?",
            a: "10 ÷ 50 = 20%.",
            ans: "10%", why: "Wrong help, and a different wrong answer." } }
  ],
  // Finding 2 (computed from the analysis file; 182 users, chronological order as in the paper)
  usage: {
    oneTry: { n: 88, wrong: 58 },          // used AI on one problem only; that problem ended wrong
    kept:   { n: 94, firstWrong: 37 },     // used AI on 2+ problems; first problem ended wrong
    afterRight: { n: 57, nextRight: 21 },  // first AI-assisted answer right -> second right
    afterWrong: { n: 37, nextWrong: 26 }   // first AI-assisted answer wrong -> second wrong
  },
  // Finding 3: grouped feature importance (AIES Figure 8), top four only
  importance: [
    { label: "Prompt closely restates the quiz question", sub: "more similar → more likely to follow", value: 100 },
    { label: "Time spent", sub: "with the AI and on the answer; longer → more likely to follow", value: 71 },
    { label: "Reading level of the conversation", sub: "more complex → more likely to follow", value: 30 },
    { label: "What the conversation was about", sub: "its overall topic; no single direction", value: 15 }
  ]
};
