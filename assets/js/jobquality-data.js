/* Research 2 data. Estimates copied from the published Sage Open article (findings 1–2) and a
   manuscript under review (finding 3). Bars and lines are drawn from these estimates; no numbers
   are shown on the axes. sig: "clear" = p < .05, "weak" = p < .10, "none" = not significant. */
window.JOBQ = {
  // Finding 2: one more year of education, otherwise-similar people (Sage Open Tables 3-4, N = 1,665)
  education: [
    { group: "Objective: what the job offers", rows: [
      { label: "Occupational status", sub: "income, stability, full-time", est: 0.024, sig: "weak" },
      { label: "Job empowerment", sub: "autonomy, managing others", est: 0.049, sig: "clear" },
      { label: "Job environment", sub: "little overtime, protections", est: 0.012, sig: "none" }
    ]},
    { group: "Subjective: how the job feels", rows: [
      { label: "Job satisfaction", sub: "development, economic security", est: 0.035, sig: "clear" },
      { label: "Sense of growth", sub: "work builds confidence, responsibility", est: -0.031, sig: "clear" },
      { label: "Stress and burnout", sub: "strain on health and family", est: 0.020, sig: "none" }
    ]}
  ],
  // Over-qualified vs. matched peers (Sage Open Table 8; three matching methods agree)
  overqualified: [
    { label: "Occupational status", result: "No clear difference" },
    { label: "Job empowerment", result: "No clear difference" },
    { label: "Job satisfaction", result: "No clear difference" },
    { label: "Sense of growth", result: "Lower", hit: true }
  ],
  // Finding 3: coefficients on job efficacy (manuscript under review, N = 1,679)
  expectations: {          // Table 7, Model 6
    expect: 0.257,         // expected a socially recognized good job
    gap: 0.102,            // does not have the good job (n.s.)
    interaction: -0.219    // p < .05
  },
  beliefs: {               // Table 8, Model 4; belief scale runs -3 to 9
    min: -3, max: 9,
    overq: 0.167,          // over-qualified (n.s.)
    belief: 0.133,         // per scale point, p < .01
    interaction: -0.081    // p < .05
  }
};
