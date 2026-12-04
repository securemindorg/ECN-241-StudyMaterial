/**
 * ============================================================================
 * UTICA UNIVERSITY — ECN 241 STATISTICS PRACTICE FINAL JEOPARDY
 * External Questions Data File (Derived from ECN 241 Practice Final Exam)
 * ============================================================================
 */

window.ECN241_JEOPARDY_DATA = {
  courseCode: "ECN 241 • Business Statistics",
  gameTitle: "Practice Final Review Jeopardy",
  institution: "Utica University",
  categories: [
    {
      category: "Hypothesis Testing Basics",
      questions: [
        {
          value: 100,
          q: "Which term describes a statement about a population parameter assumed to be true unless sample evidence provides sufficient proof otherwise?",
          a: "What is the Null Hypothesis (H0)?"
        },
        {
          value: 200,
          q: "In hypothesis testing, what is a Type I Error (Alpha risk)?",
          a: "What is rejecting a null hypothesis when it is actually true?"
        },
        {
          value: 300,
          q: "What is the statistical definition of a Type II Error (Beta risk)?",
          a: "What is failing to reject a null hypothesis when it is actually false?"
        },
        {
          value: 400,
          q: "Utica Credit Union's average phishing click rate has historically been 12%. After launching training, the CISO tests whether the new average click rate μ is strictly LOWER than 12%. How are H0 and H1 formulated?",
          a: "What is H0: μ ≥ 12% vs. H1: μ < 12% (lower-tailed test)?",
          note: "The tested claim ('strictly lower than 12%') goes in H1; H0 holds the equality/status quo."
        },
        {
          value: 500,
          q: "A hospital research board keeps sample size n fixed and tightens α from 0.05 to 0.01 to guard against false positives. What happens to Type II error risk (β) and statistical power (1 − β)?",
          a: "What is Type II error risk (β) increases and statistical power decreases?",
          note: "For a fixed n, lowering α reduces Type I error risk but makes it harder to reject a false H0."
        }
      ]
    },
    {
      category: "p-Values & Tests in Action",
      questions: [
        {
          value: 100,
          q: "How is the p-value formally defined in hypothesis testing?",
          a: "What is the probability, assuming H0 is true, of obtaining a test statistic as extreme or more extreme than the one observed?"
        },
        {
          value: 200,
          q: "Utica Foods tests H0: μ = 16.0 oz vs. H1: μ ≠ 16.0 oz on cereal boxes. A sample of n = 49 yields a two-tailed p-value of 0.0198. At α = 0.05, what is the statistical decision?",
          a: "What is Reject H0 (because p-value 0.0198 < α 0.05)?",
          note: "There is statistically significant evidence that mean weight differs from 16.0 oz."
        },
        {
          value: 300,
          q: "An engineer runs Excel's Two-Sample t-Test to see if Machine A and Machine B have DIFFERENT mean output speeds (H0: μA = μB vs. H1: μA ≠ μB) at α = 0.05. Excel prints P(T<=t) one-tail = 0.034 and P(T<=t) two-tail = 0.068. What is the decision?",
          a: "What is Fail to reject H0 (because the two-tail p-value 0.068 > 0.05)?",
          note: "Because H1 uses ≠ ('different'), evaluate the two-tail p-value."
        },
        {
          value: 400,
          q: "Campus Dining surveys the EXACT SAME 35 students before a menu redesign and four weeks after. Which Excel Analysis ToolPak test is appropriate?",
          a: "What is t-Test: Paired Two Sample for Means?",
          note: "Repeated measurements on the same subjects form matched/dependent pairs."
        },
        {
          value: 500,
          q: "A supplier claims a solar panel defect rate of p0 = 0.10. You inspect n = 100 panels and find 16 defective (p̂ = 0.16). Using SE = √[p0(1 − p0)/n], what is the z test statistic?",
          a: "What is z = +2.00?",
          note: "SE = √[(0.10 × 0.90) / 100] = 0.03; z = (0.16 − 0.10) / 0.03 = +2.00."
        }
      ]
    },
    {
      category: "Continuous & Normal Dist.",
      questions: [
        {
          value: 100,
          q: "For any continuous random variable X, what is the exact probability that X equals a single specific point value, P(X = c)?",
          a: "What is 0 (zero)?"
        },
        {
          value: 200,
          q: "Freight arrival delays follow a Continuous Uniform distribution from a = 10 to b = 30 minutes. What is P(15 ≤ X ≤ 23)?",
          a: "What is 0.40 (or 40%)?",
          note: "(23 − 15) / (30 − 10) = 8 / 20 = 0.40."
        },
        {
          value: 300,
          q: "Annual returns for a balanced fund are normally distributed with μ = 8.0% and σ = 2.5%. What is the Z-score of a 13.0% return?",
          a: "What is Z = +2.00?",
          note: "Z = (13.0 − 8.0) / 2.5 = 5.0 / 2.5 = +2.00."
        },
        {
          value: 400,
          q: "Online order totals are normally distributed with μ = $120 and σ = $15. Using the Empirical Rule, approximately what percentage of orders fall between $90 and $150?",
          a: "What is approximately 95%?",
          note: "$90 is μ − 2σ and $150 is μ + 2σ."
        },
        {
          value: 500,
          q: "Weekly store revenue is normal with μ = $50,000 and σ = $5,000. Excel's =NORM.DIST(55000, 50000, 5000, TRUE) returns 0.8413. What is the probability weekly revenue EXCEEDS $55,000?",
          a: "What is 0.1587 (or 15.87%)?",
          note: "NORM.DIST(..., TRUE) gives the left tail P(X ≤ 55,000); right tail = 1 − 0.8413 = 0.1587."
        }
      ]
    },
    {
      category: "Probability & Discrete Models",
      questions: [
        {
          value: 100,
          q: "Which discrete distribution models the number of successes in n independent trials, each with two outcomes and a constant probability p?",
          a: "What is the Binomial Distribution?"
        },
        {
          value: 200,
          q: "A survey shows 60% of firms offer remote work, 50% offer tuition reimbursement, and 30% offer BOTH. What is the probability a random firm offers remote work OR tuition reimbursement?",
          a: "What is 0.80 (or 80%)?",
          note: "P(R ∪ T) = 0.60 + 0.50 − 0.30 = 0.80."
        },
        {
          value: 300,
          q: "A consulting team submits proposals to 2 independent clients, each with a 0.30 win probability. What is the probability of winning AT LEAST ONE contract?",
          a: "What is 0.51 (or 51%)?",
          note: "1 − P(zero wins) = 1 − (0.70)² = 1 − 0.49 = 0.51."
        },
        {
          value: 400,
          q: "A startup investment has three 1-year profit outcomes: +$400,000 (p = 0.30), +$100,000 (p = 0.50), and −$200,000 (p = 0.20). What is Expected Value E(X)?",
          a: "What is $130,000?",
          note: "400,000(0.30) + 100,000(0.50) − 200,000(0.20) = $130,000."
        },
        {
          value: 500,
          q: "At Harbor Point Bank, 40% of business applicants have a credit score above 720, and 32% of all applicants BOTH score above 720 AND get prime approval. Given a score above 720, what is P(Prime Approval | Score > 720)?",
          a: "What is 0.800 (or 80%)?",
          note: "P(A | B) = P(A ∩ B) / P(B) = 0.32 / 0.40 = 0.80."
        }
      ]
    },
    {
      category: "Sampling & Estimation",
      questions: [
        {
          value: 100,
          q: "What is the Standard Error of the Mean (σ_x̄) formula for a sample of size n from a population with standard deviation σ?",
          a: "What is σ / √n?"
        },
        {
          value: 200,
          q: "Campus researchers divide the registrar list into Freshmen, Sophomores, Juniors, and Seniors and draw a random sample from EVERY class. Which sampling method is this?",
          a: "What is Stratified Random Sampling?"
        },
        {
          value: 300,
          q: "Individual customer orders are right-skewed with μ = $85 and σ = $40. By the Central Limit Theorem, what describes x̄ for random samples of n = 100?",
          a: "What is approximately Normal with mean $85 and standard error $4.00?",
          note: "n = 100 ≥ 30; SE = 40 / √100 = $4.00."
        },
        {
          value: 400,
          q: "A quality engineer measures n = 25 precision bolts from a normal batch with UNKNOWN σ and sample s = 0.4 mm. Which distribution and degrees of freedom apply to a 95% confidence interval?",
          a: "What is Student's t-distribution with df = 24?",
          note: "df = n − 1 = 25 − 1 = 24 when σ is unknown."
        },
        {
          value: 500,
          q: "A random sample of n = 100 regional analysts has x̄ = $72,000 and σ = $10,000. Using z = 1.96, what is the 95% Confidence Interval for μ?",
          a: "What is [$70,040, $73,960]?",
          note: "SE = $10,000 / 10 = $1,000; ME = 1.96 × $1,000 = $1,960; $72,000 ± $1,960."
        }
      ]
    }
  ]
};