/* =====================================================================
   CONTENT: everything the learner reads lives here.
   Sources: TMMi Framework v2.0 (TMMi Foundation, June 2026) and
   TAMAR Release 1.3. Page numbers refer to those documents.
   "[TEAM: ...]" marks what can only be filled in later (pilot data, link).
   ===================================================================== */
const CONTENT = {
  meta: {
    title: "Assessor's Desk",
    subtitle: "A TMMi Level 3 evidence-sorting game",
    team: "SENG 440 · CO5 · G13",
    minutes: "30–45",
    link: "[TEAM: material link, added after publishing]"
  },

  /* Target learner and context. */
  learner: {
    who: "Third-year software engineering students in a test process improvement course (such as SENG 440), and junior testers or QA engineers who will take part in TMMi improvement work.",
    knows: "Basic testing terms (ISTQB Foundation level), the five TMMi maturity levels and the Level 2 process areas. They have not yet rated evidence in an assessment.",
    context: "Self-study on a laptop or tablet, after the lessons on TMMi Level 3 and TAMAR or as a warm-up before working on the course case."
  },

  case: {
    company: "Kestrel Pay",
    tagline: "Fintech · mobile wallet and payments app with AI fraud detection · about 220 staff",
    profile: "Kestrel Pay is a fictional fintech company in İzmir. Its mobile wallet lets 1.8 million users pay in shops, split bills and send money to friends. Since 2025 an AI model scores every payment for fraud risk in real time.\n\nDevelopment is organized in nine Scrum squads that release through a CI/CD pipeline every two weeks. Each squad has one to four embedded testers (26 in total). In March 2025 the company set up a four-person Test Competence Center (TCC). The TCC owns the test strategy, the standard test process and the test automation framework, and it runs a guild for all testers.",
    facts: [
      ["Sector", "Fintech: mobile payments and wallet"],
      ["Size / test staff", "About 220 staff · 26 testers in squads · 4 in the Test Competence Center"],
      ["Way of working", "9 Scrum squads, DevOps CI/CD pipeline, AI fraud-scoring model"],
      ["Previous assessment", "Formal TMMi Level 2 certificate, May 2024 (valid for three years)"]
    ],
    request: "In November 2026 two things happened. During the Black Friday campaign the wallet slowed down for 40 minutes and many payments timed out. A week later, Kestrel Pay's largest partner bank announced that from July 2027 it will only work with payment providers that hold a TMMi Level 3 certificate.\n\nThe CTO has therefore asked for a formal TMMi Level 3 assessment now, so that any gaps can be closed before the bank's deadline.",
    role: "You have joined an external assessment team as an assessor. The company wants to know whether it has reached TMMi Level 3. Your job is to plan the assessment, judge the evidence, rate the goals and reach a decision you can justify."
  },

  /* People of the case (shown as characters). id is used by task "speaker". */
  cast: [
    { id: "sponsor", role: "CTO · assessment sponsor", name: "Selin Arslan", look: { skin: "#e8b48a", hair: "#2b1d14", style: "long", shirt: "#2c3e50", top: "blazer", earrings: true, bg: "#f6e3c4" } },
    { id: "tm",      role: "Test Competence Center lead · assessment organizer", name: "Deniz Kaya", look: { skin: "#c68e65", hair: "#3a2418", style: "side", shirt: "#8e44ad", badge: true, bg: "#efe2f3" } },
    { id: "dev",     role: "Developer, Squad Wallet", name: "Mert Öztürk", look: { skin: "#f1c9a5", hair: "#6b3e1f", style: "curly", shirt: "#2367a6", top: "hoodie", bg: "#dfeaf5" } },
    { id: "qa",      role: "Tester, Squad Fraud", name: "Ceren Yıldız", look: { skin: "#f6d5bd", hair: "#1b1410", style: "bun", shirt: "#1d8048", glasses: true, bg: "#e0f0e5" } }
  ],

  outcomes: [
    { id: "LO1", text: "Plan a formal TAMAR assessment by choosing the assessment type, scope and evidence sources that fit the sponsor's purpose (apply)." },
    { id: "LO2", text: "Classify organizational evidence under the correct Test Organization, Test Training Program and Test Process and Integration goals, and reject items that are not objective evidence (analyze)." },
    { id: "LO3", text: "Classify review and non-functional testing evidence under the Peer Reviews and Non-Functional Testing goals and judge how far a goal is achieved (analyze)." },
    { id: "LO4", text: "Derive process-area and maturity-level ratings from goal ratings with the TAMAR rules, and justify the decision and the improvement priorities (evaluate)." }
  ],

  /* Level 3 process areas in scope (K4, K5). Purposes and goals from TMMi v2.0. */
  model: {
    processAreas: [
      { id: "TO", name: "Test Organization", unit: "K4", page: "pp. 73–81",
        purpose: "To identify and organize a group of skilled professionals responsible for building and maintaining a test competence across the organization. The test organization manages improvements to the organization's test process and test process assets based on a thorough understanding of their current strengths and weaknesses. (p. 73)",
        goals: [
          { id: "TO-G1", name: "G1 Establish a Test Organization (p. 74)" },
          { id: "TO-G2", name: "G2 Establish Test Functions for Test Specialists (p. 75)" },
          { id: "TO-G3", name: "G3 Establish Test Career Paths (p. 77)" },
          { id: "TO-G4", name: "G4 Determine, Plan and Implement Test Process Improvements (p. 78)" }
        ] },
      { id: "TTP", name: "Test Training Program", unit: "K4", page: "pp. 82–86",
        purpose: "To develop a training program which facilitates the development of knowledge and skills of people so that test tasks and roles can be performed effectively and efficiently. (p. 82)",
        goals: [
          { id: "TTP-G1", name: "G1 Establish Test Training Capability and Organizational Test Training Plan (p. 83)" },
          { id: "TTP-G2", name: "G2 Provide Test Training (p. 85)" }
        ] },
      { id: "TPI", name: "Test Process and Integration", unit: "K4", page: "pp. 87–94",
        purpose: "To establish, maintain and deploy a set of organizational test processes and test process assets, and to integrate and synchronize the test processes with the development lifecycle, so that testing is involved early and gives early feedback. (p. 87) The course list calls this process area 'Test Lifecycle and Integration'.",
        goals: [
          { id: "TPI-G1", name: "G1 Develop the Organizational Test Process and Test Process Assets (p. 88)" },
          { id: "TPI-G2", name: "G2 Integrate the Organizational Test Process with the Development Lifecycle Model (p. 91)" },
          { id: "TPI-G3", name: "G3 Deploy the Organizational Test Process and Test Process Assets (p. 91)" }
        ] },
      { id: "NFT", name: "Non-Functional Testing", unit: "K5", page: "pp. 95–102",
        purpose: "To improve test process capability by including non-functional testing in test planning, test design and test execution: a test approach is defined to mitigate the identified non-functional product risks, and non-functional tests are developed and executed. (p. 95)",
        goals: [
          { id: "NFT-G1", name: "G1 Perform a Non-functional Product Risk Assessment (p. 96)" },
          { id: "NFT-G2", name: "G2 Establish a Non-functional Test Approach (p. 97)" },
          { id: "NFT-G3", name: "G3 Perform Non-functional Test Analysis and Design (p. 99)" },
          { id: "NFT-G4", name: "G4 Perform Non-functional Test Implementation (p. 100)" },
          { id: "NFT-G5", name: "G5 Perform Non-functional Test Execution (p. 101)" }
        ] },
      { id: "PR", name: "Peer Reviews", unit: "K5", page: "pp. 103–106",
        purpose: "To identify and resolve defects from selected work products early and efficiently. (p. 103)",
        goals: [
          { id: "PR-G1", name: "G1 Establish a Peer Review Approach (p. 104)" },
          { id: "PR-G2", name: "G2 Perform Peer Reviews (p. 105)" }
        ] }
    ]
  },

  /* From TAMAR Release 1.3 and TMMi v2.0. */
  reference: {
    source: "TAMAR Release 1.3 (§2.2, p. 8; §3.4, pp. 13–15) and TMMi v2.0 (§1.6.2, p. 15; §3.1, p. 21)",
    scale: [
      ["N", "Not Achieved", "0% to 15%", "Little or no evidence of compliance with TMMi."],
      ["P", "Partially Achieved", ">15% to 50%", "Some evidence; practices are incomplete, not widespread, or inconsistent."],
      ["L", "Largely Achieved", ">50% to 85%", "Significant evidence; systematic and widespread, minor weaknesses may remain."],
      ["F", "Fully Achieved", ">85% to 100%", "Consistent, convincing evidence; no obvious weaknesses."]
    ],
    nominal: [
      ["NA", "Not Applicable", "The process area is not applicable in the organizational unit (Annex 1 rules)."],
      ["NR", "Not Rated", "Insufficient or inconsistent evidence, or outside the assessment scope. A weak result is not a reason for NR."]
    ],
    rules: [
      "Goals are the required components of TMMi; practices are expected. A goal is achieved when the organization performs the practices or acceptable alternatives. (TMMi v2.0 §3.1, p. 21)",
      "In a formal assessment, staff interviews are mandatory and must be corroborated by documents; the data must come from representative roles and parts of the organization. (TAMAR §2.2.3.5–2.2.3.6, p. 8)",
      "Level 3 can only be achieved if all Level 2 goals are also fulfilled. (TAMAR §2.2.2.2, p. 8)",
      "N, P, L and F are used for practices, goals, process areas and maturity levels; the percentages apply to practices only. (TAMAR §3.4.2.1, p. 14)",
      "A process area's rating equals the lowest rating of the goals that support it. (TAMAR §3.4.3.4, p. 15)",
      "A maturity level's rating equals the lowest rating of its process areas. The level is achieved only if all process areas in scope are rated L or F, and a higher level cannot be achieved without the lower levels. (TAMAR §3.4.3.5, p. 15)"
    ]
  },

  misconceptions: {
    M1: { title: "A test organization means an independent test department",
          text: "TMMi v2.0 warns that Test Organization is often misunderstood as requiring an independent test group or department. A test competence center or a test guild that meets the goals also complies, and a competence center is much preferred in an Agile context. (TMMi v2.0, Test Organization, introductory notes, p. 73)" },
    M2: { title: "A plan, a promise or a tool proves the practice",
          text: "Evidence must show what the organization actually does: all data must be verifiable as objective evidence (TAMAR §3.3.2.1, p. 13). A goal is achieved only when the organization's processes include the practices or acceptable alternatives (TMMi v2.0 §3.1.2, p. 21). Announcements, vendor brochures and tool purchases are not practices." },
    M3: { title: "A process area gets the average or the best of its goal ratings",
          text: "The rating of a process area equals the lowest rating of its goals (TAMAR §3.4.3.4, p. 15). One P goal makes the whole process area P, however strong the other goals are." },
    M4: { title: "Strong process areas can make up for weak ones",
          text: "A maturity level's rating equals the lowest rating of its process areas, and the level is achieved only if all process areas in scope are rated L or F (TAMAR §3.4.3.5, p. 15). There is no balancing between process areas." },
    M5: { title: "A Level 3 assessment only looks at the Level 3 process areas",
          text: "Higher levels contain the lower levels: to achieve Level 3, all Level 2 goals must also be fulfilled, and the Lead Assessor must show that previously assessed process areas are still implemented (TAMAR §2.2.2.2 and §2.2.3.7.4, p. 8; TMMi v2.0 §3.2.2, p. 22)." },
    M6: { title: "Non-functional testing means running performance tests",
          text: "Non-Functional Testing starts with a non-functional product risk assessment (G1) and an approach based on it (G2); design, implementation and execution (G3–G5) follow. It covers quality characteristics such as security, performance and usability, not only load tests. (TMMi v2.0, Level 3 overview p. 72; Non-Functional Testing pp. 95–98)" },
    M7: { title: "Only Fully Achieved counts",
          text: "L is enough: a maturity level may be rated as achieved if all process areas in scope are rated L or F (TAMAR §3.4.3.5, p. 15), and TMMi v2.0 states that a score of L is sufficient for certification. TMMi is not a checklist in which every practice must be 100% complete. (TMMi v2.0 §1.6.2, p. 15)" }
  },

  /* Evidence set. type: Document, Interview note, Metric, Email, Meeting minutes, Presentation slide. */
  evidence: [
    /* --- Test Organization room (T2) --- */
    { id: "E1", type: "Document", title: "Test Competence Center charter v1.2",
      source: "TCC wiki · approved by the CTO, March 2025",
      body: "Mission: build and share test competence across all squads.\nPosition: the TCC reports directly to the CTO and is independent of the squads' delivery managers.\nTasks: owns the test strategy, the standard test process and the test automation framework; coaches testers; runs the testers' guild.\nStaffing: 4 FTE (lead, 2 test architects, 1 automation engineer); the 26 squad testers are guild members.\nCommitment: budget approved for 2025–2026, signed by the CTO.\n\nStatus note, October 2026: 7 of 9 squads take part in the guild; Squad Card and Squad Onboarding have not joined yet." },
    { id: "E2", type: "Interview note", title: "How testers' jobs are described",
      source: "Interview notes by the assessment team · interviewee: tester, Squad Fraud (anonymized)",
      body: "'My contract and my title in the HR system say Software Engineer. The TCC wrote job descriptions for Test Analyst and Test Automation Engineer and put them on the wiki, but HR has not adopted them. My yearly review uses the developer competence form, so nobody looks at my test skills.'\n\nAssessor's note: the job descriptions were seen on the TCC wiki; the HR system shows no test job titles." },
    { id: "E3", type: "Document", title: "Test career path proposal (DRAFT v0.3)",
      source: "TCC shared drive · last edited August 2026 · status: waiting for HR",
      body: "Proposed steps: Junior Tester → Tester → Senior Tester → Test Architect or Test Lead. For each step: required skills, certifications and typical tasks.\nPersonal development plans: 'to be introduced after HR approval'.\nHR comment: 'Planned for discussion in Q1 2027.'" },
    { id: "E4", type: "Email", title: "'ToolX: your shortcut to TMMi Level 3'",
      source: "Vendor sales email forwarded to the TCC, October 2026",
      body: "'With ToolX's ready-made templates and dashboards your organization becomes TMMi Level 3 compliant in 90 days. Over 200 companies trust ToolX! Book a demo today.'" },
    { id: "E5", type: "Meeting minutes", title: "TCC improvement board, Q3 2026",
      source: "Minutes, 14 October 2026 · TCC lead, two squad testers, one product owner",
      body: "1. Results of the internal TMMi quick-check (June 2026) discussed: weaknesses in non-functional testing and in career paths.\n2. 12 improvement ideas collected from squad retrospectives; the top 5 prioritized.\n3. Improvement plan v2 agreed: every action has an owner and a due date.\n4. Status: 3 of 5 actions done; the new test plan-lite template is used by 6 squads.\nAction: report deployment status to the CTO in January." },

    /* --- Training room (T3) --- */
    { id: "E6", type: "Document", title: "Organizational test training plan 2026",
      source: "TCC · approved January 2026 · reviewed every quarter",
      body: "Training needs: from the 2025 skills survey of testers, developers and product owners.\nPlanned courses: ISTQB Foundation for new testers; risk-based testing in Scrum for developers and product owners; the in-house automation framework; performance testing basics; security testing basics.\nCapability: materials and trainers are ready for 4 of the 5 courses; a provider for security testing is still being selected.\nBudget: approved." },
    { id: "E7", type: "Metric", title: "Training records export",
      source: "Learning platform report · 1 January – 30 November 2026",
      body: "Completed: ISTQB Foundation 9 people · Risk-based testing in Scrum 41 people (developers and product owners) · Automation framework 22 people · Performance testing basics 12 people.\nAverage course evaluation: 4.3 / 5.\nFollow-up survey three months after the risk-based testing course: 68% of squads now hold a product-risk session in sprint planning." },
    { id: "E8", type: "Document", title: "Test process asset library",
      source: "Wiki space 'Testing@Kestrel' · maintained by the TCC",
      body: "Standard test process for squads: risk session → test design → automation in the pipeline → exploratory session → test summary.\nTemplates: test plan-lite, test charter, Definition of Done test checklist.\nTailoring guideline: what mobile squads and backend squads may do differently.\nCatalogue of all assets with owner and version." },
    { id: "E9", type: "Interview note", title: "When do testers get involved?",
      source: "Interview notes by the assessment team · interviewee: developer, Squad Wallet (anonymized)",
      body: "'Our tester joins backlog refinement every sprint. We write the acceptance criteria together before a story goes into the sprint. Our Definition of Done says a story is done only when its risk-based tests pass in the pipeline. That is written on the squad lifecycle page that the TCC made with the agile coaches.'\n\nAssessor's note: the squad lifecycle page was seen; it shows test activities for every step of the sprint." },
    { id: "E10", type: "Presentation slide", title: "Town hall slide: 'Kestrel Academy 2027'",
      source: "All-hands meeting, 2 December 2026",
      body: "'Next year we will launch the Kestrel Academy. Every engineer will be certified in testing by the end of 2027!'" },

    /* --- Review room (T4) --- */
    { id: "E11", type: "Document", title: "Peer review procedure and approach v2",
      source: "Test process asset library · approved by the TCC, February 2026",
      body: "Review types: walkthrough of user stories in backlog refinement; technical review of API specifications; pair review of test charters and automated test code.\nFor each type: entry and exit criteria, roles and a checklist.\nApproach per work product: what is reviewed and which defects reviews should find, aligned with the test approach (for example, API contract defects are found in reviews, not only in integration tests)." },
    { id: "E12", type: "Metric", title: "Review issue log, September–November 2026",
      source: "Issue tracker export · all squads",
      body: "63 user stories and 18 API specifications reviewed.\n214 issues found; 38 of them labelled 'testability' and raised by testers.\n92% of the issues closed; every open issue has an owner and a due date.\nNote: Squad Card logged no reviews in sprints 41–43." },
    { id: "E13", type: "Metric", title: "Static code analysis dashboard",
      source: "Code-quality tool · main branch, 30 November 2026",
      body: "0 critical issues · 14 major issues · code coverage 81% · Quality gate: PASSED." },

    /* --- Performance lab (T5) --- */
    { id: "E14", type: "Document", title: "Product risk register, Squad Wallet",
      source: "Risk register · updated 3 November 2026",
      body: "18 risks listed. 15 functional risks with likelihood, impact and priority.\n3 non-functional risks, all about performance ('slow payments at peak load'); no likelihood, impact or priority given.\nSecurity, usability and the fraud model's behaviour under load are not in the register." },
    { id: "E15", type: "Document", title: "Test plan-lite, release 7.4: non-functional section",
      source: "Squad Wallet test plan · October 2026",
      body: "Non-functional features to test: performance (response time of payments).\nApproach: load test with 3,000 payments per second in the staging pipeline.\nExit criterion: 95% of payments answered within 500 ms.\nSecurity: 'handled by the vendor's yearly penetration test'. Usability: not mentioned." },
    { id: "E16", type: "Interview note", title: "Designing performance tests for the fraud model",
      source: "Interview notes by the assessment team · interviewee: tester, Squad Fraud (anonymized)",
      body: "'We take the non-functional requirements from the user stories, write test conditions and test cases for them and link them in the test management tool, so you can see which requirement each test covers. We also define the test data we need, for example one million synthetic wallets.'\n\nAssessor's note: the traceability report was seen in the test management tool." },
    { id: "E17", type: "Document", title: "Repository folder perf-tests/",
      source: "Code repository · Squad Wallet",
      body: "14 automated load-test scripts, a README that explains how to run them in the pipeline, and a generator that creates one million synthetic wallets as test data." },
    { id: "E18", type: "Document", title: "Load test report: Black Friday rehearsal",
      source: "Performance test run in the CI/CD pipeline · 20 November 2026",
      body: "Scenario: 3,000 payments per second for 30 minutes.\nResult: 95% of payments within 420 ms (target 500 ms) · error rate 0.2%.\n2 incidents logged: database connection pool exhausted; fraud-model scoring slow above 2,500 payments per second.\nTest log attached." }
  ],

  /* Tasks. Types:
     choice: pick option(s); each option has feedback; "correct" marks the expert choice(s); optional misconception id.
     sort:   place each evidence item under a process area goal (or "none"), then rate one target goal N/P/L/F.
     table:  give a rating per row (e.g. process area ratings from goal ratings). */
  tasks: [
    { id: "T1", room: "office", speaker: "sponsor", type: "choice", unit: "K6 · TAMAR planning", owner: "Can", outcomes: ["LO1"],
      title: "Plan the assessment",
      situation: "Welcome! I'm the CTO and the sponsor of this assessment. Our partner bank will only accept a TMMi Level 3 certificate. We were certified at Level 2 in May 2024. I can give you two weeks, access to all nine squads, and our TCC lead as the assessment organizer. How should we plan the assessment?",
      evidence: [],
      question: "Which assessment plan fits the sponsor's purpose?",
      select: 1,
      options: [
        { id: "a", correct: true,
          text: "A formal assessment led by an accredited Lead Assessor with at least one more accredited assessor. Scope: all Level 2 and Level 3 process areas, with squads and roles chosen to represent the whole organization. Evidence: staff interviews, corroborated by documents.",
          feedback: "Right. Only a formal assessment gives a TMMi rating that a bank can rely on (Table 1, p. 7). It needs an accredited Lead Assessor and at least one other accredited assessor (§2.2.3.1–2.2.3.2, p. 8), interviews corroborated by documents (§2.2.3.5.1, p. 8) and data from representative roles and parts of the organization (§2.2.3.6, p. 8). Level 2 is included because Level 3 also requires all Level 2 goals (§2.2.2.2, p. 8)." },
        { id: "b", correct: false, misconception: "M5",
          text: "A formal assessment of the five Level 3 process areas only. Level 2 does not need to be looked at again because it was certified in 2024.",
          feedback: "Level 3 also requires all Level 2 goals, and the Lead Assessor must show that the previously assessed process areas are still implemented (§2.2.2.2 and §2.2.3.7.4, p. 8). TMMi v2.0 also has six Level 2 process areas, including 2.6 Implementation and Habit (p. 66)." },
        { id: "c", correct: false,
          text: "An informal quick-check by the TCC lead, based on the documents the squads send in. It is faster and cheaper.",
          feedback: "An informal assessment produces no rating against TMMi (Table 2, p. 7; §2.2.4, p. 9), so it cannot give the bank a Level 3 result. It is useful as an internal quick check, not for certification." },
        { id: "d", correct: false,
          text: "A formal assessment that interviews only the two best squads, so that the result is as good as possible.",
          feedback: "The data must come from different, representative roles and parts of the organization (§2.2.3.6, p. 8) and be representative of the organizational unit (§2.2.3.7.1, p. 8). Choosing only the best squads makes the rating untrustworthy." }
      ],
      why: "Start from the purpose: the sponsor needs a rating that a third party accepts, so the assessment must be formal, cover Levels 2 and 3, and use representative, corroborated evidence. Purpose, scope, constraints, method and assessor competence are the five inputs to the assessment plan.",
      basis: "TAMAR R1.3 §2.1–2.2, pp. 7–9; §3.2.2, pp. 10–11" },

    { id: "T2", room: "org", speaker: "tm", type: "sort", unit: "K4 · Test Organization", owner: "Emre", outcomes: ["LO2"],
      title: "Who owns testing?",
      situation: "I lead the Test Competence Center and I am your assessment organizer. Here are the documents and interview notes about how testing is organized at Kestrel Pay. Pin each item on the goal it supports. Careful: not everything in this pile is evidence. Then rate goal G1 of Test Organization.",
      items: [
        { evidence: "E1", expert: { pa: "TO", goal: "TO-G1" }, misconceptionIfWrong: "M1",
          why: "The charter is the test organization description (P1.1) and records the CTO's commitment (P1.2); the status note shows that it is implemented (P1.3). A competence center is a valid form of test organization.",
          basis: "TMMi v2.0, Test Organization G1, P1.1–P1.3, pp. 73–75" },
        { evidence: "E2", expert: { pa: "TO", goal: "TO-G2" },
          why: "Test functions and job descriptions exist (P2.1, P2.2), but testers are not assigned to them as their job title (P2.3). The interview is corroborated by what the assessors saw on the wiki and in the HR system.",
          basis: "TMMi v2.0, Test Organization G2, P2.1–P2.3, pp. 75–77" },
        { evidence: "E3", expert: { pa: "TO", goal: "TO-G3" },
          why: "Career paths are being defined (P3.1) but are not approved, and there are no personal career development plans (P3.2). A draft is valid evidence, but it shows only partial achievement.",
          basis: "TMMi v2.0, Test Organization G3, P3.1–P3.2, p. 77" },
        { evidence: "E4", expert: { pa: "none" }, misconceptionIfWrong: "M2",
          why: "A vendor's sales email says nothing about what Kestrel Pay actually does. Evidence must show the organization's own practices; a tool or a promise is not a practice.",
          basis: "TAMAR R1.3 §3.3.2.1, p. 13; TMMi v2.0 §3.1.2, p. 21" },
        { evidence: "E5", expert: { pa: "TO", goal: "TO-G4" },
          why: "The test process is assessed, lessons learned from retrospectives are analyzed, improvements are prioritized, planned and implemented, and their deployment is tracked (P4.1–P4.6).",
          basis: "TMMi v2.0, Test Organization G4, P4.1–P4.6, pp. 78–81" }
      ],
      rate: { goal: "TO-G1", expert: "L", misconceptionIf: { N: "M1", P: "M1" },
        why: "The charter defines the test organization (P1.1), the CTO signed the commitment (P1.2) and the TCC has worked since March 2025 (P1.3). It is a competence center, not a separate test department, and that is acceptable. The minor weakness: two of nine squads have not joined yet, so the practice is systematic and widespread but not complete. Rating: Largely Achieved.",
        basis: "TMMi v2.0, Test Organization G1, pp. 73–75; TAMAR R1.3 §3.4.2.4, p. 14" },
      why: "Test Organization has four goals in TMMi v2.0. A competence center with a charter, a commitment and active members can satisfy G1. Missing test job titles and an unapproved career path show up as gaps in G2 and G3." },

    { id: "T3", room: "training", speaker: "tm", type: "sort", unit: "K4 · Test Training Program · Test Process and Integration", owner: "Emre", outcomes: ["LO2"],
      title: "Training and the standard process",
      situation: "In this room the TCC runs its courses and keeps the standard test process. Two process areas share it: Test Training Program and Test Process and Integration. Pin each item on the right goal, then rate goal G1 of the Test Training Program.",
      items: [
        { evidence: "E6", expert: { pa: "TTP", goal: "TTP-G1" },
          why: "Training needs are identified (P1.1), a training capability exists for most courses (P1.2) and an organizational test training plan is in place and reviewed (P1.3).",
          basis: "TMMi v2.0, Test Training Program G1, P1.1–P1.3, pp. 83–84" },
        { evidence: "E7", expert: { pa: "TTP", goal: "TTP-G2" },
          why: "Training is delivered according to the plan (P2.1), records are kept (P2.2) and effectiveness is assessed with course evaluations and a follow-up survey (P2.3).",
          basis: "TMMi v2.0, Test Training Program G2, P2.1–P2.3, pp. 85–86" },
        { evidence: "E8", expert: { pa: "TPI", goal: "TPI-G1" },
          why: "This is the organization's set of standard test processes and test process assets (P1.2), with tailoring guidelines (P1.3) and an asset library with a catalogue (P1.4).",
          basis: "TMMi v2.0, Test Process and Integration G1, P1.2–P1.4, pp. 89–90" },
        { evidence: "E9", expert: { pa: "TPI", goal: "TPI-G2" },
          why: "Testing is integrated into the development lifecycle: testers take part in backlog refinement, test criteria are in the Definition of Done and the integrated lifecycle is documented (P2.1).",
          basis: "TMMi v2.0, Test Process and Integration G2, P2.1, p. 91" },
        { evidence: "E10", expert: { pa: "none" }, misconceptionIfWrong: "M2",
          why: "This is an announcement of a future plan. It shows no practice being performed now, so it cannot support a goal. Training is shown by a plan in use and records of delivered training (E6, E7).",
          basis: "TAMAR R1.3 §3.3.2.1, p. 13; TMMi v2.0 §3.1.2, p. 21" }
      ],
      rate: { goal: "TTP-G1", expert: "L",
        why: "Needs are identified, the plan is approved and reviewed, and the capability is ready for four of five courses. The missing security-testing course is a minor weakness, so the goal is Largely rather than Fully Achieved.",
        basis: "TMMi v2.0, Test Training Program G1, pp. 83–84; TAMAR R1.3 §3.4.2.4, p. 14" },
      why: "Test Training Program asks for a plan based on needs and proof that training is delivered and evaluated. Test Process and Integration asks for one standard way of testing that is tailored, kept in a library and built into the development lifecycle." },

    { id: "T4", room: "review", speaker: "dev", type: "sort", unit: "K5 · Peer Reviews", owner: "Emre", outcomes: ["LO3"],
      title: "Reviews before code",
      situation: "I'm a developer in Squad Wallet. In this room we review user stories and API specifications before we write code. Here is what the assessment team collected. Which goal does each item support? Then rate goal G1 of Peer Reviews.",
      items: [
        { evidence: "E11", expert: { pa: "PR", goal: "PR-G1" },
          why: "Peer review procedures and supporting materials exist (P1.1), and the work products to review, the review types and the stakeholders are identified and aligned with the dynamic test approach (P1.2).",
          basis: "TMMi v2.0, Peer Reviews G1, P1.1–P1.2, p. 104" },
        { evidence: "E12", expert: { pa: "PR", goal: "PR-G2" },
          why: "Reviews are conducted and issues are logged (P2.1), testers review the test basis and raise testability defects (P2.2) and issues are resolved (P2.3). Squad Card skipped reviews for three sprints: a minor weakness in how widespread the practice is.",
          basis: "TMMi v2.0, Peer Reviews G2, P2.1–P2.3, pp. 105–106" },
        { evidence: "E13", expert: { pa: "none" },
          why: "Static analysis is done by a tool, not by people. A peer review is the examination of work products by similarly skilled personnel. The dashboard is useful for developers, but it is not evidence for any goal on this wall.",
          basis: "TMMi v2.0, Glossary 'peer review', p. 161" }
      ],
      rate: { goal: "PR-G1", expert: "F",
        why: "Procedures, materials, review types per work product and the alignment with the test approach are all in place and used across the squads: consistent, convincing evidence with no obvious weakness. The skipped reviews in Squad Card belong to G2 (performing reviews), not to G1.",
        basis: "TMMi v2.0, Peer Reviews G1, p. 104; TAMAR R1.3 §3.4.2.5, pp. 14–15" },
      why: "Peer Reviews has two goals: setting up a review approach (procedures, what to review, aligned with testing) and performing reviews, including testers reviewing the test basis. Tools that check code automatically are not peer reviews." },

    { id: "T5", room: "lab", speaker: "qa", type: "sort", unit: "K5 · Non-Functional Testing", owner: "Emre", outcomes: ["LO3"],
      title: "After Black Friday",
      situation: "I'm a tester in Squad Fraud. After the Black Friday slowdown everybody talks about performance tests. Look at what we have and pin it on the Non-Functional Testing goals. Then rate the first goal: the non-functional product risk assessment.",
      items: [
        { evidence: "E14", expert: { pa: "NFT", goal: "NFT-G1" },
          why: "Some non-functional risks are identified (P1.1), but only for performance, and they are not analyzed or prioritized (P1.2).",
          basis: "TMMi v2.0, Non-Functional Testing G1, P1.1–P1.2, pp. 96–97" },
        { evidence: "E15", expert: { pa: "NFT", goal: "NFT-G2" },
          why: "A non-functional approach and exit criterion exist for performance (P2.2, P2.3), but the features to test were not chosen from a non-functional risk analysis, and security and usability are left out (P2.1).",
          basis: "TMMi v2.0, Non-Functional Testing G2, P2.1–P2.3, pp. 97–98" },
        { evidence: "E16", expert: { pa: "NFT", goal: "NFT-G3" },
          why: "Non-functional test conditions and test cases are derived from requirements (P3.1, P3.2), test data is identified (P3.3) and traceability is kept (P3.4). The assessors corroborated the interview with the traceability report.",
          basis: "TMMi v2.0, Non-Functional Testing G3, P3.1–P3.4, pp. 99–100" },
        { evidence: "E17", expert: { pa: "NFT", goal: "NFT-G4" },
          why: "Non-functional tests are implemented as automated test scripts (P4.1) and specific test data is created (P4.2).",
          basis: "TMMi v2.0, Non-Functional Testing G4, P4.1–P4.2, p. 100" },
        { evidence: "E18", expert: { pa: "NFT", goal: "NFT-G5" },
          why: "Non-functional tests are executed (P5.1), incidents are reported (P5.2) and a test log exists (P5.3).",
          basis: "TMMi v2.0, Non-Functional Testing G5, P5.1–P5.3, pp. 101–102" }
      ],
      rate: { goal: "NFT-G1", expert: "P", misconceptionIf: { F: "M6", L: "M6" },
        why: "Only performance risks are identified, and even those are not analyzed or prioritized. Security and usability risks, which matter for a payment app, are missing. There is some evidence, but the practice is incomplete: Partially Achieved. A good load test (G5) does not make up for a missing risk assessment (G1).",
        basis: "TMMi v2.0, Non-Functional Testing G1, pp. 96–97; TAMAR R1.3 §3.4.2.3, p. 14" },
      why: "Non-Functional Testing starts with non-functional product risks (G1) and an approach based on them (G2); design, implementation and execution (G3–G5) follow. A strong load test cannot cover a risk assessment that is missing." },

    { id: "T6", room: "war", speaker: "mentor", type: "table", unit: "K6 · TAMAR rating", owner: "Can", outcomes: ["LO4"],
      title: "Rate the process areas",
      situation: "Our team has rated every goal of the five Level 3 process areas from all the evidence, including documents you have not seen. Now give each process area its rating with the TAMAR rule.",
      choices: ["F", "L", "P", "N", "NR"],
      rows: [
        { label: "Test Organization", info: "Goal ratings: G1 L · G2 P · G3 P · G4 L", expert: "P", misconceptionIf: { L: "M3", F: "M3" },
          why: "The lowest goal rating is P (G2 and G3), so the process area is P." },
        { label: "Test Training Program", info: "Goal ratings: G1 L · G2 F", expert: "L", misconceptionIf: { F: "M3" },
          why: "The lowest goal rating is L (G1)." },
        { label: "Test Process and Integration", info: "Goal ratings: G1 F · G2 L · G3 L", expert: "L", misconceptionIf: { F: "M3" },
          why: "The lowest goal rating is L (G2 and G3)." },
        { label: "Non-Functional Testing", info: "Goal ratings: G1 P · G2 P · G3 L · G4 L · G5 F", expert: "P", misconceptionIf: { L: "M3", F: "M3" },
          why: "The lowest goal rating is P (G1 and G2). The strong execution goal does not lift it." },
        { label: "Peer Reviews", info: "Goal ratings: G1 F · G2 L", expert: "L", misconceptionIf: { F: "M3" },
          why: "The lowest goal rating is L (G2)." }
      ],
      why: "A process area is never better than its weakest goal: look for the lowest goal rating. NR is only for missing or inconsistent evidence, not for a low result.",
      basis: "TAMAR R1.3 §3.4.3.4, p. 15; §3.4.2.7, p. 15" },

    { id: "T7", room: "war", speaker: "mentor", type: "choice", unit: "K6 · Maturity level decision", owner: "Can", outcomes: ["LO4"],
      title: "Decide the maturity level",
      situation: "The ratings are in. Level 3: Test Organization P, Test Training Program L, Test Process and Integration L, Non-Functional Testing P, Peer Reviews L. We also re-checked the six Level 2 process areas: all are still rated L or F. The sponsor asks: 'So, are we Level 3?'",
      evidence: [],
      question: "What do you report as the maturity level decision?",
      select: 1,
      options: [
        { id: "a", correct: false, misconception: "M4",
          text: "Level 3 is achieved: three of the five process areas are L and none is N, so the strong areas balance the two weak ones.",
          feedback: "Ratings are not balanced or averaged. A maturity level is achieved only if every process area in scope is L or F, and two are P." },
        { id: "b", correct: true,
          text: "Level 3 is not achieved. The Level 3 rating is P, the lowest process-area rating. Level 2 stays achieved. The gaps are in Test Organization and Non-Functional Testing.",
          feedback: "Correct. The maturity level rating equals the lowest process-area rating (P), and the level needs every process area at L or F." },
        { id: "c", correct: false, misconception: "M7",
          text: "Level 3 is not achieved, because a maturity level needs every process area to be Fully Achieved.",
          feedback: "The result is right, but the reason is wrong. L is enough: if Test Organization and Non-Functional Testing were L, Kestrel Pay would reach Level 3." },
        { id: "d", correct: false,
          text: "The Level 3 rating is NR, because the evidence for two process areas is weak.",
          feedback: "NR means a component cannot be rated: insufficient or inconsistent evidence, or outside the scope. Here the evidence was sufficient; it simply shows weaknesses, so the rating is P." }
      ],
      why: "The maturity level follows the weakest process area. Kestrel Pay is close: two process areas must move from P to L.",
      basis: "TAMAR R1.3 §3.4.3.5, p. 15; §3.4.2.7, p. 15; TMMi v2.0 §1.6.2, p. 15" },

    { id: "T8", room: "war", speaker: "sponsor", type: "choice", unit: "K6 · Improvement recommendation", owner: "Can", outcomes: ["LO4"],
      title: "Recommend improvements",
      situation: "Thank you for the results. The bank's deadline is July 2027, and this half-year I can fund two improvement actions. Which two should your report recommend first?",
      evidence: [],
      question: "Choose the two recommendations with the highest priority.",
      select: 2,
      options: [
        { id: "a", correct: true,
          text: "Agree test job descriptions and test career paths with HR, assign testers to test functions and start personal development plans (Test Organization G2 and G3).",
          feedback: "These goals are rated P and keep Test Organization at P. Raising them to L lifts the whole process area." },
        { id: "b", correct: false, misconception: "M2",
          text: "Buy ToolX, the test management tool advertised as 'TMMi Level 3 ready'.",
          feedback: "A tool does not implement a practice. The weaknesses are in how roles, careers and risks are organized." },
        { id: "c", correct: true,
          text: "Extend the product risk assessment to non-functional risks (security, usability, performance of the fraud model) and base the non-functional test approach and exit criteria on it (Non-Functional Testing G1 and G2).",
          feedback: "G1 and G2 are rated P and keep Non-Functional Testing at P. This also addresses the cause of the Black Friday slowdown." },
        { id: "d", correct: false, misconception: "M7",
          text: "Make peer reviews mandatory for every document so that Peer Reviews moves from L to F.",
          feedback: "Peer Reviews is already L, which is enough. Moving it to F does not change the Level 3 rating, which is set by the lowest process areas." }
      ],
      why: "Recommend improvements where the gaps are: the goals rated P that keep a process area, and therefore the maturity level, below L. The report shows strengths and weaknesses at practice level so that the sponsor knows what to fix.",
      basis: "TAMAR R1.3 §2.2.3.8, p. 8; §3.5.2, p. 16; TMMi v2.0, Test Organization P4.3–P4.4, p. 79" }
  ],

  /* Pre-/post-test (same questions). answer = index of the correct option (0-based). */
  test: [
    { q: "A company needs a TMMi maturity rating that its customers will accept. Which assessment must it run?",
      options: ["A formal assessment led by an accredited Lead Assessor with at least one other accredited assessor", "An informal assessment led by one experienced assessor", "A self-assessment questionnaire filled in by the test manager", "A formal assessment led by the company's most experienced tester"],
      answer: 0, outcome: "LO1" },
    { q: "In a formal TAMAR assessment, which evidence is mandatory?",
      options: ["Documents only, because they are objective", "One type of evidence of the assessment team's choice", "Staff interviews, corroborated by documents and other written material", "A customer survey"],
      answer: 2, outcome: "LO1" },
    { q: "According to TMMi v2.0, which set-up can satisfy the Test Organization process area?",
      options: ["Only an independent test department that reports to the CEO", "A test competence center or test guild that meets the Test Organization goals", "Any squad that has at least one tester", "An external test vendor that runs all tests"],
      answer: 1, outcome: "LO2" },
    { q: "An export from the learning platform shows who completed which test course, with course evaluations. Which goal does it mainly support?",
      options: ["Test Organization G2 Establish Test Functions for Test Specialists", "Test Process and Integration G1 Develop the Organizational Test Process and Test Process Assets", "Peer Reviews G2 Perform Peer Reviews", "Test Training Program G2 Provide Test Training"],
      answer: 3, outcome: "LO2" },
    { q: "A load-test report from the CI/CD pipeline shows results, logged incidents and a test log. Which Non-Functional Testing goal does it support?",
      options: ["G1 Perform a Non-functional Product Risk Assessment", "G2 Establish a Non-functional Test Approach", "G5 Perform Non-functional Test Execution", "G3 Perform Non-functional Test Analysis and Design"],
      answer: 2, outcome: "LO3" },
    { q: "Testers review user stories in backlog refinement and log 'testability' defects. Which practice does this show?",
      options: ["Peer Reviews P2.2 Testers review the test basis documents", "Non-Functional Testing P1.1 Identify non-functional product risks", "Test Training Program P2.1 Deliver test training", "Test Organization P4.2 Analyze lessons learned"],
      answer: 0, outcome: "LO3" },
    { q: "The goals of one process area are rated F, L and P. What is the process area's rating?",
      options: ["L, because it is the middle value", "F, because one goal is fully achieved", "P, the lowest goal rating", "NR, because the ratings are inconsistent"],
      answer: 2, outcome: "LO4" },
    { q: "All Level 2 process areas are rated F. At Level 3, four process areas are L and one is P. What is the result?",
      options: ["Level 3 is achieved, because most process areas are L", "Level 3 is not achieved; the Level 3 rating is P", "Level 3 is not achieved, because only F counts", "Level 3 is rated NR"],
      answer: 1, outcome: "LO4" }
  ],

  /* Pilot with the other team in the co-group (filled after the pilot; no names). */
  pilot: {
    date: "[TEAM: date]",
    participants: "[TEAM: number of participants and who (e.g. 3 students from G8), anonymous]",
    procedure: "[TEAM: how the pilot was run]",
    results: [ /* one row per participant: { id: "P1", pre: 0, post: 0, tasks: "0/0", minutes: 0 } */ ],
    observations: [ "[TEAM: observation]" ],
    changes: [ { finding: "[TEAM: finding]", change: "[TEAM: what we changed]" } ]
  }
};
