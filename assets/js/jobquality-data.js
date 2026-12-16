/* Briefing 2 data. Estimates and standard errors are copied from the published
   SAGE Open article and a manuscript under review.
   95% intervals = estimate ± 1.96 × SE, computed from the rounded published values.
   sig: "p05" = p < .05 (solid marker), "p10" = p < .10 (hollow), "ns" = not significant. */
window.JOBQ = {
  education: {
    unit: "SD change per additional year of education",
    n: 1665,
    groups: [
      { name: "Objective job quality", rows: [
        { key: "status", label: "Occupational status", sub: "income, stability, position", est: 0.024, se: 0.013, sig: "p10" },
        { key: "empower", label: "Job empowerment", sub: "autonomy, managerial authority", est: 0.049, se: 0.016, sig: "p01" },
        { key: "env", label: "Work environment", sub: "overtime, protections, benefits", est: 0.012, se: 0.016, sig: "ns" }
      ]},
      { name: "Subjective work experience", rows: [
        { key: "sat", label: "Job satisfaction", sub: "career development, economic security", est: 0.035, se: 0.015, sig: "p05" },
        { key: "eff", label: "Job efficacy", sub: "confidence, responsibility, connections, value", est: -0.031, se: 0.016, sig: "p05" },
        { key: "neg", label: "Negative affect", sub: "strain, burnout (higher = worse)", est: 0.020, se: 0.015, sig: "ns", reverse: true }
      ]}
    ],
    axis: { min: -0.08, max: 0.10, ticks: [-0.05, 0, 0.05, 0.10] }
  },
  matching: {
    unit: "SD difference, over-qualified vs. matched comparison workers",
    methods: ["Nearest neighbor", "Radius", "Kernel"],
    rows: [
      { label: "Occupational status", est: [-0.001, -0.011, 0.004], se: [0.079, 0.078, 0.074], sig: ["ns", "ns", "ns"] },
      { label: "Job empowerment", est: [0.094, 0.131, 0.103], se: [0.074, 0.074, 0.073], sig: ["ns", "p10", "ns"] },
      { label: "Job satisfaction", est: [0.016, 0.026, 0.022], se: [0.072, 0.073, 0.068], sig: ["ns", "ns", "ns"] },
      { label: "Job efficacy", est: [-0.199, -0.206, -0.211], se: [0.082, 0.078, 0.083], sig: ["p05", "p01", "p05"] }
    ],
    axis: { min: -0.40, max: 0.30, ticks: [-0.2, 0, 0.2] }
  },
  moderators: {
    expectations: { label: "Expected a good job × does not have one", est: -0.219, se: 0.099, sig: "p05" },
    beliefs: { label: "Over-qualified × meritocratic work beliefs (per scale point)", est: -0.081, se: 0.034, sig: "p05" },
    axis: { min: -0.45, max: 0.10, ticks: [-0.4, -0.2, 0] }
  }
};
