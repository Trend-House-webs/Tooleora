import { ToolExtendedContent } from './toolExtendedContentTypes';

export const STUDENT_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = {
  'percentage-calculator': {
    heroTag: 'Percent Formulas · X of Y, Share & Change',
    heroBenefits: [
      { title: 'Three Modes', subtitle: '% of Y, Share, % Change' },
      { title: 'Instant Answers', subtitle: 'Updates as you type' },
      { title: 'Zero Uploads', subtitle: 'Pure browser math' },
    ],
    preview: {
      title: 'Quick Formula',
      controlLabel: 'Mode 1 Example',
      controlValue: '20% of 450 = 90',
      secondaryLabel: 'Formula Shown',
      secondaryValue: '(X / 100) × Y',
      progressPercent: 80,
      ctaLabel: 'Calculate Percentages',
    },
    tips: [
      {
        label: 'Pick the Right Card Before Typing',
        detail: 'Use "X% of Y" for discounts or tips, "X is what % of Y" for test shares, and "% Change" for before-vs-after comparisons.',
      },
      {
        label: 'Watch Positive vs. Negative Sign in % Change',
        detail: 'Going from 120 down to 90 displays -25%, clearly signaling direction relative to your starting value.',
      },
      {
        label: 'Keep Starting Value Non-Zero',
        detail: 'Percentage share and change divide by the base value, so zero bases are flagged cleanly instead of producing undefined errors.',
      },
      {
        label: 'Copy Clean Totals Straight From Output',
        detail: 'Use decimals cleanly for finance taxes, commissions, and grading splits.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Discounts & Tax' },
      { icon: 'graduation', label: 'Quiz Ratios' },
      { icon: 'file', label: 'Budget Splits' },
      { icon: 'globe', label: 'Conversion Rates' },
    ],
    limitations: [
      'Dividing by a base value of zero in Mode 2 or Mode 3 cannot produce a finite percentage.',
      'Percentage increase followed by the same percentage decrease does not return to the original base number.',
      'Does not chain weighted multi-item exam categories—use Grade Calculator for syllabi.',
      'Uses standard double-precision JavaScript floating-point arithmetic.',
    ],
    quickFixes: [
      {
        symptom: 'Need directional markup or growth steps?',
        solution: 'Use the dedicated Percentage Increase Calculator with quick presets.',
        linkSlug: 'percentage-increase-calculator',
        linkText: 'Open % Increase',
      },
      {
        symptom: 'Calculating marks out of total test points?',
        solution: 'Track multi-subject scores directly in Marks Percentage Calculator.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    methodologyFallback: {
      heading: 'The Three Core Percentage Equations',
      intro: 'Every percentage task resolves cleanly using one of three deterministic algebraic identities.',
      cards: [
        {
          title: 'X% of Y & Share Equations',
          body: 'Part = (X / 100) × Y finds a slice of a base total, whereas Share % = (X / Y) × 100 converts a ratio into parts per hundred.',
        },
        {
          title: 'Directional % Change Equation',
          body: 'Change % = ((New − Old) / |Old|) × 100 divides the net difference by the starting baseline.',
        },
      ],
      privacyNote: 'All numbers stay purely in local browser state with zero data logging.',
    },
    faqs: [
      {
        question: 'How do I find what percentage one number is of another?',
        answer: 'Use the second calculator panel ("X is what % of Y")—it divides your partial score X by the total Y and multiplies by 100.',
      },
      {
        question: 'Why does adding 20% then subtracting 20% give less than the original number?',
        answer: 'Because the 20% decrease applies to the larger inflated total rather than the original starting value (100 -> 120 -> 96).',
      },
      {
        question: 'Can I enter decimal inputs like 7.25% sales tax?',
        answer: 'Yes. Both percentages and base numbers accept decimals cleanly.',
      },
      {
        question: 'Are calculations saved on any server?',
        answer: 'No, everything evaluates live inside your browser tab.',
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
      controlLabel: 'Scale Mode',
      controlValue: 'Standard 4.0 / 4.33 / 5.0',
      secondaryLabel: 'Formula',
      secondaryValue: 'Σ(Points × Credits) / ΣCredits',
      progressPercent: 88,
      ctaLabel: 'Calculate Term GPA',
    },
    tips: [
      {
        label: 'Pick Your School’s Exact Scale First',
        detail: 'Switch between Standard 4.0 (A = 4.0), Honors 4.33 (A+ = 4.33), or Weighted 5.0 before choosing course letter grades.',
      },
      {
        label: 'Enter Real Course Credit Hours',
        detail: 'A 4-credit lab weighs twice as much as a 2-credit seminar; enter accurate credit hours for true GPA accuracy.',
      },
      {
        label: 'Test "What-If" Final Grades',
        detail: 'Adjust one or two pending grades to see how raising a C+ to a B affects your semester total.',
      },
      {
        label: 'Combine Multiple Terms Next',
        detail: 'Once you have term GPAs, combine all completed semesters inside CGPA Calculator.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'College Semesters' },
      { icon: 'calculator', label: 'AP / Honors High School' },
      { icon: 'file', label: 'Scholarship Checks' },
      { icon: 'sliders', label: 'What-If Planning' },
    ],
    limitations: [
      'Uses standard North American letter-grade mappings (A+ through F); institutional +/- cutoffs vary by university.',
      'Pass/Fail or Audit courses without GPA weight should be omitted from GPA course rows.',
      'Calculates one term/course list per session without external cloud saving.',
      'Verify final transcript totals against your registrar’s official policy.',
    ],
    quickFixes: [
      {
        symptom: 'Tracking cumulative GPA across 4–8 semesters?',
        solution: 'Combine prior term GPAs and credits in CGPA Calculator.',
        linkSlug: 'cgpa-calculator',
        linkText: 'Open CGPA Calculator',
      },
      {
        symptom: 'Still inside one class wondering what final score you need?',
        solution: 'Calculate required final exam percentages inside Grade Calculator.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
    ],
    faqs: [
      {
        question: 'How is weighted GPA calculated from letter grades and credits?',
        answer: 'Multiply each course’s grade point value by its credit hours to get quality points, sum all quality points, and divide by total credit hours.',
      },
      {
        question: 'Does an A+ count as 4.33 or 4.0?',
        answer: 'On Standard 4.0 scales, A and A+ both award 4.0; on Honors 4.33 scales, A+ awards 4.33. Select whichever scale your school publishes.',
      },
      {
        question: 'Should Pass/Fail courses be added?',
        answer: 'No—credit-bearing Pass/Fail courses normally award earned credits without affecting quality points or GPA.',
      },
      {
        question: 'Do my course names or grades leave my device?',
        answer: 'No. Your academic entries remain strictly inside your browser tab.',
      },
    ],
  },
  'study-timer': {
    heroTag: 'Focus Stopwatch · Session & Break Tracker',
    heroBenefits: [
      { title: 'Flexible Presets', subtitle: '25m, 50m, Custom Timer' },
      { title: 'Web Audio Alert', subtitle: 'Soft chime on finish' },
      { title: 'Browser Native', subtitle: 'No distracting clutter' },
    ],
    preview: {
      title: 'Study Session',
      controlLabel: 'Default Sprint',
      controlValue: '25:00 Focus / 05:00 Rest',
      secondaryLabel: 'Audio Alert',
      secondaryValue: 'Web Audio Chime',
      progressPercent: 75,
      ctaLabel: 'Start Study Timer',
    },
    tips: [
      {
        label: 'Match Block Length to Subject Density',
        detail: 'Use 25-minute blocks for flashcards or heavy reading, and 50-minute deep blocks for coding or practice exams.',
      },
      {
        label: 'Keep the Tab Open for Reliable Chimes',
        detail: 'Modern browsers preserve countdown accuracy best when the tab stays active or un-suspended in your window.',
      },
      {
        label: 'Step Away From Screens During Rest',
        detail: 'Short 5–10 minute walks or hydration breaks prevent cognitive fatigue much better than scrolling social feeds.',
      },
      {
        label: 'Prefer Structured 4-Cycle Pomodoro?',
        detail: 'Switch to Pomodoro Timer if you want tracked 4-round cycles with automatic long breaks.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Exam Cramming' },
      { icon: 'clock', label: 'Deep Reading' },
      { icon: 'code', label: 'Coding Sprints' },
      { icon: 'file', label: 'Essay Drafting' },
    ],
    limitations: [
      'Countdown runs inside an active browser tab; putting your laptop to sleep pauses timer intervals until awake.',
      'Browser autoplay policies require clicking Start once before sound notifications can chime.',
      'Does not store long-term multi-week analytics across devices.',
      'No desktop OS notification permissions required.',
    ],
    quickFixes: [
      {
        symptom: 'Want 4-round Pomodoro cycle tracking?',
        solution: 'Open the dedicated Pomodoro Timer with built-in long breaks.',
        linkSlug: 'pomodoro-timer',
        linkText: 'Open Pomodoro Timer',
      },
      {
        symptom: 'Estimating how long a chapter will take to read first?',
        solution: 'Paste your notes into Reading Time Calculator to plan focus blocks.',
        linkSlug: 'reading-time-calculator',
        linkText: 'Estimate Reading Time',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser Focus Timing & Audio Chimes Work',
      intro: 'Timer ticks synchronize against local interval state and trigger synthesized Web Audio tones when reaching 00:00.',
      cards: [
        {
          title: 'Zero-Asset Web Audio Bell',
          body: 'AudioContext synthesizes a clean chime natively without loading external MP3 notification files.',
        },
        {
          title: 'Distraction-Free Local State',
          body: 'No logins, leaderboards, or push permissions interrupt your study block.',
        },
      ],
      privacyNote: 'Runs inside your browser tab without storing study logs remotely.',
    },
    faqs: [
      {
        question: 'Will the timer still chime if I switch to another tab?',
        answer: 'Usually yes in desktop browsers once you have clicked Start, though aggressive battery-saver modes on mobile can suspend background tabs.',
      },
      {
        question: 'Can I set custom durations other than 25 minutes?',
        answer: 'Yes. Pick quick presets or adjust focus and break lengths directly before pressing Start.',
      },
      {
        question: 'How is Study Timer different from Pomodoro Timer?',
        answer: 'Study Timer gives flexible standalone focus/break countdowns, whereas Pomodoro Timer follows automatic 4-sprint work/short-break/long-break cycles.',
      },
      {
        question: 'Does it require an account?',
        answer: 'No, press Start and focus immediately.',
      },
    ],
  },
  'percentage-increase-calculator': {
    heroTag: 'Growth Math · Value + % Markup',
    heroBenefits: [
      { title: 'Net Growth', subtitle: 'Amount & new total' },
      { title: 'Reverse Check', subtitle: 'Supports base + %' },
      { title: 'Instant Presets', subtitle: 'Tax, markup, raise tests' },
    ],
    preview: {
      title: 'Increase Formula',
      controlLabel: 'Example',
      controlValue: '200 + 15% = 230',
      secondaryLabel: 'Net Gain',
      secondaryValue: '+30.00 Added',
      progressPercent: 85,
      ctaLabel: 'Calculate Increase',
    },
    tips: [
      {
        label: 'Apply Exact Tax, Tip, or Salary Raises',
        detail: 'Enter your starting cost or salary and the percentage uplift to see both the added increment and final total.',
      },
      {
        label: 'Verify Store Markup Pricing',
        detail: 'Type wholesale cost plus desired markup % to price items cleanly in one step.',
      },
      {
        label: 'Keep Original Base Clean',
        detail: 'Enter positive numbers for standard retail/salary increases cleanly without commas.',
      },
      {
        label: 'Need Markdown Discounts Instead?',
        detail: 'Switch directly to Percentage Decrease Calculator for subtraction discounts.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Sales Tax & Tips' },
      { icon: 'file', label: 'Salary Raises' },
      { icon: 'globe', label: 'Retail Markups' },
      { icon: 'graduation', label: 'Growth Homework' },
    ],
    limitations: [
      'Computes single-step percentage additions; compound multi-year growth requires multiplying sequentially.',
      'Standard retail "markup %" (on cost) differs from "gross margin %" (on selling price).',
      'Purely numeric calculator with no currency exchange rates.',
      'Outputs round cleanly for display readability.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating a store discount or price drop?',
        solution: 'Subtract percentages accurately inside Percentage Decrease Calculator.',
        linkSlug: 'percentage-decrease-calculator',
        linkText: 'Open % Decrease',
      },
      {
        symptom: 'Comparing two historical numbers for % change?',
        solution: 'Use the 3-mode Percentage Calculator to compare Old vs. New values.',
        linkSlug: 'percentage-calculator',
        linkText: 'Open Percentage Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Percentage Increase & Markup Formula',
      intro: 'Increasing a starting amount by P% scales it by (1 + P/100).',
      cards: [
        {
          title: 'Two-Step Breakdown',
          body: 'Increase Amount = Base × (Percent / 100), then Final Value = Base + Increase Amount.',
        },
        {
          title: 'Single Multiplier Form',
          body: 'Equivalent shortcut: Final Value = Base × (1 + Percent / 100), e.g., 200 × 1.15 = 230.',
        },
      ],
      privacyNote: 'Evaluates locally inside your browser without storing financial inputs.',
    },
    faqs: [
      {
        question: 'How do I add 15% onto a price?',
        answer: 'Multiply the original price by 1.15 (or enter Base and 15% here to see both the +15% amount and final price).',
      },
      {
        question: 'What is the difference between markup and profit margin?',
        answer: 'Markup adds a percentage onto cost (cost × 1.25), while profit margin expresses profit as a fraction of the final selling price.',
      },
      {
        question: 'Can I calculate growth greater than 100%?',
        answer: 'Yes—for example, a 150% increase on 100 yields +150 added for a final value of 250.',
      },
      {
        question: 'Is there any input limit or server call?',
        answer: 'No, calculations happen immediately inside browser JavaScript.',
      },
    ],
  },
  'percentage-decrease-calculator': {
    heroTag: 'Discount Math · Value - % Reduction',
    heroBenefits: [
      { title: 'Exact Savings', subtitle: 'Amount off & final price' },
      { title: 'Compare Mode', subtitle: 'Check drop from Old to New' },
      { title: 'Browser Fast', subtitle: 'No ads inside inputs' },
    ],
    preview: {
      title: 'Decrease Formula',
      controlLabel: 'Example',
      controlValue: '200 − 25% = 150',
      secondaryLabel: 'Saved Amount',
      secondaryValue: '-50.00 Deducted',
      progressPercent: 75,
      ctaLabel: 'Calculate Decrease',
    },
    tips: [
      {
        label: 'Check Real Sale Prices & Coupons',
        detail: 'Enter sticker price and discount % to view exact money saved and final checkout price before tax.',
      },
      {
        label: 'Measure Price Drops Between Two Dates',
        detail: 'Compare an old price against a reduced price to confirm the true percentage discount advertised.',
      },
      {
        label: 'Remember Sequential Discounts Don’t Simply Add',
        detail: 'An extra 20% off an already 30%-discounted item equals 44% off total—not 50%. Run the second discount on the first reduced total.',
      },
      {
        label: 'Need Reverse Markup Calculation?',
        detail: 'Use Percentage Increase Calculator when adding fees, taxes, or raises instead.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Sale Discounts' },
      { icon: 'file', label: 'Budget Cuts' },
      { icon: 'globe', label: 'Traffic Drops' },
      { icon: 'graduation', label: 'Depreciation' },
    ],
    limitations: [
      'Subtracts one percentage step per calculation; apply stacked coupons in two consecutive steps.',
      'Does not include local sales tax automatically after discount—add tax afterwards if estimating receipt totals.',
      'Percentages over 100% produce negative final values.',
      'Pure client-side math only.',
    ],
    quickFixes: [
      {
        symptom: 'Adding sales tax after taking a discount?',
        solution: 'Apply tax onto your discounted amount in Percentage Increase Calculator.',
        linkSlug: 'percentage-increase-calculator',
        linkText: 'Add Tax %',
      },
      {
        symptom: 'Calculating grade or weight splits?',
        solution: 'Use the multi-mode Percentage Calculator for share ratios.',
        linkSlug: 'percentage-calculator',
        linkText: 'Open Percentage Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Percentage Decrease & Discount Formula',
      intro: 'Subtracting P% multiplies your starting value by (1 − P/100).',
      cards: [
        {
          title: 'Discount & Net Price',
          body: 'Amount Saved = Base × (Percent / 100); Sale Price = Base − Amount Saved.',
        },
        {
          title: 'Drop From Old to New',
          body: 'Drop % = ((Old − New) / |Old|) × 100 measures how sharply a number fell.',
        },
      ],
      privacyNote: 'Evaluates strictly inside local browser memory.',
    },
    faqs: [
      {
        question: 'Why does "20% off plus an extra 20% off" equal 36% instead of 40%?',
        answer: 'The second 20% applies to the reduced 80% price (0.80 × 0.80 = 0.64), leaving 64% paid—a 36% total reduction.',
      },
      {
        question: 'How do I calculate a 15% discount quickly?',
        answer: 'Multiply the original value by 0.85, or enter Base and 15 into Percentage Decrease Calculator.',
      },
      {
        question: 'Can percentages exceed 100%?',
        answer: 'Yes mathematically, though real-world discounts above 100% result in negative numbers.',
      },
      {
        question: 'Are price or budget entries stored?',
        answer: 'No, nothing leaves your browser session.',
      },
    ],
  },
  'marks-percentage-calculator': {
    heroTag: 'Exam Score Converter · Multi-Subject Tally',
    heroBenefits: [
      { title: 'Single or Multi-Subject', subtitle: 'Add multiple exam rows' },
      { title: 'Exact Percentage', subtitle: '(Obtained / Total) × 100' },
      { title: 'Grade Letter Hint', subtitle: 'Instant performance summary' },
    ],
    preview: {
      title: 'Score Summary',
      controlLabel: 'Sample Marks',
      controlValue: '425 / 500 Marks',
      secondaryLabel: 'Computed %',
      secondaryValue: '85.00% (Grade A)',
      progressPercent: 85,
      ctaLabel: 'Calculate Marks %',
    },
    tips: [
      {
        label: 'Sum Multi-Subject Report Cards Cleanly',
        detail: 'Add rows for Math, Science, English, and Electives even when maximum marks differ (e.g., 100 vs. 50) to compute true aggregate percentage.',
      },
      {
        label: 'Check Marks > Total Safeguard',
        detail: 'Verify obtained marks never accidentally exceed maximum marks unless bonus extra credit was explicitly awarded.',
      },
      {
        label: 'Distinguish Marks % From Weighted Course Grades',
        detail: 'When exams carry unequal syllabus percentage weights (like 20% quizzes + 40% final), use Grade Calculator instead.',
      },
      {
        label: 'Convert Board Percentages Before Applications',
        detail: 'Check accurate 2-decimal precision before filling college admission forms.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Board & Midterm Exams' },
      { icon: 'calculator', label: 'Quiz Totals' },
      { icon: 'file', label: 'Admission Forms' },
      { icon: 'sliders', label: 'Score Checks' },
    ],
    limitations: [
      'Treats raw maximum marks as relative point weight unless syllabus percentage weights are entered separately in Grade Calculator.',
      'Grade bands vary by country and university board—confirm letter cutoffs on your official mark sheet.',
      'Zero maximum marks cannot produce a percentage.',
      'Saves no transcript history externally.',
    ],
    quickFixes: [
      {
        symptom: 'Course uses weighted categories like 30% Midterm + 40% Final?',
        solution: 'Switch to Grade Calculator for weighted syllabus averages and target exam goals.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
      {
        symptom: 'Need multi-semester CGPA on 4.0 or 10.0 scale?',
        solution: 'Combine completed semester GPAs inside CGPA Calculator.',
        linkSlug: 'cgpa-calculator',
        linkText: 'Open CGPA Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Single & Multi-Subject Marks Percentage Works',
      intro: 'All obtained marks sum into a numerator divided by the sum of all maximum possible marks.',
      cards: [
        {
          title: 'Aggregate Ratio Formula',
          body: 'Percentage = (Sum of Obtained Marks / Sum of Maximum Marks) × 100.',
        },
        {
          title: 'Mixed Maximum Marks Safe',
          body: 'Combining a 45/50 lab and an 82/100 exam calculates 127 / 150 = 84.67% accurately rather than averaging raw percentages unfairly.',
        },
      ],
      privacyNote: 'Student marks stay strictly inside your browser tab.',
    },
    faqs: [
      {
        question: 'Can I combine subjects with different maximum marks like 50 and 100?',
        answer: 'Yes. Summing total obtained marks divided by total maximum marks accurately weights each paper by its point value.',
      },
      {
        question: 'How is Marks Percentage different from Weighted Grade Calculator?',
        answer: 'Marks Percentage computes raw points earned over maximum points across tests, while Grade Calculator handles fixed syllabus weights (e.g., 25% Homework, 40% Final) and predicts needed final scores.',
      },
      {
        question: 'Can I add extra subjects dynamically?',
        answer: 'Yes, add or remove subject rows in the workspace before resetting.',
      },
      {
        question: 'Do exam scores leave my browser?',
        answer: 'No, everything calculates locally.',
      },
    ],
  },
  'date-difference-calculator': {
    heroTag: 'Calendar Math · Days, Weeks & Business Days',
    heroBenefits: [
      { title: 'Exact Calendar Span', subtitle: 'Years, months, days' },
      { title: 'Business Day Count', subtitle: 'Separates weekdays/wknds' },
      { title: 'Timezone Safe', subtitle: 'Local midnight math' },
    ],
    preview: {
      title: 'Date Span Engine',
      controlLabel: 'Sample Span',
      controlValue: 'Jan 1 -> Jan 10, 2026',
      secondaryLabel: 'Business Days',
      secondaryValue: '7 Weekdays · 3 Wknds',
      progressPercent: 70,
      ctaLabel: 'Calculate Date Span',
    },
    tips: [
      {
        label: 'Check Inclusive vs. Exclusive End Date',
        detail: 'Toggle Inclusive mode when counting full contract/sprint days where both start and end dates count (e.g., Jan 1–Jan 10 = 10 days).',
      },
      {
        label: 'Switch Date Display Formats Cleanly',
        detail: 'Pick ISO (YYYY-MM-DD), US (MM/DD/YYYY), or EU (DD/MM/YYYY) display formatting for clean copy-paste.',
      },
      {
        label: 'Separate Weekdays From Weekends',
        detail: 'Project planners and HR teams can immediately inspect Monday–Friday working days alongside weekend counts.',
      },
      {
        label: 'Use Quick Scenario Presets',
        detail: 'Test quarter spans, project sprints, and multi-month deadlines in one click.',
      },
    ],
    useCases: [
      { icon: 'clock', label: 'Project Sprints' },
      { icon: 'file', label: 'Contract Terms' },
      { icon: 'graduation', label: 'Exam Countdowns' },
      { icon: 'globe', label: 'Travel Planning' },
    ],
    limitations: [
      'Counts standard Monday–Friday business days without deducting country-specific public holidays.',
      'Reversing End Date earlier than Start Date swaps or validates clearly depending on span mode.',
      'Uses Gregorian calendar rules across browser Date objects.',
      'Does not account for sub-day hour/minute timezones (measures full calendar dates).',
    ],
    quickFixes: [
      {
        symptom: 'Calculating exact chronological age from a birthday?',
        solution: 'Use Age Calculator for exact years, months, days, and next birthday countdown.',
        linkSlug: 'age-calculator',
        linkText: 'Open Age Calculator',
      },
      {
        symptom: 'Converting Unix timestamps to UTC/Local ISO dates?',
        solution: 'Use Unix Timestamp Converter for epoch seconds & milliseconds.',
        linkSlug: 'timestamp-converter',
        linkText: 'Open Timestamp Converter',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between Inclusive and Exclusive day counts?',
        answer: 'Exclusive mode counts full 24-hour gaps between dates (Jan 1 to Jan 10 = 9 days), while Inclusive mode counts both start and end dates as active days (10 days).',
      },
      {
        question: 'Does Business Day counting skip weekends automatically?',
        answer: 'Yes. Saturdays and Sundays are tallied separately as weekend days so Monday–Friday working days stand out clearly.',
      },
      {
        question: 'Why does local midnight math prevent off-by-one Daylight Saving bugs?',
        answer: 'Stepping local calendar dates instead of dividing raw milliseconds avoids 23-hour DST transition shifts.',
      },
      {
        question: 'Are public holidays excluded?',
        answer: 'No, because holidays differ by country and region; subtract regional bank holidays from the weekday total if needed.',
      },
    ],
  },
  'reading-time-calculator': {
    heroTag: 'Speech & Reading Pacing · WPM Breakdown',
    heroBenefits: [
      { title: '3 Speed Tiers', subtitle: 'Reading, Speaking, Skim' },
      { title: 'Sample Loader', subtitle: 'Test draft pace fast' },
      { title: 'Browser Local', subtitle: 'Drafts never uploaded' },
    ],
    preview: {
      title: 'Pacing Metrics',
      controlLabel: 'Pace Profiles',
      controlValue: 'Slow · Average · Fast',
      secondaryLabel: 'Outputs',
      secondaryValue: 'Read & Speech Duration',
      progressPercent: 80,
      ctaLabel: 'Measure Reading Time',
    },
    tips: [
      {
        label: 'Time Keynote Talks & Podcasts Separately From Blogs',
        detail: 'Speaking aloud takes roughly 60%–70% longer per word than silent reading—always check Speech Time before locking presentation scripts.',
      },
      {
        label: 'Keep Technical Chapters Conservative',
        detail: 'Dense code tutorials, legal clauses, or textbook proofs slow natural reading speeds compared to light fiction.',
      },
      {
        label: 'Use Word Counter for Deeper Density Stats',
        detail: 'Check longest words, paragraph counts, and character caps alongside pacing.',
      },
      {
        label: 'Paste Clean Drafts Directly',
        detail: 'Markdown symbols or code blocks inflate raw token counts slightly if unstripped.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Blog Read Badges' },
      { icon: 'graduation', label: 'Speech Timing' },
      { icon: 'globe', label: 'Video Scripts' },
      { icon: 'clock', label: 'Study Schedules' },
    ],
    limitations: [
      'Pacing estimates assume standard English prose; dense math equations, charts, or foreign scripts alter actual reading speed.',
      'Speaking estimates exclude improvised Q&A or slide pause buffers.',
      'Runs cleanly on local pasted text without saving drafts across refreshes.',
      'Does not fetch external URLs—paste article body text directly.',
    ],
    quickFixes: [
      {
        symptom: 'Need full word, sentence, and character counts?',
        solution: 'Inspect complete document metrics inside Word Counter.',
        linkSlug: 'word-counter',
        linkText: 'Open Word Counter',
      },
      {
        symptom: 'Counting sentences in a short essay?',
        solution: 'Track sentence count and avg sentence length in Sentence Counter.',
        linkSlug: 'sentence-counter',
        linkText: 'Open Sentence Counter',
      },
    ],
    faqs: [
      {
        question: 'How is average blog reading time calculated?',
        answer: 'Word count is divided by standard adult silent reading speed (around 225 words per minute) and formatted cleanly into minutes and seconds.',
      },
      {
        question: 'Why is speaking time noticeably longer than reading time?',
        answer: 'Clear spoken delivery averages roughly 130 words per minute due to breath pauses and emphasis—nearly half the pace of silent reading.',
      },
      {
        question: 'Are unpublished blog articles or scripts stored anywhere?',
        answer: 'No. Everything parses locally inside your browser tab.',
      },
      {
        question: 'What if I read faster or slower than average?',
        answer: 'Use the Slow, Average, and Fast speed breakdown to match your audience or personal reading speed.',
      },
    ],
  },
  'average-calculator': {
    heroTag: 'Descriptive Stats · Mean, Median, Mode & Range',
    heroBenefits: [
      { title: 'Complete Summary', subtitle: 'Mean, Median, Mode, Sum' },
      { title: 'Flexible Input', subtitle: 'Commas, spaces, newlines' },
      { title: 'Sorted View', subtitle: 'Min, Max & Spread Range' },
    ],
    preview: {
      title: 'Stats Output',
      controlLabel: 'Computed Set',
      controlValue: 'Mean · Median · Mode',
      secondaryLabel: 'Extras',
      secondaryValue: 'Sum · Count · Range',
      progressPercent: 90,
      ctaLabel: 'Calculate Averages',
    },
    tips: [
      {
        label: 'Paste Column Data Directly From Excel or CSV',
        detail: 'Separate numbers using commas, spaces, tabs, or new lines—the parser cleans empty whitespace automatically.',
      },
      {
        label: 'Compare Mean vs. Median for Outliers',
        detail: 'One extreme outlier pulls the Mean sharply upward or downward, while the Median reflects the true middle data point.',
      },
      {
        label: 'Inspect Multimodal Sets Clearly',
        detail: 'When two values tie for highest frequency, Mode highlights every tied peak value cleanly.',
      },
      {
        label: 'Check Range for Quick Spread',
        detail: 'Range (Max − Min) immediately reveals how wide your scores or prices span.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Lab Datasets' },
      { icon: 'calculator', label: 'Test Score Stats' },
      { icon: 'file', label: 'Expense Logs' },
      { icon: 'code', label: 'Quick QA Checks' },
    ],
    limitations: [
      'Computes unweighted arithmetic averages (each entry carries equal weight 1).',
      'Non-numeric text labels mixed into pasted lists are ignored cleanly.',
      'Does not calculate standard deviation or population variance here.',
      'Very large datasets (>100,000 numbers) depend on browser paste performance.',
    ],
    quickFixes: [
      {
        symptom: 'Grades have unequal percentages or credits?',
        solution: 'Use Grade Calculator or GPA Calculator for weighted averages.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
      {
        symptom: 'Evaluating raw exam marks out of totals?',
        solution: 'Calculate total score percentage in Marks Percentage Calculator.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    methodologyFallback: {
      heading: 'How Mean, Median, Mode & Range Differ',
      intro: 'One dataset can tell three distinct stories depending on skewness and extreme outliers.',
      cards: [
        {
          title: 'Arithmetic Mean & Median',
          body: 'Mean sums all values divided by count N. Median sorts values ascending and takes the exact middle item (or average of the middle pair if N is even).',
        },
        {
          title: 'Mode & Range',
          body: 'Mode identifies the most frequent value(s), while Range subtracts Minimum from Maximum.',
        },
      ],
      privacyNote: 'Datasets parse locally inside browser memory without logging.',
    },
    faqs: [
      {
        question: 'When should I trust Median over Mean?',
        answer: 'Use Median whenever a few huge outliers distort the average—such as home prices, salaries, or one missed zero score in a class.',
      },
      {
        question: 'What happens if every number appears only once?',
        answer: 'When no value repeats, the dataset has no unique Mode (reported cleanly instead of picking an arbitrary item).',
      },
      {
        question: 'Can I paste decimals and negative numbers?',
        answer: 'Yes. Negative values, decimals, comma-separated, and newline-separated columns all work smoothly.',
      },
      {
        question: 'Is there an unweighted vs weighted option?',
        answer: 'Average Calculator computes unweighted stats; use Grade Calculator or CGPA Calculator for weighted averages.',
      },
    ],
  },
  'random-number-generator': {
    heroTag: 'CSPRNG Picker · Integers, Dice & Unique Draws',
    heroBenefits: [
      { title: 'Crypto Entropy', subtitle: 'window.crypto randomness' },
      { title: 'No-Repeat Mode', subtitle: 'Unique raffle picks' },
      { title: 'Bulk Draw', subtitle: '1 to multiple picks' },
    ],
    preview: {
      title: 'Draw Settings',
      controlLabel: 'Range Bounds',
      controlValue: 'Min 1 to Max 100',
      secondaryLabel: 'Uniqueness',
      secondaryValue: 'Repeats / Unique Toggle',
      progressPercent: 85,
      ctaLabel: 'Generate Numbers',
    },
    tips: [
      {
        label: 'Enable Unique Mode for Raffles & Lotteries',
        detail: 'When picking prize winners or shuffling class seating, toggle Unique Only so no ticket number gets drawn twice.',
      },
      {
        label: 'Keep Quantity <= Range Size When Unique',
        detail: 'You cannot pick 10 unique numbers from 1–5; widen your max bound or allow repeats cleanly.',
      },
      {
        label: 'Use Negative Bounds for Simulations',
        detail: 'Supports negative lower limits (e.g., -50 to 50) for classroom math games and test mocking.',
      },
      {
        label: 'Copy Output Lists Easily',
        detail: 'Grab generated draws in one click for spreadsheets or classroom slides.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Class Cold Calls' },
      { icon: 'share', label: 'Giveaway Draws' },
      { icon: 'calculator', label: 'Stats Sampling' },
      { icon: 'code', label: 'Test Mock IDs' },
    ],
    limitations: [
      'Generates whole integers (use Random String Generator or UUID Generator for alphanumeric IDs).',
      'Rejects Unique requests where draw quantity exceeds (Max − Min + 1).',
      'Client-side draws are local and do not produce public auditable giveaway receipts.',
      'Large batches cap reasonably for responsive DOM rendering.',
    ],
    quickFixes: [
      {
        symptom: 'Need random alphanumeric tokens or hex keys?',
        solution: 'Generate custom-charset tokens in Random String & Token Generator.',
        linkSlug: 'random-string-generator',
        linkText: 'Open Token Generator',
      },
      {
        symptom: 'Need RFC 4122 UUIDs instead of integers?',
        solution: 'Generate standard v4 UUIDs cleanly in UUID Generator.',
        linkSlug: 'uuid-generator',
        linkText: 'Open UUID Generator',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser Crypto Random Number Sampling Works',
      intro: 'Uses unbiased rejection sampling over Web Crypto API integers rather than predictable Math.random() seeds.',
      cards: [
        {
          title: 'Web Crypto Unbiased Range',
          body: 'crypto.getRandomValues() draws uniform 32-bit entropy mapped cleanly onto [Min, Max] without modulo bias.',
        },
        {
          title: 'Fisher-Yates Unique Selection',
          body: 'Unique-number draws track or shuffle candidate pools so every valid number holds equal probability.',
        },
      ],
      privacyNote: 'Random entropy generates purely inside your browser hardware/OS CSPRNG.',
    },
    faqs: [
      {
        question: 'Are generated numbers truly unbiased across the entire range?',
        answer: 'Yes. Using Web Crypto values prevents modulo skew at upper boundaries and keeps Min and Max endpoints equally likely.',
      },
      {
        question: 'How do I prevent duplicate winning numbers in a raffle?',
        answer: 'Enable the Unique / No Repeats option before clicking Generate.',
      },
      {
        question: 'Can I generate negative random integers?',
        answer: 'Yes, simply set Min below zero (such as -100 to 100).',
      },
      {
        question: 'Does it log drawn numbers anywhere?',
        answer: 'No, results exist strictly in your local browser session.',
      },
    ],
  },
  'pomodoro-timer': {
    heroTag: 'Structured Focus · 25/5/15 Cycle Method',
    heroBenefits: [
      { title: '4-Cycle Loop', subtitle: 'Tracks Pomodoro rounds' },
      { title: 'Long Break Auto', subtitle: '15 min rest after 4' },
      { title: 'Web Audio Chime', subtitle: 'Soft local alert' },
    ],
    preview: {
      title: 'Cycle Progress',
      controlLabel: 'Classic Ratio',
      controlValue: '25m Focus · 5m Break',
      secondaryLabel: 'Round 4 Bonus',
      secondaryValue: '15m Long Recovery',
      progressPercent: 65,
      ctaLabel: 'Start Pomodoro Cycle',
    },
    tips: [
      {
        label: 'Commit to One Single Task Per 25-Min Block',
        detail: 'Close unrelated chats during the active sprint and jot distracting ideas down to handle during your 5-minute break.',
      },
      {
        label: 'Honor the 15-Minute Long Break After 4 Rounds',
        detail: 'Stepping away every two hours restores sustained focus far better than grinding straight through.',
      },
      {
        label: 'Keep Audio Enabled After Clicking Start',
        detail: 'Interacting with Start unlocks browser Web Audio so transition bells ring cleanly without staring at the clock.',
      },
      {
        label: 'Switch Modes Manually Anytime',
        detail: 'Jump directly between Focus, Short Break, and Long Break tabs if your schedule shifts.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Thesis Writing' },
      { icon: 'code', label: 'Bug Triage' },
      { icon: 'clock', label: 'Daily Deep Work' },
      { icon: 'file', label: 'Exam Prep' },
    ],
    limitations: [
      'Tab must stay open in the browser; putting your computer to sleep pauses JavaScript timing.',
      'Browser battery savers can throttle background timers when minimized on some mobile phones.',
      'Session round counts reset if you refresh or close the tab.',
      'Audio bells depend on device volume and unlocked tab audio.',
    ],
    quickFixes: [
      {
        symptom: 'Want custom 45/60 minute blocks instead of strict Pomodoro rounds?',
        solution: 'Switch to the flexible Study Timer with custom block presets.',
        linkSlug: 'study-timer',
        linkText: 'Open Study Timer',
      },
      {
        symptom: 'Planning study reading time per chapter?',
        solution: 'Check exact reading duration in Reading Time Calculator.',
        linkSlug: 'reading-time-calculator',
        linkText: 'Open Reading Time',
      },
    ],
    methodologyFallback: {
      heading: 'How the 25 / 5 / 15 Pomodoro Cycle Works',
      intro: 'Structured alternating sprints balance intense single-task focus with intentional cognitive recovery.',
      cards: [
        {
          title: 'Active 25-Minute Sprint',
          body: 'Fixed time-boxing lowers procrastination resistance on daunting projects.',
        },
        {
          title: '5-Min Micro & 15-Min Macro Rest',
          body: 'Automatic cycle counting triggers a 15-minute long recovery after every fourth completed focus block.',
        },
      ],
      privacyNote: 'Session cycles stay completely local without logins or cloud tracking.',
    },
    faqs: [
      {
        question: 'When does the 15-minute Long Break activate?',
        answer: 'After completing four 25-minute Focus rounds, Pomodoro Timer transitions to the extended recovery interval.',
      },
      {
        question: 'Can I pause or skip straight to a break?',
        answer: 'Yes. Pause, reset, or click Short Break / Long Break tabs manually anytime.',
      },
      {
        question: 'Does Pomodoro Timer need notification permissions?',
        answer: 'No. It uses a clean Web Audio chime synthesized directly inside the page once started.',
      },
      {
        question: 'Is Study Timer different from Pomodoro Timer?',
        answer: 'Yes—Study Timer targets open-ended single countdowns, while Pomodoro Timer guides structured multi-round focus cycles.',
      },
    ],
  },
  'cgpa-calculator': {
    heroTag: 'Multi-Term GPA · 4.0, 5.0 & 10.0 Scales',
    heroBenefits: [
      { title: '3 Global Scales', subtitle: '4.0 US, 5.0, 10.0 India' },
      { title: 'Credit Weighted', subtitle: 'True cumulative GPA' },
      { title: 'Estimate % Output', subtitle: 'Scale conversion hint' },
    ],
    preview: {
      title: 'Cumulative Tally',
      controlLabel: 'Active Scale',
      controlValue: '4.0 · 5.0 · 10.0',
      secondaryLabel: 'Formula',
      secondaryValue: 'Σ(Sem GPA × Sem Credits) / ΣCr',
      progressPercent: 90,
      ctaLabel: 'Calculate CGPA',
    },
    tips: [
      {
        label: 'Never Average Semesters Unweighted Unless Credits Match',
        detail: 'An 18-credit semester shifts your CGPA 50% more than a 12-credit summer term—always include real semester credit hours.',
      },
      {
        label: 'Pick Your University’s Exact Scale',
        detail: 'Switch between 4.0 (US/Canada), 5.0, or 10.0 (CBSE/Indian engineering universities) before entering semester results.',
      },
      {
        label: 'Plan Future Target Semesters',
        detail: 'Add upcoming semesters with projected GPAs and credit loads to see how high your final graduation CGPA can climb.',
      },
      {
        label: 'Remember Percentage Formulas Differ by Board',
        detail: 'On 10-point CBSE/engineering scales, CGPA × 9.5 is a common estimate, though some universities mandate CGPA × 10 or (CGPA − 0.75) × 10.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Grad Applications' },
      { icon: 'file', label: 'Scholarship Tiers' },
      { icon: 'calculator', label: 'Dean’s List Prep' },
      { icon: 'sliders', label: 'Target Planning' },
    ],
    limitations: [
      'Estimated percentage conversions are approximations—always follow your university registrar’s official conversion certificate.',
      'Individual repeated/retaken course forgiveness policies vary by institution.',
      'Calculates across browser state without saving transcripts to external accounts.',
      'Validate credit-hour inputs cleanly > 0 for every active term.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating one single semester from letter grades A–F?',
        solution: 'Start inside GPA Calculator first to get each term’s SGPA.',
        linkSlug: 'gpa-calculator',
        linkText: 'Open Term GPA Calculator',
      },
      {
        symptom: 'Tracking individual assignment weights inside one course?',
        solution: 'Use Grade Calculator for weighted course breakdown.',
        linkSlug: 'grade-calculator',
        linkText: 'Open Grade Calculator',
      },
    ],
    faqs: [
      {
        question: 'How is CGPA different from SGPA / Term GPA?',
        answer: 'SGPA (or Term GPA) measures one single semester, whereas CGPA aggregates every completed semester weighted by its credit load.',
      },
      {
        question: 'Can I simply average my semester GPAs directly?',
        answer: 'Only if every semester carried identical credit hours. Otherwise, heavier credit semesters must carry proportionally greater weight.',
      },
      {
        question: 'How does the 10.0 scale estimate percentage?',
        answer: 'It displays the widely used × 9.5 academic conversion rule as a clear reference estimate.',
      },
      {
        question: 'Do semester transcripts stay private?',
        answer: 'Yes—everything runs locally in your browser without cloud storage.',
      },
    ],
  },
  'grade-calculator': {
    heroTag: 'Syllabus Planner · Weighted Avg & Final Needed',
    heroBenefits: [
      { title: 'Course Weights', subtitle: 'Homework, Labs, Midterm' },
      { title: 'Final Exam Target', subtitle: 'Score needed for A / B / C' },
      { title: 'Honest Caps', subtitle: 'Flags >100% impossible goals' },
    ],
    preview: {
      title: 'Final Exam Target',
      controlLabel: 'Sample Scenario',
      controlValue: 'Current 83% · Final 25%',
      secondaryLabel: 'Target 90% Need',
      secondaryValue: '111.0% (>100% Alert)',
      progressPercent: 83,
      ctaLabel: 'Calculate Needed Final',
    },
    tips: [
      {
        label: 'Copy Category Weights Straight From Your Syllabus',
        detail: 'Enter each completed category’s grade and weight % (e.g., Assignments 30%, Midterm 35%) to calculate your standing before finals.',
      },
      {
        label: 'Check Required Final Exam Score Before Studying',
        detail: 'Enter your target overall grade (say 80% or 90%) and final exam weight % to see the exact exam score needed.',
      },
      {
        label: 'Heed >100% Impossible Goal Flags',
        detail: 'If attaining an A requires 111% on a 100-point final, you can plan realistically around achievable B/B+ targets or extra credit.',
      },
      {
        label: 'Confirm Total Weights Sum to 100%',
        detail: 'Watch the total weight indicator so no forgotten quiz category skews your projection.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Finals Week Prep' },
      { icon: 'calculator', label: 'Syllabus Tracking' },
      { icon: 'sliders', label: 'Target Setting' },
      { icon: 'file', label: 'Extra Credit Test' },
    ],
    limitations: [
      'Assumes weighted linear averaging; does not automatically drop lowest quizzes unless you omit them from inputs.',
      'Passing grade letter thresholds (A/B/C) reflect common collegiate defaults and may vary slightly per professor.',
      'Does not aggregate across multiple distinct classes—use GPA Calculator for full term GPAs.',
      'Runs purely inside browser memory.',
    ],
    quickFixes: [
      {
        symptom: 'Computing multi-course semester GPA?',
        solution: 'Enter final course letter grades inside GPA Calculator.',
        linkSlug: 'gpa-calculator',
        linkText: 'Open GPA Calculator',
      },
      {
        symptom: 'Simply dividing raw test marks out of total?',
        solution: 'Use Marks Percentage Calculator for unweighted raw marks.',
        linkSlug: 'marks-percentage-calculator',
        linkText: 'Open Marks %',
      },
    ],
    faqs: [
      {
        question: 'How does the Final Exam Target formula work?',
        answer: 'Required Final = (Target Grade − Current Weighted Avg × (1 − Final Weight)) / Final Weight.',
      },
      {
        question: 'What if my completed weights don’t add up to 100% yet?',
        answer: 'Completed categories normalize against total completed weight so your current standing stays accurate before the final exam.',
      },
      {
        question: 'Why does it warn me when the needed score is over 100%?',
        answer: 'When math shows >100% needed (like 111%), that target cannot be reached through standard exam scoring alone without extra credit.',
      },
      {
        question: 'Can I test different syllabus weights safely?',
        answer: 'Yes, add or remove rows freely in your browser.',
      },
    ],
  },
  'fraction-calculator': {
    heroTag: 'Exact Rational Math · Step-by-Step GCD',
    heroBenefits: [
      { title: 'Add / Sub / Mul / Div', subtitle: 'Plus Simplify & Compare' },
      { title: 'Full Step Solution', subtitle: 'LCD & cross-multiply steps' },
      { title: 'Mixed & Decimal', subtitle: 'Shows 1 3/20 & 1.15' },
    ],
    preview: {
      title: 'Step-by-Step Math',
      controlLabel: 'Sample Problem',
      controlValue: '3/4 + 2/5',
      secondaryLabel: 'Exact Result',
      secondaryValue: '23/20 = 1 3/20 (1.15)',
      progressPercent: 95,
      ctaLabel: 'Solve Fractions',
    },
    tips: [
      {
        label: 'Inspect Step-by-Step GCD & LCD Proofs',
        detail: 'Follow exact common-denominator scaling and greatest-common-divisor simplification steps to verify homework cleanly.',
      },
      {
        label: 'Use Simplify & Compare Tabs Too',
        detail: 'Reduce big ratios like 24/36 to 2/3 or prove whether 3/4 is greater than 2/5 via cross-multiplication.',
      },
      {
        label: 'Check Both Improper and Mixed Forms',
        detail: 'Improper outputs like 23/20 display alongside simplified mixed numbers (1 3/20) and exact decimal equivalents (1.15).',
      },
      {
        label: 'Avoid Zero Denominators',
        detail: 'Denominator values of 0 are blocked clearly so division by zero never crashes formulas.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Math Homework' },
      { icon: 'printer', label: 'Woodworking Cuts' },
      { icon: 'calculator', label: 'Recipe Scaling' },
      { icon: 'sliders', label: 'Ratio Proofs' },
    ],
    limitations: [
      'Works with integer numerators and denominators (convert decimals cleanly beforehand if needed).',
      'Denominator zero is mathematically undefined and rejected with helpful feedback.',
      'Displays exact rational fractions alongside rounded floating decimals when decimals repeat.',
      'Pure browser calculation.',
    ],
    quickFixes: [
      {
        symptom: 'Solving proportional A : B = C : D scaling instead?',
        solution: 'Switch to Ratio Calculator for proportional missing-term solving.',
        linkSlug: 'ratio-calculator',
        linkText: 'Open Ratio Calculator',
      },
      {
        symptom: 'Need trigonometric, log, or exponent operations?',
        solution: 'Open the full Scientific Calculator.',
        linkSlug: 'scientific-calculator',
        linkText: 'Open Scientific Calculator',
      },
    ],
    faqs: [
      {
        question: 'Does Fraction Calculator show how common denominators are found?',
        answer: 'Yes. Every addition and subtraction problem displays intermediate LCD/cross-multiplication steps plus final GCD reduction.',
      },
      {
        question: 'How does it compare two fractions like 3/4 and 2/5?',
        answer: 'It cross-multiplies (3×5 = 15 vs. 2×4 = 8) to prove clearly why 3/4 > 2/5.',
      },
      {
        question: 'Can I enter mixed numbers directly?',
        answer: 'Convert mixed numbers like 1 1/2 to improper form (3/2) or use integer numerators/denominators cleanly.',
      },
      {
        question: 'Are repeating decimals rounded cleanly?',
        answer: 'Yes—exact fraction forms like 1/3 remain completely exact while decimal previews show readable precision.',
      },
    ],
  },
  'ratio-calculator': {
    heroTag: 'Proportional Solver · Simplify & Solve A:B = C:D',
    heroBenefits: [
      { title: 'Solve Missing Term', subtitle: 'Find C or D proportionally' },
      { title: 'Simplify via GCD', subtitle: 'Reduces 1920:1080 -> 16:9' },
      { title: 'Scale Factor', subtitle: 'Multiply or divide evenly' },
    ],
    preview: {
      title: 'Proportion Solver',
      controlLabel: 'Equation',
      controlValue: '3 : 4 = 12 : X',
      secondaryLabel: 'Solved Value',
      secondaryValue: 'X = 16 (×4 Scale)',
      progressPercent: 85,
      ctaLabel: 'Solve Ratios',
    },
    tips: [
      {
        label: 'Leave Exactly One Target Box Blank to Solve',
        detail: 'Enter A, B, and C (leaving D blank—or vice versa) to solve proportional recipes, maps, or layout scales instantly.',
      },
      {
        label: 'Use Simplify Mode for Large Quantities',
        detail: 'Reduce raw pairs like 240:180 straight down to lowest whole-number ratio 4:3 via Euclidean GCD.',
      },
      {
        label: 'Double-Check Units Match Before Solving',
        detail: 'Keep A & B in matching or consistent unit pairs (e.g., grams to ml) so cross-multiplication stays accurate.',
      },
      {
        label: 'For Screen/Image Dimensions, Try Aspect Ratio Tool',
        detail: 'Working specifically with 16:9 or 4:5 image pixels? Use Aspect Ratio Calculator with screen presets.',
      },
    ],
    useCases: [
      { icon: 'calculator', label: 'Recipe Scaling' },
      { icon: 'sliders', label: 'Map & Model Scales' },
      { icon: 'graduation', label: 'Algebra Proportions' },
      { icon: 'palette', label: 'Mix Ratios' },
    ],
    limitations: [
      'Cross-multiplication cannot divide by zero if a known denominator side equals 0.',
      'Integer GCD simplification works cleanly on whole numbers.',
      'Solves direct linear ratios (A:B = C:D), not inverse proportions.',
      'Local browser computation only.',
    ],
    quickFixes: [
      {
        symptom: 'Calculating video/image resolutions?',
        solution: 'Use Aspect Ratio Calculator with built-in 16:9, 4:3, and 9:16 screen presets.',
        linkSlug: 'aspect-ratio-calculator',
        linkText: 'Open Aspect Ratio Tool',
      },
      {
        symptom: 'Adding or multiplying fractions with steps?',
        solution: 'Solve exact rational math in Fraction Calculator.',
        linkSlug: 'fraction-calculator',
        linkText: 'Open Fraction Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Cross-Multiplication & GCD Reduction Work',
      intro: 'Proportional equivalence A / B = C / D always satisfies A × D = B × C.',
      cards: [
        {
          title: 'Proportional Missing Term',
          body: 'Solving for D gives D = (B × C) / A; solving for C gives C = (A × D) / B.',
        },
        {
          title: 'Lowest Integer Simplification',
          body: 'Dividing both terms by gcd(A, B) strips shared common factors immediately.',
        },
      ],
      privacyNote: 'Pure browser arithmetic with zero server transmission.',
    },
    faqs: [
      {
        question: 'How do I solve for an unknown in a ratio like 4:5 = 20:X?',
        answer: 'Multiply the diagonal pair (5 × 20 = 100) and divide by the remaining known number (100 ÷ 4 = 25).',
      },
      {
        question: 'Can Ratio Calculator simplify large pairs like 1500:1000?',
        answer: 'Yes—dividing both by GCD 500 simplifies directly to 3:2.',
      },
      {
        question: 'What if I enter decimal values?',
        answer: 'Proportion solving handles decimals cleanly, though lowest-integer GCD simplification applies to whole numbers.',
      },
      {
        question: 'Are inputs logged anywhere?',
        answer: 'No, everything runs locally in your browser.',
      },
    ],
  },
  'scientific-calculator': {
    heroTag: 'Engineering Math · Trig, Logs, Roots & History',
    heroBenefits: [
      { title: 'DEG / RAD Mode', subtitle: 'Switch trig angle units' },
      { title: 'Safe Expression', subtitle: 'No unsafe eval parsing' },
      { title: 'Recent Tape', subtitle: 'Tracks last 10 formulas' },
    ],
    preview: {
      title: 'Math Engine',
      controlLabel: 'Angle Mode',
      controlValue: 'Degrees (DEG) / Radians',
      secondaryLabel: 'Supported Ops',
      secondaryValue: 'sin · cos · tan · ln · log · √ · ^',
      progressPercent: 95,
      ctaLabel: 'Open Calculator',
    },
    tips: [
      {
        label: 'Verify DEG vs. RAD Before Trig Functions',
        detail: 'Check the top angle toggle before computing sin(30) or cos(π)—30° gives 0.5 in DEG mode while π/6 gives 0.5 in RAD mode.',
      },
      {
        label: 'Use Parentheses Around Compound Powers',
        detail: 'Group fractions or exponents clearly with ( and ) so order of operations matches textbook intent.',
      },
      {
        label: 'Click History Tape Entries to Recall',
        detail: 'Review up to your last 10 evaluated equations directly below the keypad.',
      },
      {
        label: 'Use Keyboard Entry for Rapid Expressions',
        detail: 'Type digits and operators cleanly on desktop keyboards alongside mouse taps.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Physics & Calculus' },
      { icon: 'calculator', label: 'Trig & Logarithms' },
      { icon: 'code', label: 'Powers & Roots' },
      { icon: 'file', label: 'Engineering Checks' },
    ],
    limitations: [
      'Real-number arithmetic only (does not evaluate imaginary/complex numbers such as √-1).',
      'Standard IEEE-754 double precision may round extreme transcendental tails around 8–15 digits.',
      'History tape resets on page refresh (stored purely in tab state).',
      'Does not graph 2D functions.',
    ],
    quickFixes: [
      {
        symptom: 'Got unexpected negative sine/cosine numbers?',
        solution: 'Check whether your angle mode is set to DEG vs. RAD above the display.',
      },
      {
        symptom: 'Need exact rational fractions instead of decimals?',
        solution: 'Keep exact numerators and denominators inside Fraction Calculator.',
        linkSlug: 'fraction-calculator',
        linkText: 'Open Fraction Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'How Safe Expression Parsing & Precision Rounding Work',
      intro: 'Expressions evaluate through a dedicated mathematical parser with explicit DEG/RAD angle conversion and clean floating-point normalization.',
      cards: [
        {
          title: 'Dedicated Math Parser',
          body: 'Respects PEMDAS/BODMAS precedence cleanly across nested parentheses, exponents (^), roots, and scientific constants (π, e).',
        },
        {
          title: 'Floating-Point Clean-Up',
          body: 'Rounds classic IEEE-754 noise (like sin(30°) = 0.49999999999999994) cleanly to 0.5.',
        },
      ],
      privacyNote: 'Evaluates locally inside your browser tab.',
    },
    faqs: [
      {
        question: 'Why does sin(30) give 0.5 in DEG mode vs. -0.988 in RAD mode?',
        answer: 'DEG interprets 30 as 30 degrees (1/12 circle = 0.5), whereas RAD interprets 30 as 30 radians. Always match your toggle to your textbook units.',
      },
      {
        question: 'What is the difference between log and ln?',
        answer: 'log computes base-10 logarithms (log10), while ln computes natural base-e logarithms (loge).',
      },
      {
        question: 'Does the calculator store my equation history?',
        answer: 'Only temporarily inside the visible session tape (last 10 formulas) until you clear or reload.',
      },
      {
        question: 'Is complex number math supported?',
        answer: 'No, square roots or logarithms of negative numbers display a domain error cleanly.',
      },
    ],
  },
  'sentence-counter': {
    heroTag: 'Readability Check · Sentence & Length Split',
    heroBenefits: [
      { title: 'Exact Sentence Count', subtitle: 'Handles Mr., Dr., U.S.' },
      { title: 'Length Histogram', subtitle: 'Spots run-on sentences' },
      { title: 'Instant Averages', subtitle: 'Words per sentence' },
    ],
    preview: {
      title: 'Sentence Stats',
      controlLabel: 'Parsed Metrics',
      controlValue: 'Sentences · Avg Words',
      secondaryLabel: 'Draft Privacy',
      secondaryValue: 'Local Memory Only',
      progressPercent: 85,
      ctaLabel: 'Count Sentences',
    },
    tips: [
      {
        label: 'Target 15–20 Words Per Sentence for Web Readability',
        detail: 'Check average sentence length immediately to break up dense 40-word blocks into crisp, scannable prose.',
      },
      {
        label: 'Check Longest vs. Shortest Sentences',
        detail: 'Mixing short punchy 6-word sentences with medium 16-word sentences creates natural rhythm.',
      },
      {
        label: 'Common Abbreviations Stay Safe',
        detail: 'Punctuation inside common abbreviations and decimals (like 3.14 or Dr. Smith) is handled cleanly so totals stay accurate.',
      },
      {
        label: 'Need Full Word & Character Limits Too?',
        detail: 'Pair with Word Counter when tracking essay length caps alongside sentence flow.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Essay Editing' },
      { icon: 'file', label: 'Blog Readability' },
      { icon: 'globe', label: 'UX Microcopy' },
      { icon: 'mail', label: 'Clear Reports' },
    ],
    limitations: [
      'Sentence boundary heuristics handle standard English punctuation (. ! ?) and common abbreviations; rare custom acronyms ending in periods may split.',
      'Does not check grammar or rewrite phrasing automatically.',
      'Drafts clear on refresh without remote backups.',
      'Unpunctuated bullet lists without periods count based on line breaks or terminators.',
    ],
    quickFixes: [
      {
        symptom: 'Tracking exact word and paragraph counts?',
        solution: 'Inspect complete document density in Word Counter.',
        linkSlug: 'word-counter',
        linkText: 'Open Word Counter',
      },
      {
        symptom: 'Removing messy double spaces and line breaks first?',
        solution: 'Sanitize copied PDF text in Text Cleaner.',
        linkSlug: 'text-cleaner',
        linkText: 'Open Text Cleaner',
      },
    ],
    methodologyFallback: {
      heading: 'How Sentence Boundary Detection Works',
      intro: 'JavaScript scans terminal punctuation (. ! ?), ignores decimal dots inside numbers, and skips standard title abbreviations.',
      cards: [
        {
          title: 'Abbreviation & Decimal Protection',
          body: 'Prevents periods inside values like 3.5 or Mr. from inflating sentence totals artificially.',
        },
        {
          title: 'Average Words-Per-Sentence',
          body: 'Divides total tokens by verified sentence count so overly dense paragraphs stand out immediately.',
        },
      ],
      privacyNote: 'Unpublished essays and scripts never leave your browser tab.',
    },
    faqs: [
      {
        question: 'Will decimal numbers like 99.5% count as extra sentences?',
        answer: 'No. Periods surrounded by digits are preserved as numeric decimals rather than sentence terminators.',
      },
      {
        question: 'What is a healthy average sentence length?',
        answer: 'Most web articles and clear academic writing aim for 14 to 20 words per sentence on average.',
      },
      {
        question: 'How is Sentence Counter different from Word Counter?',
        answer: 'Sentence Counter isolates sentence rhythm, longest/shortest breakdown, and words-per-sentence metrics cleanly.',
      },
      {
        question: 'Are essays saved or uploaded?',
        answer: 'No, parsing happens instantaneously in browser RAM.',
      },
    ],
  },
  'number-to-words': {
    heroTag: 'Check & Invoice Helper · Western & Indian Scales',
    heroBenefits: [
      { title: 'Dual Numbering', subtitle: 'Million vs. Lakh / Crore' },
      { title: 'Case Toggle', subtitle: 'Title, UPPER, lower' },
      { title: 'Currency & Decimals', subtitle: 'Handles cents cleanly' },
    ],
    preview: {
      title: 'Word Output',
      controlLabel: 'Scale Modes',
      controlValue: 'Western · Indian (Lakh/Cr)',
      secondaryLabel: 'Formatting',
      secondaryValue: 'Title / Upper / Lower',
      progressPercent: 95,
      ctaLabel: 'Spell Out Numbers',
    },
    tips: [
      {
        label: 'Switch Between Western & Indian Numbering',
        detail: 'Pick Western for Thousand / Million / Billion or Indian mode for exact Lakh and Crore cheque spelling.',
      },
      {
        label: 'Choose Title Case for Formal Checks & Deeds',
        detail: 'Toggle Title Case or UPPERCASE to prevent unauthorized tampering on legal drafts and invoices.',
      },
      {
        label: 'Verify Large Multi-Digit Commas Visually',
        detail: 'Even if you paste numbers with commas (1,250,000), the parser strips commas and groups triplets/pairs cleanly.',
      },
      {
        label: 'Double-Check Decimal Tenths vs Cents',
        detail: 'Review spelled decimals carefully before writing out financial check amounts.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Bank Cheques' },
      { icon: 'printer', label: 'Legal Contracts' },
      { icon: 'graduation', label: 'ESL & Math Study' },
      { icon: 'calculator', label: 'Tax Invoices' },
    ],
    limitations: [
      'Supports large numbers up to standard quadrillions safely; extreme scientific notation exceeding 15 significant JS digits can lose tail precision.',
      'Outputs English words (Western & Indian English conventions).',
      'Does not append currency words ("Dollars" / "Rupees") automatically unless you add them after copying.',
      'Local browser formatting only.',
    ],
    quickFixes: [
      {
        symptom: 'Changing casing of surrounding legal text too?',
        solution: 'Convert headings or paragraphs in Text Case Converter.',
        linkSlug: 'text-case-converter',
        linkText: 'Open Case Converter',
      },
      {
        symptom: 'Evaluating complex arithmetic before spelling?',
        solution: 'Solve equations first inside Scientific Calculator.',
        linkSlug: 'scientific-calculator',
        linkText: 'Open Scientific Calculator',
      },
    ],
    methodologyFallback: {
      heading: 'Western Triplet vs. Indian 3-2-2 Number Grouping',
      intro: 'Grouping rules determine whether 100,000 reads as "One Hundred Thousand" or "One Lakh".',
      cards: [
        {
          title: 'Western Scale (10^3 Steps)',
          body: 'Groups digits in consistent 3-digit blocks: Thousand, Million, Billion, Trillion, Quadrillion.',
        },
        {
          title: 'Indian Scale (3, then 2 Digits)',
          body: 'Reads the trailing 3 digits (Hundred), then groups pairs for Thousand, Lakh (10^5), Crore (10^7), and Arab.',
        },
      ],
      privacyNote: 'Invoice amounts convert locally inside browser memory.',
    },
    faqs: [
      {
        question: 'What is the difference between Western and Indian numbering modes?',
        answer: 'Western mode outputs Hundred Thousand and Million (1,000,000), while Indian mode groups 1,00,000 as One Lakh and 1,00,00,000 as One Crore.',
      },
      {
        question: 'Can I paste formatted numbers with commas?',
        answer: 'Yes. Commas and spaces are cleaned automatically before spelling out words.',
      },
      {
        question: 'How are decimals handled?',
        answer: 'Decimal portions spell cleanly so you can verify fractional amounts or cents without mistakes.',
      },
      {
        question: 'Are financial figures stored anywhere?',
        answer: 'No, conversion runs locally inside your browser.',
      },
    ],
  },
};
