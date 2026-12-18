import { ToolExtendedContent } from './toolExtendedContentTypes';

export const STUDENT_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = {
  'percentage-calculator': {
    heroTag: 'Percent Formulas · Part, Share & Change',
    heroBenefits: [
      { title: 'Three Modes', subtitle: 'X% of Y, Share, % Change' },
      { title: 'Instant Answers', subtitle: 'Updates as you type' },
      { title: 'Browser Math', subtitle: 'Runs locally in tab' },
    ],
    preview: {
      title: 'Quick Formula',
      controlLabel: 'Worked Examples',
      controlValue: '15% of 240 = 36 · 45/180 = 25%',
      secondaryLabel: 'Core Formulas',
      secondaryValue: '(X / 100) × Y  &  (X / Y) × 100',
      progressPercent: 80,
      ctaLabel: 'Calculate Percentages',
    },
    tips: [
      {
        label: 'Match the Mode to Your Question',
        detail: 'Use "What is X% of Y?" for parts of a whole (15% of 240 = 36), "X is what % of Y?" for ratios (45 of 180 = 25%), and "% Increase / Decrease" for changes over time.',
      },
      {
        label: 'Check Direction Signs in % Change',
        detail: 'Comparing 120 to 150 displays +25%, whereas 150 to 120 shows a decrease relative to the starting baseline.',
      },
      {
        label: 'Distinguish Percentage Change From Percentage Points',
        detail: 'Moving from 10% to 15% is a 5 percentage-point rise, which represents a 50% relative increase—keep both concepts distinct.',
      },
      {
        label: 'Handle Zero Denominators Cleanly',
        detail: 'If the base total Y in Mode 2 or Initial value in Mode 3 is zero, the result defaults safely to 0% rather than producing NaN.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Discounts & Tax' },
      { icon: 'graduation', label: 'Quiz Ratios' },
      { icon: 'file', label: 'Budget Splits' },
      { icon: 'globe', label: 'Comparison Rates' },
    ],
    limitations: [
      'A base value of zero in Mode 2 or Mode 3 cannot produce a conventional percentage share or growth rate and falls back to 0%.',
      'Percentage change measures relative difference rather than arithmetic percentage-point difference.',
      'Does not chain weighted syllabus categories—use Grade Calculator for multi-part course grades.',
      'Uses standard double-precision JavaScript floating-point arithmetic.',
    ],
    quickFixes: [
      {
        symptom: 'Need directional growth steps and multiplier between V₁ and V₂?',
        solution: 'Use the dedicated Percentage Increase Calculator with scenario presets.',
        linkSlug: 'percentage-increase-calculator',
        linkText: 'Open % Increase',
      },
      {
        symptom: 'Calculating marks out of total test points?',
        solution: 'Track single or multi-subject scores directly in Marks Percentage Calculator.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    methodologyFallback: {
      heading: 'The Three Core Percentage Equations',
      intro: 'Every everyday percentage task maps cleanly to one of three deterministic formulas.',
      cards: [
        {
          title: 'Part of a Whole & Share Equations',
          body: 'Part = (X ÷ 100) × Y calculates a percentage of a value (e.g., 15% of 240 = 36), while Share % = (X ÷ Y) × 100 expresses one value out of another (e.g., 45 of 180 = 25%).',
        },
        {
          title: 'Directional % Change Equation',
          body: 'Change % = ((Final − Initial) ÷ Initial) × 100 compares the net difference against the original starting amount.',
        },
      ],
      privacyNote: 'All numbers evaluate locally inside your browser tab without external storage.',
    },
    faqs: [
      {
        question: 'How do I find what percentage one number is of another?',
        answer: 'Use the second calculator mode ("X is what % of Y?")—it divides your part value X by the total Y and multiplies by 100 (for example, 45 ÷ 180 × 100 = 25%).',
      },
      {
        question: 'What is the difference between percentage change and percentage points?',
        answer: 'Percentage change compares relative difference against a starting baseline, whereas percentage points measure the direct arithmetic difference between two percentages (e.g., rising from 10% to 15% is +5 percentage points, or a +50% relative increase).',
      },
      {
        question: 'Why does adding 20% then subtracting 20% give less than the original number?',
        answer: 'Because the 20% decrease applies to the larger inflated total rather than the original starting value (100 → 120 → 96).',
      },
      {
        question: 'Can I enter decimal inputs like 7.25% sales tax?',
        answer: 'Yes. All three percentage modes support decimal inputs and round outputs cleanly.',
      },
    ],
  },
  'gpa-calculator': {
    heroTag: 'Term Grade Point · 4.0, 4.33 & 5.0 Scales',
    heroBenefits: [
      { title: '3 Scale Modes', subtitle: '4.0, 4.33 Honors, 5.0' },
      { title: 'Credit Weighted', subtitle: 'Accurate quality points' },
      { title: 'Dynamic Rows', subtitle: 'Add/remove courses freely' },
    ],
    preview: {
      title: 'Semester GPA',
      controlLabel: 'Worked Example',
      controlValue: '35.8 Quality Pts / 10 Credits',
      secondaryLabel: 'Calculated GPA',
      secondaryValue: '3.58 GPA (∑(Pts × Cr) / ∑Cr)',
      progressPercent: 88,
      ctaLabel: 'Calculate Term GPA',
    },
    tips: [
      {
        label: 'Pick Your Institution’s Exact Scale First',
        detail: 'Choose Standard 4.0 (A+/A = 4.0), Honors 4.33 (A+ = 4.33), or 5.0 Scale before assigning course letter grades.',
      },
      {
        label: 'Use Real Credit Hours for Every Course',
        detail: 'A 4-credit computing course contributes more quality points than a 3-credit seminar in a credit-weighted GPA.',
      },
      {
        label: 'Verify Grade-Point Equivalents With Your School',
        detail: 'Institutions sometimes assign different points to plus/minus grades (like A- or B+); confirm your registrar’s official scale.',
      },
      {
        label: 'Combine Multiple Semesters Afterward',
        detail: 'Once you have semester GPAs, weight them across multiple terms inside CGPA Calculator.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'College Semesters' },
      { icon: 'calculator', label: 'AP / Honors High School' },
      { icon: 'file', label: 'Scholarship Checks' },
      { icon: 'sliders', label: 'What-If Planning' },
    ],
    limitations: [
      'Letter-to-point equivalents vary by university and high school—confirm your institution’s published grading policy.',
      'Pass/Fail or Audit courses without GPA weight should be omitted from GPA course entries.',
      'Uses local browser storage for convenience when reloading rather than remote accounts.',
      'Verify official transcript calculations through your academic registrar.',
    ],
    quickFixes: [
      {
        symptom: 'Combining semester GPAs across 2 or more completed terms?',
        solution: 'Calculate credit-weighted cumulative standing inside CGPA Calculator.',
        linkSlug: 'cgpa-calculator',
        linkText: 'Open CGPA Calculator',
      },
      {
        symptom: 'Checking what final exam score you need inside one class?',
        solution: 'Calculate required syllabus exam scores in Grade Calculator.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
    ],
    faqs: [
      {
        question: 'How is credit-weighted GPA calculated?',
        answer: 'Multiply each course’s grade points by its credit hours to find quality points, sum all quality points (e.g., 12 + 9 + 14.8 = 35.8), and divide by total credit hours (35.8 ÷ 10 = 3.58).',
      },
      {
        question: 'Does an A+ count as 4.33 or 4.0?',
        answer: 'On Standard 4.0 scales, A and A+ both award 4.0; on Honors 4.33 scales, A+ awards 4.33. Choose whichever scale matches your institution.',
      },
      {
        question: 'Should Pass/Fail courses be added?',
        answer: 'No—non-graded Pass/Fail courses normally do not carry quality points and are excluded from GPA calculations.',
      },
      {
        question: 'How is GPA Calculator different from CGPA Calculator?',
        answer: 'GPA Calculator combines individual courses and letter grades for a term, while CGPA Calculator weights multiple completed semester GPAs across 4.0, 5.0, or 10.0 scales.',
      },
    ],
  },
  'study-timer': {
    heroTag: 'Focus Stopwatch · Preset & Custom Sessions',
    heroBenefits: [
      { title: 'Flexible Durations', subtitle: '1–180m work / 1–60m break' },
      { title: 'Web Audio Alert', subtitle: 'Muteable bell chime' },
      { title: 'Session Counter', subtitle: 'Tracks completed blocks' },
    ],
    preview: {
      title: 'Study Plan Example',
      controlLabel: 'Custom Block',
      controlValue: '40m Focus / 10m Break',
      secondaryLabel: 'Preset Modes',
      secondaryValue: '25m Pomodoro · 5m · 15m',
      progressPercent: 75,
      ctaLabel: 'Start Study Timer',
    },
    tips: [
      {
        label: 'Match Block Length to the Task',
        detail: 'Reviewing flashcards suits shorter 25-minute blocks, whereas problem sets or essay drafts benefit from 40–50 minute custom sessions.',
      },
      {
        label: 'Define One Concrete Goal Per Session',
        detail: 'Dedicate each countdown to finishing a specific chapter or exercise set rather than an open-ended block of time.',
      },
      {
        label: 'Watch Browser Sleep & Background Rules',
        detail: 'Device sleep, inactive tabs, or strict mobile power savers can affect countdown timing and chimes—keep your screen awake while studying.',
      },
      {
        label: 'Try Fixed Pomodoro Cycles Too',
        detail: 'Switch to Pomodoro Timer if you want dedicated 25/5/15 cycles with automatic 4-round long-break scheduling.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Exam Revision' },
      { icon: 'clock', label: 'Deep Reading' },
      { icon: 'code', label: 'Coding Sprints' },
      { icon: 'file', label: 'Essay Drafting' },
    ],
    limitations: [
      'Device sleep, inactive tabs, or browser background throttling can pause or delay timer intervals and audio notifications.',
      'Clicking Start unlocks browser Web Audio for the completion bell; muted tabs or device volume off will silence the chime.',
      'Session counts live in tab memory without long-term cross-device history.',
      'Tracks countdown duration rather than measuring study comprehension or quality.',
    ],
    quickFixes: [
      {
        symptom: 'Want fixed 25/5/15 Pomodoro cycle tracking?',
        solution: 'Open Pomodoro Timer for classic 4-session Pomodoro rounds.',
        linkSlug: 'pomodoro-timer',
        linkText: 'Open Pomodoro Timer',
      },
      {
        symptom: 'Estimating how long a reading assignment will take?',
        solution: 'Paste the text into Reading Time Calculator to plan your study blocks.',
        linkSlug: 'reading-time-calculator',
        linkText: 'Estimate Reading Time',
      },
    ],
    methodologyFallback: {
      heading: 'How Study Timer Controls & Audio Chimes Work',
      intro: 'Timer ticks synchronize against browser intervals with customizable work/break lengths and synthesized Web Audio completion bells.',
      cards: [
        {
          title: 'Preset & Custom Intervals',
          body: 'Switch between Pomodoro (25m), Short Break (5m), Long Break (15m), or Custom intervals (1–180 min work and 1–60 min break).',
        },
        {
          title: 'Synthesized Web Audio Bell',
          body: 'Generates a gentle Web Audio chime cleanly when reaching 00:00 with a one-click mute toggle.',
        },
      ],
      privacyNote: 'Runs locally inside your browser tab without accounts or remote session tracking.',
    },
    faqs: [
      {
        question: 'Can I set custom work and break durations?',
        answer: 'Yes. Select Custom mode to configure Work Duration from 1 to 180 minutes and Break Duration from 1 to 60 minutes (such as 40m work / 10m break).',
      },
      {
        question: 'Can device sleep or inactive tabs affect the timer?',
        answer: 'Yes. Putting your device to sleep or letting a browser aggressively throttle background tabs can pause countdown progress and delay the chime.',
      },
      {
        question: 'How is Study Timer different from Pomodoro Timer?',
        answer: 'Study Timer lets you configure flexible custom work and break lengths (1–180m / 1–60m), whereas Pomodoro Timer focuses on the structured 25/5/15 cycle.',
      },
      {
        question: 'Can I mute the bell notification?',
        answer: 'Yes. Use the speaker icon beside the controls to mute or unmute the Web Audio chime anytime.',
      },
    ],
  },
  'percentage-increase-calculator': {
    heroTag: 'Growth Math · Compare Starting (V₁) to New (V₂)',
    heroBenefits: [
      { title: 'Difference & Rate', subtitle: 'Shows V₂ − V₁ & % growth' },
      { title: 'Growth Multiplier', subtitle: 'Displays V₂ ÷ V₁ factor' },
      { title: 'Scenario Presets', subtitle: 'Salary, price & numeric tests' },
    ],
    preview: {
      title: 'Increase Formula',
      controlLabel: 'Worked Example',
      controlValue: '80 → 100 (+25% Growth)',
      secondaryLabel: 'Net Gain & Multiplier',
      secondaryValue: '+20 Added · 1.25× Multiplier',
      progressPercent: 85,
      ctaLabel: 'Calculate Increase',
    },
    tips: [
      {
        label: 'Divide Growth by the Original Baseline (V₁)',
        detail: 'Percentage increase always measures change relative to the original starting value V₁ rather than the final ending amount V₂.',
      },
      {
        label: 'Avoid Zero Starting Values',
        detail: 'A zero baseline (V₁ = 0) cannot produce a conventional percentage increase because division by zero is undefined.',
      },
      {
        label: 'Interpret Negative Baselines Carefully',
        detail: 'When V₁ is negative, dividing by |V₁| yields a numeric percentage change, though standard positive-growth intuition may not apply directly.',
      },
      {
        label: 'Measuring a Drop Instead?',
        detail: 'Switch to Percentage Decrease Calculator when calculating discounts or reductions.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Price Comparisons' },
      { icon: 'file', label: 'Salary Increases' },
      { icon: 'globe', label: 'Traffic Growth' },
      { icon: 'graduation', label: 'Coursework Math' },
    ],
    limitations: [
      'A zero initial value (V₁ = 0) produces an undefined division-by-zero warning.',
      'Negative starting values are divided by |V₁| and should be interpreted carefully in financial contexts.',
      'Measures single-step change between V₁ and V₂ rather than multi-year compound CAGR.',
      'Purely client-side numeric calculation.',
    ],
    quickFixes: [
      {
        symptom: 'Measuring a price reduction or discount percentage?',
        solution: 'Compute amount reduced and remaining share in Percentage Decrease Calculator.',
        linkSlug: 'percentage-decrease-calculator',
        linkText: 'Open % Decrease',
      },
      {
        symptom: 'Want to find X% of a number instead of comparing two values?',
        solution: 'Use Mode 1 of the three-mode Percentage Calculator.',
        linkSlug: 'percentage-calculator',
        linkText: 'Open Percentage Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Percentage Increase, Difference & Multiplier Formulas',
      intro: 'Comparing an original starting figure (V₁) to a new value (V₂) expresses growth relative to V₁.',
      cards: [
        {
          title: 'Difference & Percentage Growth',
          body: 'Difference = V₂ − V₁; Percentage Increase = ((V₂ − V₁) ÷ |V₁|) × 100. For 80 → 100: Difference = 20, Increase = 20 ÷ 80 × 100 = 25%.',
        },
        {
          title: 'Growth Multiplier',
          body: 'Multiplier = V₂ ÷ V₁ shows total scaling factor (for 80 → 100, 100 ÷ 80 = 1.25×).',
        },
      ],
      privacyNote: 'Calculations run locally inside your browser without storing financial inputs.',
    },
    faqs: [
      {
        question: 'How is percentage increase calculated between two values?',
        answer: 'Subtract the original value from the new value, divide by the original baseline, and multiply by 100: ((New − Original) ÷ |Original|) × 100. For example, 80 to 100 gives 20 ÷ 80 × 100 = 25%.',
      },
      {
        question: 'Why is percentage increase from zero undefined?',
        answer: 'When the starting value is 0, calculating percentage growth requires dividing by zero, which has no finite mathematical value.',
      },
      {
        question: 'What if the final value is lower than the starting value?',
        answer: 'The calculator displays a negative percentage change, signaling a decrease relative to the original baseline.',
      },
      {
        question: 'What does the multiplier value mean?',
        answer: 'The multiplier (V₂ ÷ V₁) expresses the new amount as a factor of the original value—for instance, a 25% increase equals a 1.25× multiplier.',
      },
    ],
  },
  'percentage-decrease-calculator': {
    heroTag: 'Discount Math · Reduction & Remaining Share',
    heroBenefits: [
      { title: 'Amount Removed', subtitle: 'Exact V₁ − V₂ reduction' },
      { title: 'Remaining Share', subtitle: 'Shows % of original kept' },
      { title: 'Formula Steps', subtitle: '3-line walkthrough included' },
    ],
    preview: {
      title: 'Decrease Formula',
      controlLabel: 'Worked Example',
      controlValue: '$120 → $90 (-25% Decrease)',
      secondaryLabel: 'Removed & Remaining',
      secondaryValue: '-$30 Reduced · 75.0% Left',
      progressPercent: 75,
      ctaLabel: 'Calculate Decrease',
    },
    tips: [
      {
        label: 'Compare Discounts Relative to Starting Price',
        detail: 'A $30 drop means 25% off on a $120 item, or only 10% off on a $300 item—always divide by V₁.',
      },
      {
        label: 'Do Not Reverse a Percentage Drop With the Same Increase %',
        detail: 'A 25% drop from $120 leaves $90, and a subsequent 25% increase only reaches $112.50 because the second percentage applies to $90.',
      },
      {
        label: 'Check Remaining Share Percentage',
        detail: 'Read Remaining Value (% of original) right under the headline to verify what fraction of the original quantity remains.',
      },
      {
        label: 'Need Upward Growth Instead?',
        detail: 'Switch directly to Percentage Increase Calculator when comparing rising values.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Retail Discounts' },
      { icon: 'file', label: 'Budget Reductions' },
      { icon: 'globe', label: 'Traffic Drops' },
      { icon: 'graduation', label: 'Math Homework' },
    ],
    limitations: [
      'Percentage reduction from a zero starting value (V₁ = 0) is mathematically undefined.',
      'Reversing a percentage decrease requires a larger percentage increase because the post-drop base is smaller.',
      'Evaluates single-step V₁ → V₂ comparisons without automatic tax calculations.',
      'Pure client-side numeric calculation.',
    ],
    quickFixes: [
      {
        symptom: 'Measuring percentage growth instead of reduction?',
        solution: 'Compare rising numbers inside Percentage Increase Calculator.',
        linkSlug: 'percentage-increase-calculator',
        linkText: 'Open % Increase',
      },
      {
        symptom: 'Want to find X% of a number directly?',
        solution: 'Use Mode 1 inside Percentage Calculator.',
        linkSlug: 'percentage-calculator',
        linkText: 'Open Percentage Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Percentage Decrease & Remaining Share Formulas',
      intro: 'Compares a reduced figure (V₂) against its original starting baseline (V₁).',
      cards: [
        {
          title: 'Reduction & Decrease Rate',
          body: 'Amount Reduced = V₁ − V₂; Percentage Decrease = ((V₁ − V₂) ÷ |V₁|) × 100. For $120 → $90: $30 ÷ $120 × 100 = 25%.',
        },
        {
          title: 'Remaining Share',
          body: 'Remaining Share % = (V₂ ÷ V₁) × 100 shows how much of the starting quantity remains ($90 ÷ $120 = 75%).',
        },
      ],
      privacyNote: 'Evaluates strictly inside local browser memory.',
    },
    faqs: [
      {
        question: 'Is a 25% decrease reversed by a 25% increase?',
        answer: 'No. A 25% decrease from $120 leaves $90, whereas a 25% increase applied to $90 only reaches $112.50 because the second percentage starts from a smaller value.',
      },
      {
        question: 'Can I calculate a percentage reduction from zero?',
        answer: 'No. When the original starting value is 0, percentage decrease is undefined because division by zero is invalid.',
      },
      {
        question: 'How do I find the remaining percentage of the original value?',
        answer: 'The calculator automatically computes (V₂ ÷ V₁) × 100—for example, reducing $120 to $90 leaves 75.0% of the original price.',
      },
      {
        question: 'How is a second discount applied after a first markdown?',
        answer: 'Successive discounts apply sequentially rather than adding together—for example, 20% off followed by another 10% off equals a 28% total reduction.',
      },
    ],
  },
  'marks-percentage-calculator': {
    heroTag: 'Exam Score Converter · Total or Subject Rows',
    heroBenefits: [
      { title: '2 Entry Modes', subtitle: 'Total Score or Multi-Subject' },
      { title: 'Mixed Totals Safe', subtitle: 'Weights by max marks' },
      { title: 'Reference Grade', subtitle: 'Check institutional rules' },
    ],
    preview: {
      title: 'Score Summary',
      controlLabel: 'Unequal Max Example',
      controlValue: '70/100 + 120/150 = 190/250',
      secondaryLabel: 'True Combined %',
      secondaryValue: '76.00% (Not 75% Avg)',
      progressPercent: 76,
      ctaLabel: 'Calculate Marks %',
    },
    tips: [
      {
        label: 'Sum Total Marks When Paper Totals Differ',
        detail: 'Combining 70/100 in English and 120/150 in Mathematics gives 190 ÷ 250 = 76%, accurately weighting the larger 150-mark paper.',
      },
      {
        label: 'Avoid Simple Averaging Across Unequal Papers',
        detail: 'Averaging 70% and 80% directly would wrongly give 75% because it ignores that Mathematics carried 150 total marks.',
      },
      {
        label: 'Ensure Maximum Marks Exceed Zero',
        detail: 'A maximum mark of zero is invalid because division by zero is undefined.',
      },
      {
        label: 'Check Institutional Passing & Grade Tables',
        detail: 'The displayed grade tier is a general reference—confirm official grade boundaries and pass thresholds with your school.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Board & Midterm Exams' },
      { icon: 'calculator', label: 'Quiz Totals' },
      { icon: 'file', label: 'Admission Forms' },
      { icon: 'sliders', label: 'Subject Summaries' },
    ],
    limitations: [
      'Weights each exam proportionally by its maximum raw marks rather than custom syllabus percentage weights—use Grade Calculator for syllabus weights.',
      'Zero maximum marks are invalid and cannot produce a percentage.',
      'The shown grade tier is illustrative; confirm official grade cutoffs with your institution.',
      'Runs locally without remote transcript saving.',
    ],
    quickFixes: [
      {
        symptom: 'Course uses syllabus percentage weights like 30% Midterm + 40% Final?',
        solution: 'Switch to Grade Calculator for weighted course averages and final targets.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
      {
        symptom: 'Combining semester GPAs on 4.0, 5.0, or 10.0 scales?',
        solution: 'Use CGPA Calculator for multi-semester academic standing.',
        linkSlug: 'cgpa-calculator',
        linkText: 'Open CGPA Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Total & Subject-by-Subject Marks Percentage Works',
      intro: 'Summing obtained marks before dividing by total maximum marks prevents unequal-total distortion.',
      cards: [
        {
          title: 'Combined Marks Ratio',
          body: 'Percentage = (Sum of Obtained Marks ÷ Sum of Maximum Marks) × 100.',
        },
        {
          title: 'Unequal Maximum Marks Example',
          body: 'Combining 70/100 and 120/150 gives (70 + 120) ÷ (100 + 150) × 100 = 190 ÷ 250 × 100 = 76% rather than an unweighted 75%.',
        },
      ],
      privacyNote: 'Exam marks stay strictly inside your browser session.',
    },
    faqs: [
      {
        question: 'Why does 70/100 plus 120/150 equal 76% instead of 75%?',
        answer: 'Because the second exam carries 150 available marks instead of 100. Dividing total obtained marks (190) by total available marks (250) gives 76%, accurately reflecting the larger test.',
      },
      {
        question: 'Can maximum marks be set to zero?',
        answer: 'No. Maximum marks must be greater than zero because division by zero is mathematically undefined.',
      },
      {
        question: 'How is Marks Percentage different from Weighted Grade Calculator?',
        answer: 'Marks Percentage computes raw points earned over maximum points across tests, while Grade Calculator handles fixed syllabus weights and predicts required final exam scores.',
      },
      {
        question: 'Are displayed grade letters official?',
        answer: 'No—grade tiers shown alongside your percentage are general references. Always check your school or exam board’s official passing and grading table.',
      },
    ],
  },
  'date-difference-calculator': {
    heroTag: 'Calendar Math · Elapsed, Inclusive & Workdays',
    heroBenefits: [
      { title: 'Elapsed or Inclusive', subtitle: 'Optional +1 end-date rule' },
      { title: 'Workweek Schedule', subtitle: 'Mon–Fri, Mon–Sat or custom' },
      { title: 'Custom Holidays', subtitle: 'Exclude regional off-days' },
    ],
    preview: {
      title: 'Date Span Engine',
      controlLabel: 'Worked Example',
      controlValue: 'June 1 → June 5',
      secondaryLabel: 'Elapsed vs. Inclusive',
      secondaryValue: '4 Elapsed · 5 Inclusive Days',
      progressPercent: 70,
      ctaLabel: 'Calculate Date Span',
    },
    tips: [
      {
        label: 'Decide Between Elapsed vs. Inclusive Counting',
        detail: 'From June 1 to June 5, elapsed subtraction gives 4 days, whereas toggling Include end date (+1 day) counts both boundaries for 5 days.',
      },
      {
        label: 'Configure Your Active Working Weekdays',
        detail: 'Choose Mon–Fri, Mon–Sat, Mon–Thu, or select individual weekdays to match your school or workplace schedule.',
      },
      {
        label: 'Add Local Public Holidays Manually',
        detail: 'Because public holidays vary by country and region, do not assume every local holiday is included—add applicable holiday dates in the exclusions panel.',
      },
      {
        label: 'Use Quick Range Presets & ISO/US/EU Formats',
        detail: 'Test quarter or sprint spans quickly and swap reversed start/end dates with one click.',
      },
    ],
    useCases: [
      { icon: 'clock', label: 'Project Deadlines' },
      { icon: 'file', label: 'Lease & Contract Days' },
      { icon: 'graduation', label: 'Exam Countdowns' },
      { icon: 'globe', label: 'Workday Schedules' },
    ],
    limitations: [
      'Regional public holidays are not populated automatically—configure applicable off-days in Custom Public Holidays & Off-Days.',
      'Measures full UTC calendar dates rather than sub-day clock hours across different time zones.',
      'Always verify whether a contract or assignment specifies elapsed days or inclusive end-date counting.',
      'Local browser calculation with no remote date logging.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating chronological age in years, months, and days from a birthday?',
        solution: 'Use Age Calculator for exact chronological age and next birthday countdowns.',
        linkSlug: 'age-calculator',
        linkText: 'Open Age Calculator',
      },
      {
        symptom: 'Converting Unix timestamps to UTC or ISO dates?',
        solution: 'Use Timestamp Converter for 10-digit seconds and 13-digit milliseconds.',
        linkSlug: 'timestamp-converter',
        linkText: 'Open Timestamp Converter',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between elapsed and inclusive day counting?',
        answer: 'From June 1 to June 5, the elapsed difference (End − Start) is 4 days, whereas enabling Include end date (+1 day) counts both June 1 and June 5 for 5 inclusive days.',
      },
      {
        question: 'Are public holidays excluded automatically?',
        answer: 'No. Because bank and public holidays differ across countries and regions, do not assume every local holiday is excluded—add your applicable holidays inside Custom Public Holidays & Off-Days.',
      },
      {
        question: 'How does the calculator handle leap years and differing month lengths?',
        answer: 'It uses UTC Gregorian calendar logic to account accurately for 28-, 29- (leap year), 30-, and 31-day months without Daylight Saving shift errors.',
      },
      {
        question: 'Can I customize which days of the week count as working days?',
        answer: 'Yes. Select Mon–Fri, Mon–Sat, Mon–Thu, or toggle individual days of the week inside Working Weekdays Schedule.',
      },
    ],
  },
  'reading-time-calculator': {
    heroTag: 'Speech & Reading Pacing · 225, 130, 300 & Custom WPM',
    heroBenefits: [
      { title: '3 Built-in Tiers', subtitle: '225 Read · 130 Speak · 300 Skim' },
      { title: 'Custom WPM Input', subtitle: '50 to 1,000 WPM slider' },
      { title: 'Sample Loader', subtitle: 'Test draft pace fast' },
    ],
    preview: {
      title: '900-Word Example',
      controlLabel: 'Read vs. Speak',
      controlValue: '4m 0s Read (225 WPM)',
      secondaryLabel: 'Spoken Delivery',
      secondaryValue: '6m 55s Speech (130 WPM)',
      progressPercent: 80,
      ctaLabel: 'Measure Reading Time',
    },
    tips: [
      {
        label: 'Time Speeches at 130 WPM Instead of Reading Speed',
        detail: 'A 900-word draft takes 4m 0s to read silently at 225 WPM, but roughly 6m 55s when spoken aloud at 130 WPM.',
      },
      {
        label: 'Use Custom WPM for Technical or Slide Talks',
        detail: 'Lower the Custom Reading Speed (50–1,000 WPM) when your material includes dense formulas, technical jargon, or deliberate presentation pauses.',
      },
      {
        label: 'Treat Estimates as Planning Benchmarks',
        detail: 'Personal reading speed, visual diagrams, and pauses mean real-world pacing can vary slightly from fixed WPM averages.',
      },
      {
        label: 'Pair With Word Counter for Full Draft Stats',
        detail: 'Check readability score, word frequency, and essay length goals inside Word Counter.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Blog Read Badges' },
      { icon: 'graduation', label: 'Class Presentations' },
      { icon: 'globe', label: 'Podcast & Video Scripts' },
      { icon: 'clock', label: 'Study Scheduling' },
    ],
    limitations: [
      'WPM benchmarks estimate standard prose; dense math, charts, technical terminology, and spoken pauses alter real-world timing.',
      'Does not fetch external URLs—paste the text directly into the workspace.',
      'Draft text stays only in active browser state without remote saving.',
      'Does not measure comprehension or text complexity automatically.',
    ],
    quickFixes: [
      {
        symptom: 'Need full word, sentence, readability, and frequency stats?',
        solution: 'Inspect complete document metrics inside Word Counter.',
        linkSlug: 'word-counter',
        linkText: 'Open Word Counter',
      },
      {
        symptom: 'Checking sentence count and average words per sentence?',
        solution: 'Analyze sentence length in Sentence Counter.',
        linkSlug: 'sentence-counter',
        linkText: 'Open Sentence Counter',
      },
    ],
    faqs: [
      {
        question: 'How long does a 900-word text take to read vs. speak?',
        answer: 'At 225 WPM silent reading, 900 words take 4 minutes (240 seconds). At 130 WPM spoken delivery, the same 900 words take about 6 minutes 55 seconds.',
      },
      {
        question: 'Can I enter my own reading speed?',
        answer: 'Yes. Enter any Custom Reading Speed between 50 and 1,000 WPM to match slower technical reading or faster skimming.',
      },
      {
        question: 'Why might my actual presentation take longer than the WPM estimate?',
        answer: 'Unfamiliar terminology, visual slide transitions, emphasis pauses, and audience questions all add time beyond steady WPM reading.',
      },
      {
        question: 'Which WPM preset matches silent reading versus speeches?',
        answer: 'Silent article reading defaults around 225 WPM (with fast skimming near 300 WPM), while spoken presentations and voiceovers typically run slower at 130–160 WPM.',
      },
    ],
  },
  'average-calculator': {
    heroTag: 'Descriptive Stats · Mean, Median, Mode & Range',
    heroBenefits: [
      { title: 'Complete Summary', subtitle: 'Mean, Median, Mode, Range' },
      { title: 'Flexible Input', subtitle: 'Commas, spaces, newlines' },
      { title: 'Negatives & Decimals', subtitle: 'Full numeric parsing' },
    ],
    preview: {
      title: 'Outlier Example',
      controlLabel: 'Dataset: 2, 4, 4, 6, 14',
      controlValue: 'Mean: 6 · Median: 4 · Mode: 4',
      secondaryLabel: 'Spread Metrics',
      secondaryValue: 'Sum 30 · Range 12 (2 to 14)',
      progressPercent: 90,
      ctaLabel: 'Calculate Averages',
    },
    tips: [
      {
        label: 'Compare Mean vs. Median When Outliers Exist',
        detail: 'In 2, 4, 4, 6, 14, the final 14 pulls the arithmetic mean up to 6 while the median and mode stay at 4.',
      },
      {
        label: 'Paste Directly Using Commas, Spaces, or Newlines',
        detail: 'Enter integers, decimals, or negative numbers separated by commas, spaces, semicolons, or line breaks.',
      },
      {
        label: 'Inspect Mode & Range Together',
        detail: 'Mode identifies the most frequent value (when unique) while Range (Max − Min) highlights total numerical spread.',
      },
      {
        label: 'Use Weighted Tools for Grades & Credits',
        detail: 'Because this tool calculates unweighted statistics, switch to Grade Calculator or GPA Calculator for weighted coursework.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Lab Datasets' },
      { icon: 'calculator', label: 'Score Summaries' },
      { icon: 'file', label: 'Expense Logs' },
      { icon: 'code', label: 'Quick Data Checks' },
    ],
    limitations: [
      'Computes unweighted descriptive statistics where every numeric entry carries equal weight.',
      'Does not calculate standard deviation, variance, or weighted averages.',
      'Reports "No unique mode" when all entries occur once or tie equally.',
      'Local browser calculation only.',
    ],
    quickFixes: [
      {
        symptom: 'Grades carry unequal percentage weights or credit hours?',
        solution: 'Use Grade Calculator or GPA Calculator for weighted averages.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
      {
        symptom: 'Evaluating raw exam marks out of maximum points?',
        solution: 'Calculate combined exam percentage in Marks Percentage Calculator.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    methodologyFallback: {
      heading: 'How Mean, Median, Mode & Range Compare',
      intro: 'Reviewing multiple summary measures prevents a single extreme value from distorting your conclusion.',
      cards: [
        {
          title: 'Arithmetic Mean vs. Median',
          body: 'Mean = Sum ÷ Count (e.g., 30 ÷ 5 = 6 for 2, 4, 4, 6, 14). Median sorts numbers in order and takes the middle value (4), resisting extreme outliers.',
        },
        {
          title: 'Mode & Range',
          body: 'Mode identifies the most frequent repeating value (4), while Range = Maximum − Minimum (14 − 2 = 12).',
        },
      ],
      privacyNote: 'Numeric lists evaluate locally inside browser memory without logging.',
    },
    faqs: [
      {
        question: 'Why are the mean and median different for 2, 4, 4, 6, 14?',
        answer: 'The unusually large value 14 raises the sum and pulls the arithmetic mean up to 6, while the sorted midpoint (median) remains 4.',
      },
      {
        question: 'What happens when no number repeats in a list?',
        answer: 'If every value appears the same number of times without a clear peak, the calculator notes that there is no unique mode.',
      },
      {
        question: 'Can I enter negative numbers and decimals?',
        answer: 'Yes. Integers, decimals, and negative values separated by spaces, commas, semicolons, or newlines all parse cleanly.',
      },
      {
        question: 'Is there a weighted average mode?',
        answer: 'Average Calculator performs unweighted stats; use Grade Calculator, GPA Calculator, or CGPA Calculator when items carry unequal weights.',
      },
    ],
  },
  'random-number-generator': {
    heroTag: 'CSPRNG Picker · Inclusive Bounds & Unique Draws',
    heroBenefits: [
      { title: 'Web Crypto Draws', subtitle: 'window.crypto randomness' },
      { title: 'Unique or Repeats', subtitle: '1 to 500 integer picks' },
      { title: '3 Sort Modes', subtitle: 'Random, Asc, or Desc' },
    ],
    preview: {
      title: 'Practice Picker',
      controlLabel: 'Example Settings',
      controlValue: 'Range 1–40 · Pick 5 · Unique',
      secondaryLabel: 'Sample Illustrative Draw',
      secondaryValue: '4, 13, 21, 29, 37 (Varies per run)',
      progressPercent: 85,
      ctaLabel: 'Generate Numbers',
    },
    tips: [
      {
        label: 'Disable Duplicates for Unique Assignments',
        detail: 'Leave Allow Duplicate Numbers unchecked when picking distinct practice problems (like 5 unique questions from 1–40) or task numbers.',
      },
      {
        label: 'Keep Quantity Within Range Size When Unique',
        detail: 'Both endpoints are inclusive (1–40 has 40 integers), so you cannot request more unique picks than exist inside the range.',
      },
      {
        label: 'Pick Ascending, Descending, or Random Order',
        detail: 'Sort unique picks ascending to find textbook question numbers quickly, or keep original draw order for blind ordering.',
      },
      {
        label: 'Expect Different Outputs Every Run',
        detail: 'Because Web Crypto generates fresh entropy on each click, generated results vary every time you click Generate Again.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Practice Question Picks' },
      { icon: 'share', label: 'Task Assignments' },
      { icon: 'calculator', label: 'List Sampling' },
      { icon: 'code', label: 'Mock Test Integers' },
    ],
    limitations: [
      'Generates integers only (use UUID Generator or Random String Generator for alphanumeric tokens).',
      'With duplicates disabled, Quantity to Pick cannot exceed (Maximum − Minimum + 1), and max batch size is 500.',
      'Local browser draws vary per click and do not generate third-party audit certificates.',
      'Does not accept decimal step intervals.',
    ],
    quickFixes: [
      {
        symptom: 'Need random alphanumeric tokens or keys?',
        solution: 'Generate custom-charset strings in Random String Generator.',
        linkSlug: 'random-string-generator',
        linkText: 'Open Token Generator',
      },
      {
        symptom: 'Need RFC 4122 Version 4 UUIDs instead of integers?',
        solution: 'Generate standard v4 UUIDs in UUID Generator.',
        linkSlug: 'uuid-generator',
        linkText: 'Open UUID Generator',
      },
    ],
    methodologyFallback: {
      heading: 'How Inclusive Bounds, Uniqueness & Web Crypto Sampling Work',
      intro: 'Uses window.crypto.getRandomValues() to select uniform integers inside [Minimum, Maximum].',
      cards: [
        {
          title: 'Inclusive Range Endpoints',
          body: 'Both Minimum (From) and Maximum (To) are eligible values, yielding (Max − Min + 1) possible integers.',
        },
        {
          title: 'Duplicate vs. Unique Selection',
          body: 'When Allow Duplicate Numbers is off, candidate integers are tracked/shuffled so no number appears twice—capping draw count at the pool size.',
        },
      ],
      privacyNote: 'Random draws run locally inside your browser using native Web Crypto entropy.',
    },
    faqs: [
      {
        question: 'Are the minimum and maximum numbers included in the draw?',
        answer: 'Yes. Both Minimum (From) and Maximum (To) are inclusive endpoints—for example, setting 1 and 40 allows any integer from 1 through 40.',
      },
      {
        question: 'Why can I not pick more unique numbers than the range size?',
        answer: 'With Allow Duplicate Numbers unchecked, every selected number must be distinct—so a range of 1 to 40 contains at most 40 unique integers.',
      },
      {
        question: 'Why do results change every time I click Generate?',
        answer: 'Each run draws fresh randomness from your browser’s Web Crypto API, so outputs intentionally vary on every click.',
      },
      {
        question: 'Can I sort the generated numbers automatically?',
        answer: 'Yes. Switch Display Order between Original Random, Ascending, or Descending before copying.',
      },
    ],
  },
  'pomodoro-timer': {
    heroTag: 'Structured Focus · 25/5/15 Cycle Method',
    heroBenefits: [
      { title: '25 / 5 / 15 Schedule', subtitle: 'Focus, Short & Long Break' },
      { title: '4-Round Cycle', subtitle: 'Auto long break after 4' },
      { title: 'Session Tracker', subtitle: 'Completed rounds & minutes' },
    ],
    preview: {
      title: 'Cycle Progress',
      controlLabel: 'Classic Ratio',
      controlValue: '25m Focus · 5m Break',
      secondaryLabel: 'Round 4 Schedule',
      secondaryValue: '15m Long Break · Muteable Bell',
      progressPercent: 65,
      ctaLabel: 'Start Pomodoro Cycle',
    },
    tips: [
      {
        label: 'Assign One Concrete Task Per 25-Min Round',
        detail: 'Choose a clear target—like solving five practice problems, outlining an essay, or reviewing one chapter—before clicking Start Focus.',
      },
      {
        label: 'Take the Scheduled 5m & 15m Breaks',
        detail: 'Short 5-minute breaks separate focus rounds, and a 15-minute Long Break kicks in after four completed focus sessions.',
      },
      {
        label: 'Remember Time Tracking ≠ Study Quality',
        detail: 'The tracker logs completed sessions and total focus minutes rather than evaluating retention or learning effectiveness.',
      },
      {
        label: 'Want Custom Work & Break Durations?',
        detail: 'Open Study Timer when you want adjustable durations (1–180 min work / 1–60 min break).',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Assignment Outlines' },
      { icon: 'code', label: 'Practice Problem Sets' },
      { icon: 'clock', label: 'Structured Deep Work' },
      { icon: 'file', label: 'Chapter Reviews' },
    ],
    limitations: [
      'Uses fixed 25m / 5m / 15m Pomodoro intervals—switch to Study Timer for custom durations.',
      'Tracks completed sessions and focus minutes rather than measuring actual study quality.',
      'Browser sleep or background tab throttling can pause countdown intervals.',
      'Completed session tally lives in tab memory without cloud sync.',
    ],
    quickFixes: [
      {
        symptom: 'Want adjustable custom focus and break durations?',
        solution: 'Open Study Timer to configure custom 1–180 min work and 1–60 min break blocks.',
        linkSlug: 'study-timer',
        linkText: 'Open Study Timer',
      },
      {
        symptom: 'Planning how long a chapter takes to read?',
        solution: 'Check estimated duration in Reading Time Calculator.',
        linkSlug: 'reading-time-calculator',
        linkText: 'Open Reading Time',
      },
    ],
    methodologyFallback: {
      heading: 'How the 25 / 5 / 15 Pomodoro Schedule Works',
      intro: 'Timed 25-minute intervals paired with structured breaks make big assignments manageable.',
      cards: [
        {
          title: '25-Minute Task Focus',
          body: 'Dedicate each round to a single defined goal so starting feels friction-free.',
        },
        {
          title: '5-Min Short & 15-Min Long Breaks',
          body: 'Transitions to a 5-minute Short Break after sessions 1–3, and a 15-minute Long Break after every 4th completed session.',
        },
      ],
      privacyNote: 'Completed sessions and minutes stay purely inside your local browser tab.',
    },
    faqs: [
      {
        question: 'When does the 15-minute Long Break trigger?',
        answer: 'After every fourth completed 25-minute Pomodoro session, the schedule advances to a 15-minute Long Break.',
      },
      {
        question: 'Can I customize the 25-minute focus length?',
        answer: 'Pomodoro Timer follows the fixed 25/5/15 rhythm; for adjustable focus and break durations (1–180 min), open Study Timer.',
      },
      {
        question: 'Can I switch modes manually or mute the chime?',
        answer: 'Yes. Switch between Pomodoro, Short Break, and Long Break tabs anytime, and toggle sound with the audio button.',
      },
      {
        question: 'Does the session tracker measure learning effectiveness?',
        answer: 'No—it tracks completed focus intervals and total elapsed minutes, so pair it with concrete assignment goals.',
      },
    ],
  },
  'cgpa-calculator': {
    heroTag: 'Multi-Term GPA · 4.0, 5.0 & 10.0 Scales',
    heroBenefits: [
      { title: '3 Grading Scales', subtitle: '4.0, 5.0, and 10.0 scales' },
      { title: 'Credit Weighted', subtitle: 'Weights uneven semesters' },
      { title: 'Illustrative % Hint', subtitle: 'Verify registrar rules' },
    ],
    preview: {
      title: 'Cumulative Tally',
      controlLabel: 'Worked Example',
      controlValue: '3.2 (15cr) + 3.8 (18cr)',
      secondaryLabel: 'Weighted CGPA',
      secondaryValue: '3.53 CGPA (116.4 ÷ 33 cr)',
      progressPercent: 90,
      ctaLabel: 'Calculate CGPA',
    },
    tips: [
      {
        label: 'Never Average Uneven Semesters Equally',
        detail: 'Semester 1 (3.2 × 15 cr = 48.0) and Semester 2 (3.8 × 18 cr = 68.4) give 116.4 ÷ 33 ≈ 3.53, properly weighting the 18-credit term higher.',
      },
      {
        label: 'Pick Your Institution’s Official Scale',
        detail: 'Select 4.0, 5.0, or 10.0 scale to match your university transcript before entering semester GPAs.',
      },
      {
        label: 'Treat Estimated Percentage as Illustrative Only',
        detail: 'Official CGPA-to-percentage conversion always depends on your university or board’s published rules.',
      },
      {
        label: 'Start From Single-Term Courses If Needed',
        detail: 'Calculate an individual semester’s SGPA inside GPA Calculator first before combining terms here.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Grad School Prep' },
      { icon: 'file', label: 'Scholarship Checks' },
      { icon: 'calculator', label: 'Multi-Term Standing' },
      { icon: 'sliders', label: 'Target Planning' },
    ],
    limitations: [
      'Estimated percentage outputs are illustrative only—official CGPA-to-percentage formulas vary by institution.',
      'Only average semester GPAs directly without weighting when credit hours match and your school allows it.',
      'Does not automatically adjust for university-specific course repeat/forgiveness policies.',
      'Runs locally without external transcript storage.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating one semester directly from letter grades and course credits?',
        solution: 'Compute individual term GPA first inside GPA Calculator.',
        linkSlug: 'gpa-calculator',
        linkText: 'Open Term GPA Calculator',
      },
      {
        symptom: 'Solving weighted assignment and final exam scores inside one course?',
        solution: 'Open Grade Calculator for syllabus percentages.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
    ],
    faqs: [
      {
        question: 'Can I simply average my semester GPAs directly?',
        answer: 'You should only average semester GPAs directly when institutional rules permit it—typically when every semester carries identical credit hours. Otherwise, weight each semester by its credits.',
      },
      {
        question: 'Are the estimated percentage outputs official?',
        answer: 'No. Estimated percentages (such as CGPA × 9.5 on a 10-point scale) are illustrative only—official CGPA-to-percentage conversion always depends on institutional rules.',
      },
      {
        question: 'How is CGPA calculated from Semester 1 (3.2, 15 cr) and Semester 2 (3.8, 18 cr)?',
        answer: 'Multiply each GPA by credits: (3.2 × 15) + (3.8 × 18) = 48.0 + 68.4 = 116.4, then divide by total credits (33) to get 3.53 CGPA.',
      },
      {
        question: 'How is CGPA Calculator different from GPA Calculator?',
        answer: 'CGPA Calculator aggregates multiple completed semester GPAs, while GPA Calculator computes one term from individual course letter grades and credit hours.',
      },
    ],
  },
  'grade-calculator': {
    heroTag: 'Syllabus Planner · Weighted Avg & Final Needed',
    heroBenefits: [
      { title: 'Course Weights', subtitle: 'Homework, Labs, Midterm' },
      { title: 'Final Exam Target', subtitle: 'Target & What-If predictor' },
      { title: '>100% Safeguard', subtitle: 'Flags unreachable targets' },
    ],
    preview: {
      title: 'Final Exam Target',
      controlLabel: 'Worked Example',
      controlValue: '80% Current (60%) · 40% Final',
      secondaryLabel: 'To Reach 85% Overall',
      secondaryValue: '92.5% Needed on Final Exam',
      progressPercent: 83,
      ctaLabel: 'Calculate Needed Final',
    },
    tips: [
      {
        label: 'Match Assessment Weights to Your Syllabus',
        detail: 'Enter each quiz, assignment, lab, and midterm with its exact syllabus percentage weight.',
      },
      {
        label: 'Verify Required Final Exam Score Early',
        detail: 'With an 80% average on 60% of coursework and a 40% final, reaching 85% overall requires [85 − (80 × 0.60)] ÷ 0.40 = 92.5%.',
      },
      {
        label: 'Watch >100% Target Warnings',
        detail: 'If your required exam score exceeds 100%, the target is likely unreachable under those weights unless extra credit applies.',
      },
      {
        label: 'Confirm Official Syllabus Letter Cutoffs',
        detail: 'Because letter grade boundaries differ across instructors and departments, treat letter tags as general estimates.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Finals Week Planning' },
      { icon: 'calculator', label: 'Syllabus Tracking' },
      { icon: 'sliders', label: 'What-If Exam Scores' },
      { icon: 'file', label: 'Course Standings' },
    ],
    limitations: [
      'Required scores above 100% cannot be achieved on standard 100-point exams without extra credit.',
      'Does not automatically drop lowest assignment scores unless you exclude them manually.',
      'Letter grade boundaries vary across courses—confirm cutoffs against your class syllabus.',
      'Covers one course per session; use GPA Calculator across all classes in a term.',
    ],
    quickFixes: [
      {
        symptom: 'Computing multi-course semester GPA across letter grades?',
        solution: 'Enter all term courses inside GPA Calculator.',
        linkSlug: 'gpa-calculator',
        linkText: 'Open GPA Calculator',
      },
      {
        symptom: 'Converting obtained test marks out of maximum points?',
        solution: 'Use Marks Percentage Calculator for unweighted raw marks.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    faqs: [
      {
        question: 'How do I calculate what score I need on the final exam?',
        answer: 'Use Needed = [Target − Current × (1 − FinalWeight)] ÷ FinalWeight. With an 80% current grade (60% weight completed), a 40% final, and an 85% target, you need (85 − 48) ÷ 0.40 = 92.5%.',
      },
      {
        question: 'What if the required final exam score is over 100%?',
        answer: 'A result above 100% indicates the target grade is likely unreachable under your current weights unless your instructor awards extra credit.',
      },
      {
        question: 'What if completed assessment weights do not total 100% yet?',
        answer: 'In Weighted Class Grade, completed categories normalize by total entered weight so you can track your standing before finals.',
      },
      {
        question: 'Are letter grade thresholds identical for every class?',
        answer: 'No. Letter boundaries differ by instructor and institution, so always check your course syllabus.',
      },
    ],
  },
  'fraction-calculator': {
    heroTag: 'Exact Rational Math · Step-by-Step GCD',
    heroBenefits: [
      { title: 'Add / Sub / Mul / Div', subtitle: 'Plus Simplify & Compare' },
      { title: 'Full Working Steps', subtitle: 'Common denominator & GCD' },
      { title: 'Reduced & Mixed', subtitle: 'Shows 23/20, 1 3/20 & 1.15' },
    ],
    preview: {
      title: 'Step-by-Step Math',
      controlLabel: 'Worked Example',
      controlValue: '3/4 + 2/5',
      secondaryLabel: 'Reduced, Mixed & Decimal',
      secondaryValue: '23/20 = 1 3/20 (1.15)',
      progressPercent: 95,
      ctaLabel: 'Solve Fractions',
    },
    tips: [
      {
        label: 'Follow Common-Denominator & GCD Steps',
        detail: 'Addition and subtraction scale unlike fractions to a shared denominator (e.g., 3/4 + 2/5 = 15/20 + 8/20 = 23/20) before reducing via Euclidean GCD.',
      },
      {
        label: 'Convert Mixed Numbers to Improper Fractions First',
        detail: 'Enter 1 3/4 as improper fraction 7/4 in the numerator and denominator fields before calculating.',
      },
      {
        label: 'Use Simplify & Compare Tabs Too',
        detail: 'Reduce large fractions to lowest terms or compare two fractions side by side via cross multiplication.',
      },
      {
        label: 'Keep Denominators Non-Zero',
        detail: 'A denominator of zero is mathematically undefined and blocked cleanly.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Math Coursework' },
      { icon: 'printer', label: 'Workshop Measurements' },
      { icon: 'calculator', label: 'Recipe Scaling' },
      { icon: 'sliders', label: 'Fraction Proofs' },
    ],
    limitations: [
      'Accepts integer numerators and non-zero integer denominators—convert mixed numbers to improper fractions before entry.',
      'Zero denominators are blocked because division by zero is undefined.',
      'Decimal approximations display readable rounded precision alongside exact rational fractions.',
      'Local browser computation only.',
    ],
    quickFixes: [
      {
        symptom: 'Solving proportional A : B = C : D scaling instead?',
        solution: 'Switch to Ratio Calculator for cross-multiplication proportion solving.',
        linkSlug: 'ratio-calculator',
        linkText: 'Open Ratio Calculator',
      },
      {
        symptom: 'Need trigonometric, logarithmic, or exponential functions?',
        solution: 'Open the full Scientific Calculator.',
        linkSlug: 'scientific-calculator',
        linkText: 'Open Scientific Calculator',
      },
    ],
    faqs: [
      {
        question: 'Why can a denominator not be zero?',
        answer: 'Division by zero is mathematically undefined, so every fraction denominator must be a non-zero integer.',
      },
      {
        question: 'Can the tool simplify improper fractions?',
        answer: 'Yes. It reduces both proper and improper fractions using GCD and displays a mixed-number form where appropriate (such as 23/20 = 1 3/20).',
      },
      {
        question: 'How do I enter a mixed number like 1 3/4?',
        answer: 'Convert the mixed number into an improper fraction first (1 3/4 becomes 7/4) before typing the numerator and denominator.',
      },
      {
        question: 'How does 3/4 + 2/5 work step by step?',
        answer: 'Convert both fractions to the common denominator 20 (15/20 + 8/20), add numerators to get 23/20, and convert to 1 3/20 (1.15).',
      },
    ],
  },
  'ratio-calculator': {
    heroTag: 'Proportional Solver · Simplify & Solve A:B = C:D',
    heroBenefits: [
      { title: 'Solve A, B, C, or D', subtitle: 'Cross multiplication solver' },
      { title: 'Simplify via GCF', subtitle: 'Reduces 18:24 → 3:4' },
      { title: 'Decimal X:1 View', subtitle: 'Clear relative comparison' },
    ],
    preview: {
      title: 'Worked Examples',
      controlLabel: 'Simplify & Proportion',
      controlValue: '18:24 → 3:4  |  2:5 = 8:x',
      secondaryLabel: 'Cross Multiplication',
      secondaryValue: '2x = 40 → x = 20',
      progressPercent: 85,
      ctaLabel: 'Solve Ratios',
    },
    tips: [
      {
        label: 'Keep Relative Quantities vs. Fractions Clear',
        detail: 'Ratios compare two separate values directly (not necessarily part-to-whole), while equivalent proportions keep that relationship across scales.',
      },
      {
        label: 'Divide by Greatest Common Factor to Simplify',
        detail: 'Reducing 18:24 by its greatest common factor 6 produces the simplified lowest-term ratio 3:4.',
      },
      {
        label: 'Cross Multiply to Solve Missing Terms',
        detail: 'Pick the unknown position (A, B, C, or D)—for 2:5 = 8:x, cross multiplying gives 2x = 40, so x = 20.',
      },
      {
        label: 'Use Aspect Ratio Tool for Pixel Dimensions',
        detail: 'Sizing images or video screens in 16:9 or 4:3? Open Aspect Ratio Calculator for pixel presets.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Recipe Scaling' },
      { icon: 'sliders', label: 'Map & Model Scales' },
      { icon: 'graduation', label: 'Algebra Proportions' },
      { icon: 'palette', label: 'Mix Ratios' },
    ],
    limitations: [
      'Cross multiplication cannot divide by zero if a diagonal divisor equals 0.',
      'Greatest-common-factor simplification applies to whole-number ratios.',
      'Solves direct linear proportions (A:B = C:D) rather than inverse proportions.',
      'Runs locally in browser memory.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating image or screen pixel dimensions (16:9, 4:3, 9:16)?',
        solution: 'Use Aspect Ratio Calculator with built-in pixel presets.',
        linkSlug: 'aspect-ratio-calculator',
        linkText: 'Open Aspect Ratio Tool',
      },
      {
        symptom: 'Adding or subtracting fractions step by step?',
        solution: 'Use Fraction Calculator for exact rational arithmetic.',
        linkSlug: 'fraction-calculator',
        linkText: 'Open Fraction Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Simplification & Cross Multiplication Work',
      intro: 'Equivalent ratios preserve the relative relationship A : B = C : D across any scaling factor.',
      cards: [
        {
          title: 'Greatest Common Factor Simplification',
          body: 'Divides both A and B by GCF(A, B)—for example, dividing 18:24 by 6 reduces it cleanly to 3:4.',
        },
        {
          title: 'Cross Multiplication (A×D = B×C)',
          body: 'Solves any selected missing slot A, B, C, or D—for 2:5 = 8:x, 2x = 5 × 8 = 40 yields x = 20.',
        },
      ],
      privacyNote: 'Calculations run locally in your browser without server transmission.',
    },
    faqs: [
      {
        question: 'How do you simplify a ratio like 18:24?',
        answer: 'Find the greatest common factor of both terms (6) and divide both numbers by it: (18 ÷ 6) : (24 ÷ 6) = 3:4.',
      },
      {
        question: 'How do I solve for a missing value such as 2:5 = 8:x?',
        answer: 'Use cross multiplication: 2 × x = 5 × 8, which gives 2x = 40 and x = 20.',
      },
      {
        question: 'How is a ratio different from a percentage?',
        answer: 'A ratio compares two separate quantities directly (e.g., 2 parts to 5 parts), whereas a percentage expresses one part out of 100.',
      },
      {
        question: 'Should I use this or Aspect Ratio Calculator for images?',
        answer: 'Use Ratio Calculator for general math proportions and mixing ratios; use Aspect Ratio Calculator for screen and image pixel dimensions.',
      },
    ],
  },
  'scientific-calculator': {
    heroTag: 'Engineering Math · Trig, Logs, Powers & Tape',
    heroBenefits: [
      { title: 'DEG / RAD Mode', subtitle: 'Switch trig angle units' },
      { title: 'Parentheses & Ops', subtitle: 'sin, cos, tan, log, ln, √, ^' },
      { title: 'Recent History', subtitle: 'Logs latest calculations' },
    ],
    preview: {
      title: 'Angle Mode Example',
      controlLabel: 'DEG vs. RAD',
      controlValue: 'sin(30°) = 0.5  |  sin(π/6) = 0.5',
      secondaryLabel: 'Log & Unary Keys',
      secondaryValue: 'log₁₀ · ln · x² · n! (≤170) · 1/x',
      progressPercent: 95,
      ctaLabel: 'Open Calculator',
    },
    tips: [
      {
        label: 'Always Check DEG vs. RAD Before Trig Keys',
        detail: 'sin(30) equals 0.5 in DEG mode (30 degrees), whereas sin(π/6) equals 0.5 in RAD mode—30 radians gives a different value.',
      },
      {
        label: 'Use Parentheses Around Compound Expressions',
        detail: 'Group numerators, denominators, and exponents explicitly with ( and ) so evaluation matches your intended formula.',
      },
      {
        label: 'Distinguish log (Base 10) From ln (Base e)',
        detail: 'Press log( for common base-10 logarithms (log₁₀(100) = 2) and ln( for natural base-e logarithms (ln(e) = 1).',
      },
      {
        label: 'Review Recent Calculations Below Keypad',
        detail: 'Inspect your latest evaluated expressions in the Recent Calculations log without retyping.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Physics & Calculus' },
      { icon: 'calculator', label: 'Trig & Logarithms' },
      { icon: 'code', label: 'Powers & Factorials' },
      { icon: 'file', label: 'Engineering Checks' },
    ],
    limitations: [
      'Real-number arithmetic only—complex/imaginary results (such as √-1) and domain errors are flagged cleanly.',
      'Factorials (n!) support non-negative integers up to 170! before IEEE-754 floating-point overflow.',
      'Recent Calculations history clears on page reload.',
      'Does not plot 2D function graphs.',
    ],
    quickFixes: [
      {
        symptom: 'Got an unexpected sine, cosine, or tangent result?',
        solution: 'Verify whether your angle mode is set to DEG or RAD above the display.',
      },
      {
        symptom: 'Need exact rational fractions instead of rounded decimals?',
        solution: 'Keep exact numerators and denominators inside Fraction Calculator.',
        linkSlug: 'fraction-calculator',
        linkText: 'Open Fraction Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Angle Modes, Parentheses & Logarithms Evaluate',
      intro: 'Expressions evaluate safely with explicit DEG/RAD angle conversion and IEEE-754 noise cleanup.',
      cards: [
        {
          title: 'DEG vs. RAD Angle Handling',
          body: 'DEG converts inputs by π ÷ 180 before evaluating sin, cos, and tan (so sin(30°) = 0.5), whereas RAD passes radians directly (sin(π/6) = 0.5).',
        },
        {
          title: 'Logarithms, Powers & Unary Keys',
          body: 'Includes log (base 10), ln (base e), √, xʸ, constants π and e, plus immediate x², n! (0–170), 1/x, and ± sign toggle.',
        },
      ],
      privacyNote: 'Evaluates locally inside your browser tab.',
    },
    faqs: [
      {
        question: 'Why does sin(30) give 0.5 in DEG mode vs. -0.988 in RAD mode?',
        answer: 'DEG treats 30 as 30 degrees (sin(30°) = 0.5), while RAD treats 30 as 30 radians (where sin(π/6) = 0.5). Confirm DEG vs. RAD before evaluating trig functions.',
      },
      {
        question: 'What is the difference between log and ln?',
        answer: 'log computes base-10 logarithms (log₁₀), whereas ln computes natural base-e logarithms (logₑ).',
      },
      {
        question: 'What is the largest factorial (n!) supported?',
        answer: 'Factorials work for non-negative integers up to 170! within standard IEEE-754 floating-point limits.',
      },
      {
        question: 'Is complex number math supported?',
        answer: 'No—real-number domain limits apply, so square roots or logarithms of negative numbers display a clean error.',
      },
    ],
  },
  'sentence-counter': {
    heroTag: 'Readability Check · Sentences & Avg Length',
    heroBenefits: [
      { title: 'Sentence & Word Tally', subtitle: 'Counts sentences, words, paras' },
      { title: 'Avg Sentence Length', subtitle: 'Words per sentence metric' },
      { title: 'Flesch Readability', subtitle: 'Live readability estimate' },
    ],
    preview: {
      title: 'Sample Analysis',
      controlLabel: '3-Sentence Passage',
      controlValue: '3 Sentences · 11 Words',
      secondaryLabel: 'Average Length',
      secondaryValue: '3.7 Words / Sentence',
      progressPercent: 85,
      ctaLabel: 'Count Sentences',
    },
    tips: [
      {
        label: 'Watch Terminal Punctuation & Abbreviations',
        detail: 'Automatic splitting relies on periods, exclamation marks, and question marks followed by spaces—abbreviations (Mr., Dr.) and unusual punctuation can affect counts.',
      },
      {
        label: 'Balance Avg Words Per Sentence With Clarity',
        detail: 'Shorter sentences (like 3.7 words/sentence in brief checklists) improve scannability, though clear structure and varied rhythm also matter for readability.',
      },
      {
        label: 'Check Paragraphs & Character Counts Together',
        detail: 'Monitor Paragraphs and Characters alongside Avg words/sentence to trim long walls of text.',
      },
      {
        label: 'Pair With Word Counter for Keyword & Goal Tracking',
        detail: 'Open Word Counter when you also need target word bars or top repeated words.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Essay Editing' },
      { icon: 'file', label: 'Blog Readability' },
      { icon: 'globe', label: 'UX Microcopy' },
      { icon: 'mail', label: 'Clear Reports' },
    ],
    limitations: [
      'Abbreviations (such as Mr., Dr., or U.S.), decimal points followed by spaces, and unusual punctuation can affect automatic sentence boundary detection.',
      'Shorter sentences alone do not guarantee readability without clear structure and varied phrasing.',
      'Does not perform grammar or spell checking.',
      'Pasted drafts remain strictly in temporary browser state.',
    ],
    quickFixes: [
      {
        symptom: 'Tracking essay word goals and word frequency density?',
        solution: 'Inspect complete document metrics inside Word Counter.',
        linkSlug: 'word-counter',
        linkText: 'Open Word Counter',
      },
      {
        symptom: 'Removing messy double spaces and stray line breaks first?',
        solution: 'Clean pasted draft formatting in Text Cleaner.',
        linkSlug: 'text-cleaner',
        linkText: 'Open Text Cleaner',
      },
    ],
    methodologyFallback: {
      heading: 'How Sentence Counting & Average Sentence Length Work',
      intro: 'Splits text on terminal punctuation (. ! ?) followed by spacing to count sentences and compute average words per sentence.',
      cards: [
        {
          title: 'Terminal Punctuation Splitting',
          body: 'Segments sentences at periods, question marks, and exclamation points—note that abbreviations (Mr., Dr.) or unusual punctuation may trigger extra splits.',
        },
        {
          title: 'Average Words Per Sentence & Readability',
          body: 'Divides total words by detected sentences (e.g., 11 words ÷ 3 sentences ≈ 3.7 words/sentence) alongside Flesch Reading Ease scoring.',
        },
      ],
      privacyNote: 'Unpublished essays and drafts stay locally inside your browser tab.',
    },
    faqs: [
      {
        question: 'Can abbreviations like Mr. or Dr. affect sentence counts?',
        answer: 'Yes. Because automatic sentence detection splits on terminal punctuation (. ! ?) followed by spaces, abbreviations, certain decimals, or unusual punctuation can affect the detected count.',
      },
      {
        question: 'Do shorter sentences automatically guarantee readable writing?',
        answer: 'Not on their own. Shorter averages reduce dense walls of text, while clear structure, logical transitions, and varied phrasing make writing genuinely easy to read.',
      },
      {
        question: 'How is average words per sentence calculated?',
        answer: 'Total words divided by detected sentences—for example, "Open the document. Check the final page. Is the signature visible?" has 11 words across 3 sentences, averaging about 3.7 words per sentence.',
      },
      {
        question: 'How is Sentence Counter different from Word Counter?',
        answer: 'Sentence Counter focuses on sentence totals, average words per sentence, average characters per word, and readability, whereas Word Counter emphasizes word goals and frequency density.',
      },
    ],
  },
  'number-to-words': {
    heroTag: 'Check & Invoice Helper · Western, Indian & Currency',
    heroBenefits: [
      { title: 'Western & Indian', subtitle: 'Million vs. Lakh / Crore' },
      { title: 'Currency Checks', subtitle: 'USD, INR, EUR, GBP, Generic' },
      { title: 'Decimals & Case', subtitle: 'Title, UPPER, lower' },
    ],
    preview: {
      title: '1,500,000 Example',
      controlLabel: 'Western vs. Indian',
      controlValue: 'One Million Five Hundred Thousand',
      secondaryLabel: 'Indian System Output',
      secondaryValue: 'Fifteen Lakh (+ Check Currency)',
      progressPercent: 95,
      ctaLabel: 'Spell Out Numbers',
    },
    tips: [
      {
        label: 'Compare Western vs. Indian Grouping Side by Side',
        detail: '1,500,000 reads as "one million five hundred thousand" in Western numbering and "fifteen lakh" in the Indian numbering system.',
      },
      {
        label: 'Choose Title, Upper, or Lower Case',
        detail: 'Toggle Title Case or UPPER CASE before copying text onto invoices, contracts, or formal drafts.',
      },
      {
        label: 'Use Currency Formatting Responsibly on Cheques',
        detail: 'Card 3 formats USD, INR (Rupees/Paise), EUR, GBP, and Generic currency wording—always verify the phrasing and your bank’s check rules first.',
      },
      {
        label: 'Check Decimal Spelling Carefully',
        detail: 'The converter supports decimal inputs, spelling fractional digits in Cards 1–2 and cents/paise in Card 3.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Invoices & Cheques' },
      { icon: 'printer', label: 'Legal Contracts' },
      { icon: 'graduation', label: 'Place-Value Learning' },
      { icon: 'calculator', label: 'Financial Drafts' },
    ],
    limitations: [
      'Always verify currency wording and your bank’s required format before using converted text on a cheque or financial instrument.',
      'Outputs written English using Western International and Indian English numbering conventions.',
      'Extremely large integers exceeding standard safe JavaScript numeric precision may lose trailing digits.',
      'Runs locally inside browser memory.',
    ],
    quickFixes: [
      {
        symptom: 'Adjusting capitalization of surrounding contract paragraphs?',
        solution: 'Format headings or text blocks in Text Case Converter.',
        linkSlug: 'text-case-converter',
        linkText: 'Open Case Converter',
      },
      {
        symptom: 'Evaluating multi-step calculations before spelling amounts?',
        solution: 'Calculate figures first inside Scientific Calculator.',
        linkSlug: 'scientific-calculator',
        linkText: 'Open Scientific Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Western 3-Digit vs. Indian 3-2-2 Grouping & Currency Formatting',
      intro: 'Place-value grouping determines how identical numeric figures read across international and Indian systems.',
      cards: [
        {
          title: 'Western vs. Indian Place Value',
          body: 'Western groups by thousands (1,500,000 = one million five hundred thousand), whereas Indian grouping (15,00,000 = fifteen lakh) pairs digits after the initial hundred block.',
        },
        {
          title: 'Currency & Decimal Check Formatting',
          body: 'Card 3 maps decimals into cents or paise for USD, INR, EUR, GBP, and Generic currencies; confirm bank-specific wording before issuing checks.',
        },
      ],
      privacyNote: 'Invoice and check figures convert locally inside browser memory.',
    },
    faqs: [
      {
        question: 'Does this tool support decimal numbers?',
        answer: 'Yes. The tool supports decimal number input, spelling fractional digits clearly in standard cards and mapping cents or paise in the currency format card.',
      },
      {
        question: 'Why does 1,500,000 read differently in Western vs. Indian mode?',
        answer: 'Western numbering groups digits by threes (one million five hundred thousand), whereas Indian numbering uses lakh and crore grouping (fifteen lakh).',
      },
      {
        question: 'Should I verify check wording before submitting to a bank?',
        answer: 'Yes. Review the currency wording and confirm your bank’s required check format before writing any financial document.',
      },
      {
        question: 'Which currency formats are available in Card 3?',
        answer: 'You can switch between USD (Dollars & Cents), INR (Rupees & Paise), EUR (Euros & Cents), GBP (Pounds & Pence), and Generic units.',
      },
    ],
  },
};
