import { MasterQuestion } from '@/types/master-question';

/**
 * Canonical BCaBA practice question bank — 300 original questions.
 *
 * Built on the BACB BCaBA 6th Edition Test Content Outline scored
 * blueprint at roughly 2x depth per domain (A20 B36 C40 D20 E36 F34
 * G44 H40 I30). Every item is original study material written for
 * assistant-analyst scope under BCBA supervision; none are official
 * BACB questions and none are relabelled RBT or BCBA items.
 *
 * Server-side only in practice: /api/questions strips answer fields
 * before anything reaches the browser, and grading happens through
 * /api/questions/grade. Never import this into a client component.
 */
export const BCABA_SEED_QUESTIONS: MasterQuestion[] = [
  {
    "id": "bcaba-a-001",
    "certification": "BCaBA",
    "question": "Which statement correctly distinguishes behavior analysis, applied behavior analysis, and professional practice?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Professional practice produces the basic principles that behavior analysis then applies",
        "isCorrect": false,
        "explanation": "Basic principles come from experimental work, not from service delivery, though practice can raise new research questions."
      },
      {
        "id": "B",
        "text": "They are three names for exactly the same activity",
        "isCorrect": false,
        "explanation": "The three overlap but differ in purpose, setting, and the questions they ask."
      },
      {
        "id": "C",
        "text": "Behavior analysis is the broader science of behavior, ABA is its applied branch addressing socially important behavior, and professional practice is the delivery of services guided by that science",
        "isCorrect": true,
        "explanation": "The science discovers principles, the applied branch tests them on socially important behavior, and practitioners deliver services based on that knowledge."
      },
      {
        "id": "D",
        "text": "Behavior analysis is the therapy, ABA is the philosophy, and professional practice is the laboratory science",
        "isCorrect": false,
        "explanation": "This scrambles the roles of science, application, and service delivery."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Behavior analysis is the overall science, including its philosophy, basic experimental work, and applied research; applied behavior analysis is the branch concerned with socially important behavior; and professional practice is the delivery of services to clients using that knowledge. Keeping the three apart matters because a service activity is not automatically research, and research findings do not by themselves settle what a particular client needs.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Behavior analysis, ABA, and professional practice. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Behavior analysis, ABA, and professional practice",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Behavior analysis, ABA, and professional practice",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Behavior analysis, ABA, and professional practice"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-002",
    "certification": "BCaBA",
    "question": "Why is this work not yet analytic, even though the behavior improved?",
    "scenarioText": "A learner's calling out drops from twenty times per class to four during the month after a new seating plan begins. The same month, the learner also started a new medication, changed teachers, and began sleeping better. No condition was ever reversed or staggered.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Because improvement in a classroom cannot count as analysis",
        "isCorrect": false,
        "explanation": "Classrooms are common settings for analytic work; the setting is not the obstacle."
      },
      {
        "id": "B",
        "text": "Because the procedures were not written down",
        "isCorrect": false,
        "explanation": "Missing written procedures would be a technological problem, and the scenario does not say they were missing."
      },
      {
        "id": "C",
        "text": "Because calling out is not socially important",
        "isCorrect": false,
        "explanation": "Calling out in class is plainly relevant to the learner and classmates, so appliedness is not the issue."
      },
      {
        "id": "D",
        "text": "Because nothing in the arrangement shows that the seating plan, rather than the other changes, produced the improvement",
        "isCorrect": true,
        "explanation": "Analytic work must demonstrate believable experimental control, and here several variables changed together with no design to separate them."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "The analytic dimension requires a believable demonstration that the intervention, and not something else, changed the behavior. Improvement alone cannot carry that weight when medication, teacher, and sleep all changed at the same time and the design included no reversal, staggering, or other control.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — analytic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — analytic",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — analytic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — analytic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-003",
    "certification": "BCaBA",
    "question": "Which dimension of ABA most directly favors the bus-card goal?",
    "scenarioText": "A team can spend its limited teaching time either on having a teenager memorize state capitals for a quiz nobody will give her, or on teaching her to use a bus card, which her family says would let her get to her weekend job. The BCaBA gathers the family's priorities and the relevant data and brings them to the supervising BCBA, who sets the goals.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Analytic, because bus use can be experimentally analyzed",
        "isCorrect": false,
        "explanation": "Analytic concerns demonstrating a functional relation, not choosing goals that matter."
      },
      {
        "id": "B",
        "text": "Technological, because a bus card is a piece of technology",
        "isCorrect": false,
        "explanation": "Technological means procedures are described clearly enough to replicate; it has nothing to do with devices."
      },
      {
        "id": "C",
        "text": "Applied, because the behavior matters to the learner and the people around her",
        "isCorrect": true,
        "explanation": "The applied dimension requires behavior that is socially significant for the learner and those around her."
      },
      {
        "id": "D",
        "text": "Conceptually systematic, because travel fits behavioral principles",
        "isCorrect": false,
        "explanation": "Conceptually systematic concerns tying procedures to principles, which either goal could satisfy."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Work is applied when it addresses behavior that is important to the learner and to society, rather than behavior chosen merely because it is convenient to study. A procedure can be analytic, technological, and conceptually systematic while still teaching something of no real value to the person.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — applied. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — applied",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — applied",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — applied"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-004",
    "certification": "BCaBA",
    "question": "Which rewrite best satisfies the behavioral dimension?",
    "scenarioText": "A goal states that a learner will 'improve his attitude toward reading.' The supervising BCBA asks the BCaBA to help rewrite it so that two observers could agree on whether it happened.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "The learner will have higher self-esteem during reading",
        "isCorrect": false,
        "explanation": "Self-esteem is an inferred inner state, not the behavior itself."
      },
      {
        "id": "B",
        "text": "The learner will pick up a book and read independently for ten minutes when given free-choice time",
        "isCorrect": true,
        "explanation": "Picking up a book and reading for a specified time is observable, measurable behavior in need of improvement."
      },
      {
        "id": "C",
        "text": "The learner will understand that reading is important",
        "isCorrect": false,
        "explanation": "Understanding importance is not specified as observable behavior."
      },
      {
        "id": "D",
        "text": "The learner will feel more positive about books",
        "isCorrect": false,
        "explanation": "Feelings as stated here cannot be observed and counted by two observers."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "The behavioral dimension requires that the behavior in need of improvement be precisely measured, and that what is measured is the behavior itself rather than a report or an inferred inner state. Feelings, understanding, and self-esteem may matter, but as written they give observers nothing definite to count.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — behavioral. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — behavioral",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — behavioral",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — behavioral"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-005",
    "certification": "BCaBA",
    "question": "What does the second program have that the first lacks, in the language of the dimensions?",
    "scenarioText": "A program strings together a lucky-charm routine, a branded game with secret rules, and a relaxation tape, and the staff cannot say how any part relates to reinforcement, stimulus control, or other principles. A second program describes its prompting, fading, and reinforcement procedures explicitly in terms of those principles.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Appliedness, because principles are socially important",
        "isCorrect": false,
        "explanation": "Appliedness depends on the importance of the behavior, not on how procedures are described."
      },
      {
        "id": "B",
        "text": "Greater generality, because principles travel to new settings",
        "isCorrect": false,
        "explanation": "Generality is about demonstrated transfer and maintenance, which the scenario does not report."
      },
      {
        "id": "C",
        "text": "Analytic control, because naming principles demonstrates a functional relation",
        "isCorrect": false,
        "explanation": "Naming a principle does not demonstrate control; only the experimental arrangement can do that."
      },
      {
        "id": "D",
        "text": "Conceptual system, because its procedures are tied to the basic principles of behavior rather than collected as tricks",
        "isCorrect": true,
        "explanation": "Conceptually systematic work derives its procedures from, and describes them in terms of, established behavioral principles."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Conceptually systematic work connects procedures to the basic principles from which they were derived, which is what lets a field accumulate knowledge instead of a bag of unrelated tricks. That connection does not by itself prove a functional relation or show that gains will transfer, so analytic control and generality remain separate requirements.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — conceptually systematic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — conceptually systematic",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — conceptually systematic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — conceptually systematic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-006",
    "certification": "BCaBA",
    "question": "Which evaluation of this outcome is most accurate?",
    "scenarioText": "Under a BCBA-supervised plan, a learner's independent toothbrushing rises from almost never to every session in the clinic bathroom with clinic staff, a change large enough to matter for his dental health. At home with his parents, and a month after teaching ends, he still does not brush without full physical help.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "It is neither effective nor general, because clinic gains never count",
        "isCorrect": false,
        "explanation": "A change from almost never to every session, big enough to matter for health, is effective where it occurred."
      },
      {
        "id": "B",
        "text": "It is effective in the teaching setting, but generality has not been demonstrated",
        "isCorrect": true,
        "explanation": "Effectiveness asks whether the change is large enough to be practically important; generality additionally requires durability and transfer, which are absent here."
      },
      {
        "id": "C",
        "text": "It shows generality but not effectiveness",
        "isCorrect": false,
        "explanation": "Nothing transferred to home or persisted over time, so generality is exactly what is missing."
      },
      {
        "id": "D",
        "text": "It is both effective and general, because the clinic change was large",
        "isCorrect": false,
        "explanation": "Size of change in one setting does not establish transfer to other settings, people, or times."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Effectiveness is about practical importance: the behavior changed enough to matter, not merely enough to reach statistical significance. Generality asks more, namely that the change endures over time, appears in other settings and with other people, or spreads to related behaviors, and the BCaBA's home and follow-up data show that this has not happened yet and should be reported to the supervising BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — effective and generality. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — effective and generality",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — effective and generality",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — effective and generality"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-007",
    "certification": "BCaBA",
    "question": "Which dimension does this quality of the written procedure illustrate?",
    "scenarioText": "A BCBA-designed prompting procedure is written so completely that a newly hired, trained staff member who has never seen it can read the description and carry it out the same way as the original implementer, including prompt levels, wait times, and error correction.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Technological",
        "isCorrect": true,
        "explanation": "Technological means procedures are described in enough detail for a trained reader to replicate them."
      },
      {
        "id": "B",
        "text": "Applied",
        "isCorrect": false,
        "explanation": "Applied concerns the social importance of the target behavior."
      },
      {
        "id": "C",
        "text": "Generality",
        "isCorrect": false,
        "explanation": "Generality concerns whether change lasts and appears in new settings or behaviors."
      },
      {
        "id": "D",
        "text": "Effective",
        "isCorrect": false,
        "explanation": "Effective concerns whether the change produced is large enough to matter in practice."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A technological description specifies procedures completely enough that a trained person can replicate them without guessing at the details. Whether the procedure also produces important change, or change that transfers elsewhere, are separate questions handled by the effective and generality dimensions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Dimensions of ABA — technological. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Dimensions of ABA — technological",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Dimensions of ABA — technological",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Dimensions of ABA — technological"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-008",
    "certification": "BCaBA",
    "question": "Why does this arrangement demonstrate control rather than only prediction?",
    "scenarioText": "A supervising BCBA designs a study in which praise for starting work is introduced, withdrawn, and reintroduced, while everything else is held constant. Work-starting increases each time praise is present and decreases when it is absent. The BCaBA implements the conditions and collects the data as directed.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Because the BCaBA collected data in a real classroom",
        "isCorrect": false,
        "explanation": "Setting does not determine the level of understanding; experiments can occur anywhere."
      },
      {
        "id": "B",
        "text": "Because the behavior changed a large amount",
        "isCorrect": false,
        "explanation": "A large change without manipulation would still be only correlational."
      },
      {
        "id": "C",
        "text": "Because an independent variable was manipulated and the behavior changed reliably with that manipulation",
        "isCorrect": true,
        "explanation": "Manipulating praise while holding other conditions constant, with behavior tracking the manipulation, is the definition of experimental control."
      },
      {
        "id": "D",
        "text": "Because praise is a socially acceptable consequence",
        "isCorrect": false,
        "explanation": "Social acceptability relates to applied work, not to whether control was shown."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Control, the highest level of scientific understanding, is shown when manipulating an independent variable reliably produces change in behavior while other variables are held constant. The size of the change, the setting, and the acceptability of the procedure do not convert a correlation into a functional relation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Goals of science — control and experimentation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Goals of science — control and experimentation",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Goals of science — control and experimentation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Goals of science — control and experimentation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-009",
    "certification": "BCaBA",
    "question": "Which goal of behavior analysis as a science does this systematic observation primarily serve?",
    "scenarioText": "A BCaBA records how often a learner requests a break, how long each request lasts, and what is happening in the classroom at those times, without changing any conditions.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Description of the behavior and the conditions under which it occurs",
        "isCorrect": true,
        "explanation": "Careful, systematic observation that quantifies behavior and its context is the descriptive goal."
      },
      {
        "id": "B",
        "text": "Experimentation, because observation involves manipulating an independent variable",
        "isCorrect": false,
        "explanation": "No variable was manipulated, so this is not experimentation."
      },
      {
        "id": "C",
        "text": "Prediction, because any measurement automatically establishes a correlation",
        "isCorrect": false,
        "explanation": "Prediction requires repeated observations showing a correlation between events, not a single descriptive record."
      },
      {
        "id": "D",
        "text": "Control, because recording a behavior demonstrates a functional relation",
        "isCorrect": false,
        "explanation": "Control requires an experiment showing that manipulating a variable reliably changes behavior; recording alone cannot do this."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Description is the first goal of science: systematic observation that quantifies behavior and the conditions surrounding it, and it often suggests questions worth studying further. Prediction needs demonstrated correlations across repeated observations, and control needs experimental manipulation, neither of which has happened here.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Goals of science — description. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Goals of science — description",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Goals of science — description",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Goals of science — description"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-010",
    "certification": "BCaBA",
    "question": "What level of scientific understanding do these data support?",
    "scenarioText": "Over six weeks, data consistently show that on mornings after a student sleeps poorly, the student refuses more work, and on mornings after a full night of sleep, refusals are rare. Nobody has changed the student's sleep or tested any intervention.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Control, because the pattern is strong and consistent",
        "isCorrect": false,
        "explanation": "Control requires manipulating a variable and showing reliable change; strength of a correlation does not substitute."
      },
      {
        "id": "B",
        "text": "Prediction, because two events reliably covary without either being manipulated",
        "isCorrect": true,
        "explanation": "Repeated covariation between sleep and refusals lets us predict refusals from sleep, which is exactly the prediction goal."
      },
      {
        "id": "C",
        "text": "A functional relation, because poor sleep must be causing the refusals",
        "isCorrect": false,
        "explanation": "A functional relation requires experimental demonstration; a third variable could explain both events."
      },
      {
        "id": "D",
        "text": "Description only, because correlations can never support prediction",
        "isCorrect": false,
        "explanation": "Correlations demonstrated across repeated observations do support prediction, so this goes beyond mere description."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "When repeated observations show that two events covary reliably, science has achieved prediction: knowing about one event lets us anticipate the other. It does not establish causation or control, because neither variable was manipulated and an unmeasured third variable could be responsible for both.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Goals of science — prediction. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Goals of science — prediction",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Goals of science — prediction",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Goals of science — prediction"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-011",
    "certification": "BCaBA",
    "question": "What is the central problem with this explanation from a behavior-analytic standpoint?",
    "scenarioText": "Asked why a student leaves his seat during independent work, a colleague says, 'Because he has low motivation and an impulsive personality.' No one has measured motivation or impulsivity apart from the seat-leaving itself.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It predicts the behavior but fails to describe it",
        "isCorrect": false,
        "explanation": "The label neither predicts when seat-leaving will occur nor identifies conditions that control it."
      },
      {
        "id": "B",
        "text": "It is too parsimonious to guide intervention",
        "isCorrect": false,
        "explanation": "The problem is not excess simplicity; the label actually adds an unobservable entity."
      },
      {
        "id": "C",
        "text": "It describes environmental variables that cannot be changed",
        "isCorrect": false,
        "explanation": "No environmental variables are mentioned at all in the colleague's account."
      },
      {
        "id": "D",
        "text": "It relies on an explanatory fiction that renames the behavior and then offers the label as its cause",
        "isCorrect": true,
        "explanation": "Motivation and impulsivity are inferred from the seat-leaving and then used to explain it, which is circular and gives no variable to change."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "An explanatory fiction takes a name inferred from the behavior itself and presents that name as the behavior's cause, so the explanation is circular and points to nothing manipulable. A behavior-analytic account would instead look for antecedents and consequences, such as task difficulty or what seat-leaving produces, and the BCaBA would bring those data to the supervising BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Mentalism and explanatory fictions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Mentalism and explanatory fictions",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Mentalism and explanatory fictions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Mentalism and explanatory fictions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-012",
    "certification": "BCaBA",
    "question": "Which position does Researcher 1 represent?",
    "scenarioText": "Two researchers discuss a learner's self-talk. Researcher 1 says private events may exist but cannot be studied scientifically, so the science should deal only with publicly observable behavior and treat inner events as outside its reach. Researcher 2 wants private events included as behavior to be explained.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Methodological behaviorism",
        "isCorrect": true,
        "explanation": "Methodological behaviorism restricts science to publicly observable events and treats private events as inaccessible to scientific study."
      },
      {
        "id": "B",
        "text": "Radical behaviorism",
        "isCorrect": false,
        "explanation": "Radical behaviorism, Researcher 2's view, includes private events rather than excluding them."
      },
      {
        "id": "C",
        "text": "Pragmatism",
        "isCorrect": false,
        "explanation": "Pragmatism is a criterion for judging accounts by their usefulness, not a position on private events."
      },
      {
        "id": "D",
        "text": "Mentalism",
        "isCorrect": false,
        "explanation": "Mentalism explains behavior by appealing to inner mental causes; Researcher 1 is excluding inner events, not invoking them as causes."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Methodological behaviorism draws the boundary of science at public observability, leaving private events aside as unstudiable even if they exist. Radical behaviorism differs precisely here, admitting private events as natural behavior, while mentalism goes the other way and makes inner events the causes of behavior.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Methodological behaviorism. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Methodological behaviorism",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Methodological behaviorism",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Methodological behaviorism"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-013",
    "certification": "BCaBA",
    "question": "Which statement best expresses determinism as an assumption of behavior analysis?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Every behavior has identifiable causes, and the universe operates in a lawful, orderly way",
        "isCorrect": true,
        "explanation": "Determinism holds that events, including behavior, occur lawfully as a result of other events."
      },
      {
        "id": "B",
        "text": "Behavior is determined by free will, so causes cannot be studied",
        "isCorrect": false,
        "explanation": "Determinism is the opposite of treating behavior as uncaused or beyond study."
      },
      {
        "id": "C",
        "text": "If we cannot find a cause for a behavior, the behavior must be random",
        "isCorrect": false,
        "explanation": "A determinist treats an unknown cause as not yet identified, not as proof of randomness."
      },
      {
        "id": "D",
        "text": "Behavior is caused entirely by genetics",
        "isCorrect": false,
        "explanation": "Determinism does not privilege genetics; environmental variables are causes too."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Determinism assumes the universe is lawful and that behavior occurs as a result of identifiable variables, which is why searching for those variables makes sense. It does not claim genetics alone determines behavior, and failing to find a cause means the cause is unknown, not absent.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Philosophical assumptions — determinism. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Philosophical assumptions — determinism",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Philosophical assumptions — determinism",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Philosophical assumptions — determinism"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-014",
    "certification": "BCaBA",
    "question": "Which philosophical assumption is the BCaBA primarily applying by relying on these records rather than the impression?",
    "scenarioText": "A teacher tells the BCaBA she has a strong feeling that a student is 'just being stubborn' and asks for that to go in the report. The BCaBA instead records observable events: task presented, student pushes materials away, task removed, along with frequencies across sessions.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Empiricism, because knowledge should come from objective observation of events",
        "isCorrect": true,
        "explanation": "Empiricism requires grounding claims in objective, observable evidence rather than intuition or speculation."
      },
      {
        "id": "B",
        "text": "Selectionism, because observation selects which behaviors survive",
        "isCorrect": false,
        "explanation": "Selectionism is about selection by consequences across phylogeny, ontogeny, and culture, not about recording."
      },
      {
        "id": "C",
        "text": "Parsimony, because observable events are simpler than feelings",
        "isCorrect": false,
        "explanation": "Parsimony concerns preferring the simplest adequate explanation, not the source of knowledge itself."
      },
      {
        "id": "D",
        "text": "Pragmatism, because records are more useful in meetings",
        "isCorrect": false,
        "explanation": "Usefulness in a meeting is not what pragmatism means as a criterion of truth here."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Empiricism means basing knowledge on objective observation rather than feelings, intuition, or speculation about inner states. Parsimony would matter later, when choosing among explanations of the observed pattern, and selectionism concerns how behavior is selected by consequences, not how it is measured.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Philosophical assumptions — empiricism. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Philosophical assumptions — empiricism",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Philosophical assumptions — empiricism",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Philosophical assumptions — empiricism"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-015",
    "certification": "BCaBA",
    "question": "Applying parsimony, how should the team proceed?",
    "scenarioText": "A learner begins covering his ears during assemblies. One explanation invokes an unobservable internal disorder that appears only in crowds. Another points to the measurable increase in noise level in assemblies and the fact that ear-covering reduces that noise and has previously led to being taken to a quieter hallway.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Reject the noise explanation because environmental causes are always too simple",
        "isCorrect": false,
        "explanation": "Parsimony favors simple explanations; it does not dismiss them for being simple."
      },
      {
        "id": "B",
        "text": "Treat both explanations as equally supported until the learner can explain himself",
        "isCorrect": false,
        "explanation": "The explanations differ in testability and in reliance on established principles, so they are not on equal footing."
      },
      {
        "id": "C",
        "text": "Rule out the simpler, observable explanation involving noise and consequences before considering more complex unobservable causes",
        "isCorrect": true,
        "explanation": "Parsimony directs scientists to exhaust simple, well-established explanations before invoking complex or unobservable ones."
      },
      {
        "id": "D",
        "text": "Accept the internal disorder because it explains the behavior in one word",
        "isCorrect": false,
        "explanation": "A single label is not a simple explanation if the entity it names cannot be observed or tested."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Parsimony requires ruling out simple explanations based on observable variables and established principles before turning to more complex, unobservable causes. A diagnostic-sounding label only looks simple; because the entity cannot be measured or manipulated, it adds assumptions rather than reducing them. Medical concerns should still be reported to the supervising BCBA and appropriate professionals rather than dismissed.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Philosophical assumptions — parsimony. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Philosophical assumptions — parsimony",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Philosophical assumptions — parsimony",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Philosophical assumptions — parsimony"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-016",
    "certification": "BCaBA",
    "question": "How does pragmatism, as a philosophical assumption of behavior analysis, judge whether an account of behavior is true or valid?",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "By whether most professionals in the field agree with it",
        "isCorrect": false,
        "explanation": "Consensus can be wrong; pragmatism looks to consequences of using the account, not votes."
      },
      {
        "id": "B",
        "text": "By whether it supports successful, effective action on the behavior",
        "isCorrect": true,
        "explanation": "For the pragmatist, an account earns its standing by enabling prediction and effective influence over behavior."
      },
      {
        "id": "C",
        "text": "By whether it matches an unobservable inner reality",
        "isCorrect": false,
        "explanation": "Pragmatism does not measure truth against a hidden inner reality we cannot access."
      },
      {
        "id": "D",
        "text": "By whether it is stated in the simplest possible language",
        "isCorrect": false,
        "explanation": "Simplicity of wording is closer to parsimony, and a simple statement can still be useless."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Pragmatism evaluates statements by how well they work: an analysis is valid to the extent that acting on it lets us predict and influence behavior effectively. Agreement among professionals and simple phrasing do not by themselves show that an account produces successful action.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Philosophical assumptions — pragmatism. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Philosophical assumptions — pragmatism",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Philosophical assumptions — pragmatism",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Philosophical assumptions — pragmatism"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-017",
    "certification": "BCaBA",
    "question": "What kind of replication does the later work best illustrate, and what does it add?",
    "scenarioText": "A procedure that increased independent handwashing for one learner in a clinic is later tried by different staff, with different learners, in a school bathroom, with the materials adapted to that setting. The effect appears again.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Replication within a subject, which establishes a functional relation for one learner",
        "isCorrect": false,
        "explanation": "That term refers to repeating the effect within one participant's design, not to new settings and learners."
      },
      {
        "id": "B",
        "text": "Direct replication, which shows the original result was not a fluke under identical conditions",
        "isCorrect": false,
        "explanation": "Direct replication repeats the study as exactly as possible; here staff, learners, and setting all changed."
      },
      {
        "id": "C",
        "text": "No replication at all, because replication requires everything to stay exactly the same",
        "isCorrect": false,
        "explanation": "Replication comes in direct and systematic forms; exact sameness is required only for the direct kind."
      },
      {
        "id": "D",
        "text": "Systematic replication, which varies conditions and thereby supports generality of the finding",
        "isCorrect": true,
        "explanation": "Deliberately varying people, settings, and materials while reproducing the effect is systematic replication, and it builds generality."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Systematic replication deliberately varies some features of the original work, such as participants, settings, or procedures, and when the effect still appears it extends the generality of the finding. Direct replication, which keeps conditions as identical as possible, instead addresses whether the original result was dependable at all.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Philosophical assumptions — replication. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Philosophical assumptions — replication",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Philosophical assumptions — replication",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Philosophical assumptions — replication"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-018",
    "certification": "BCaBA",
    "question": "How does radical behaviorism treat private events such as thinking, imagining, and feeling pain?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It denies that they exist",
        "isCorrect": false,
        "explanation": "Radical behaviorism explicitly acknowledges private events; denial is a common caricature."
      },
      {
        "id": "B",
        "text": "It treats them as behavior subject to the same principles as public behavior, even though only one person can observe them directly",
        "isCorrect": true,
        "explanation": "Private events are natural events and, for Skinner, largely behavior to be explained by the same environmental history as public behavior."
      },
      {
        "id": "C",
        "text": "It studies them only when a machine can record them",
        "isCorrect": false,
        "explanation": "Direct public observation is not required for an event to be real or to fall within the science."
      },
      {
        "id": "D",
        "text": "It treats them as mental causes that sit outside the natural world",
        "isCorrect": false,
        "explanation": "Placing them outside nature as mental causes is mentalism, which radical behaviorism rejects."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Radical behaviorism includes private events within its subject matter, treating thinking and feeling as behavior governed by the same principles as observable behavior, differing mainly in accessibility. What it rejects is using those events as uncaused mental explanations for other behavior.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Radical behaviorism — private events. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Radical behaviorism — private events",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Radical behaviorism — private events",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Radical behaviorism — private events"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-019",
    "certification": "BCaBA",
    "question": "Which level of selection best accounts for the survival and spread of this practice?",
    "scenarioText": "A residential program keeps a practice in which staff hand over shift notes verbally in a set order. Programs that adopted this practice tended to have fewer errors and kept their funding, so the practice spread to new homes and persisted even as individual staff members came and went.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Respondent conditioning, because the notes became associated with the shift",
        "isCorrect": false,
        "explanation": "No stimulus-response reflex pairing is described."
      },
      {
        "id": "B",
        "text": "Phylogenic selection, because the practice survived over time",
        "isCorrect": false,
        "explanation": "Survival over time is not enough for phylogeny, which requires evolutionary selection across generations of a species."
      },
      {
        "id": "C",
        "text": "Cultural selection, because a group practice persisted through its consequences for the group",
        "isCorrect": true,
        "explanation": "Cultural selection describes practices that survive and spread in a group because of their consequences, outliving individual members."
      },
      {
        "id": "D",
        "text": "Ontogenic selection only, because each staff member learned the routine",
        "isCorrect": false,
        "explanation": "Individuals did learn the routine, but that alone does not explain why the practice spread between homes and outlived staff turnover."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Cultural selection applies when a practice transmitted within a group survives because of the consequences it produces for the group, such as fewer errors and continued funding. Ontogenic selection explains each person's learning but not the persistence of the practice across complete turnover of individuals.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Selectionism — cultural. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Selectionism — cultural",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Selectionism — cultural",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Selectionism — cultural"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-a-020",
    "certification": "BCaBA",
    "question": "Which pairing correctly identifies the level of selection behind each behavior?",
    "scenarioText": "A newborn reflexively blinks at a puff of air. Years later, the same child has learned to ask for help instead of crying, because asking reliably produced assistance while crying did not.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Blinking is cultural; asking for help is ontogenic",
        "isCorrect": false,
        "explanation": "A reflexive blink is not a transmitted group practice, so cultural selection does not fit."
      },
      {
        "id": "B",
        "text": "Blinking is ontogenic; asking for help is phylogenic",
        "isCorrect": false,
        "explanation": "This reverses the two levels."
      },
      {
        "id": "C",
        "text": "Both are phylogenic, because both occur in the same species",
        "isCorrect": false,
        "explanation": "Asking was shaped by consequences within one lifetime, so it is not a species-level product."
      },
      {
        "id": "D",
        "text": "Blinking is phylogenic; asking for help is ontogenic",
        "isCorrect": true,
        "explanation": "Reflexes reflect selection across the species' evolutionary history, while asking was selected by consequences during the individual's lifetime."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Phylogenic selection operates across generations and produces species-typical behavior such as reflexes, whereas ontogenic selection operates within one lifetime as consequences select among an individual's behaviors. Cultural selection involves practices transmitted within a group, which describes neither example here.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations: Selectionism — phylogenic and ontogenic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain A — Behaviorism and Philosophical Foundations",
    "category": "A — Behaviorism and Philosophical Foundations",
    "subCategory": "Selectionism — phylogenic and ontogenic",
    "keywords": [
      "A — Behaviorism and Philosophical Foundations",
      "Selectionism — phylogenic and ontogenic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain A",
      "Selectionism — phylogenic and ontogenic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-001",
    "certification": "BCaBA",
    "question": "Which pairing best fits these patterns?",
    "scenarioText": "A learner rocks in his chair when he is entirely alone, and rocking persists at the same rate whether or not anyone reacts to it. The same learner also calls out, but calling out happens almost only when staff are nearby and respond.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Neither can be reinforced, because no tokens are involved",
        "isCorrect": false,
        "explanation": "Reinforcement does not require programmed tokens; sensory and social consequences reinforce behavior constantly."
      },
      {
        "id": "B",
        "text": "Both are socially mediated, because staff work in the building",
        "isCorrect": false,
        "explanation": "Mere presence of staff somewhere in the building does not mediate a consequence for rocking done alone."
      },
      {
        "id": "C",
        "text": "Rocking is likely maintained by automatic reinforcement; calling out is likely socially mediated",
        "isCorrect": true,
        "explanation": "Rocking produces its own sensory consequence without anyone's mediation, while calling out depends on other people responding."
      },
      {
        "id": "D",
        "text": "Rocking is socially mediated and calling out is automatic",
        "isCorrect": false,
        "explanation": "This reverses the evidence: calling out tracks staff responses, rocking does not."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Automatic reinforcement occurs when the behavior itself produces the reinforcing consequence, with no one else delivering it, which fits rocking that persists unchanged when the learner is alone. Calling out that tracks the presence and responses of staff points to socially mediated reinforcement, and the BCaBA would report these patterns to the supervising BCBA rather than settling the function alone.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Automatic and socially mediated reinforcement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Automatic and socially mediated reinforcement",
    "keywords": [
      "B — Concepts and Principles",
      "Automatic and socially mediated reinforcement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Automatic and socially mediated reinforcement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-002",
    "certification": "BCaBA",
    "question": "Which concept is this high-probability request sequence usually explained by?",
    "scenarioText": "Before asking a learner to start a difficult worksheet, staff give several quick, easy requests that the learner almost always follows, praising each one. Compliance with the difficult request then becomes more likely than when it is presented cold.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Negative reinforcement, because easy requests remove the worksheet",
        "isCorrect": false,
        "explanation": "The worksheet is still presented, so easy requests are not reinforced by its removal."
      },
      {
        "id": "B",
        "text": "Behavioral momentum, because a high rate of reinforcement for complying makes complying more resistant to disruption when a harder request appears",
        "isCorrect": true,
        "explanation": "Behavioral momentum refers to the persistence of behavior in the face of disruption, which grows with the rate of reinforcement in that context; easy reinforced requests build that momentum before the hard one."
      },
      {
        "id": "C",
        "text": "The matching law, because requests are matched to the learner",
        "isCorrect": false,
        "explanation": "Matching describes how behavior allocates across concurrent options in proportion to reinforcement, not persistence through a disruption."
      },
      {
        "id": "D",
        "text": "Respondent conditioning of compliance",
        "isCorrect": false,
        "explanation": "Compliance is operant behavior under antecedent and consequence control, not a reflex elicited by requests."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavioral momentum describes how behavior reinforced at a high rate in a context persists when something disrupts it, much as a moving object resists stopping. A sequence of easy, reinforced requests raises the reinforcement rate for complying, so complying is more likely to carry through the disruption of a difficult request.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Behavioral momentum. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Behavioral momentum",
    "keywords": [
      "B — Concepts and Principles",
      "Behavioral momentum",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Behavioral momentum"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-003",
    "certification": "BCaBA",
    "question": "What has the click become, and through what process?",
    "scenarioText": "A click sound initially means nothing to a learner. For two weeks, staff click immediately before delivering the learner's established reinforcers. Later, clicks delivered alone after correct responses increase those responses, at least for a while.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An unconditioned reinforcer, through maturation",
        "isCorrect": false,
        "explanation": "Unconditioned reinforcers need no learning history, and the click plainly needed one."
      },
      {
        "id": "B",
        "text": "A motivating operation, through deprivation",
        "isCorrect": false,
        "explanation": "The click does not change the value of other consequences, so it is not a motivating operation."
      },
      {
        "id": "C",
        "text": "A conditioned reinforcer, through pairing with established reinforcers",
        "isCorrect": true,
        "explanation": "A neutral stimulus paired with established reinforcers can acquire reinforcing function itself, becoming a conditioned reinforcer."
      },
      {
        "id": "D",
        "text": "A discriminative stimulus, through extinction",
        "isCorrect": false,
        "explanation": "The click follows responses and strengthens them; discriminative stimuli precede responses and signal availability."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Conditioned reinforcers acquire their function through pairing with unconditioned or already established reinforcers, which is also how tokens, praise, and grades come to work. The function can fade if the pairing stops entirely, which is why the scenario's 'at least for a while' matters and why backup reinforcers stay in the plan.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Conditioned reinforcement and pairing. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Conditioned reinforcement and pairing",
    "keywords": [
      "B — Concepts and Principles",
      "Conditioned reinforcement and pairing",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Conditioned reinforcement and pairing"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-004",
    "certification": "BCaBA",
    "question": "In respondent terms, what has the chime become?",
    "scenarioText": "A particular chime always sounds a moment before a learner's favorite snack is served. After many pairings, the chime alone makes the learner salivate and orient toward the kitchen, which it never did before.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A conditioned stimulus that now elicits a conditioned response",
        "isCorrect": true,
        "explanation": "Through pairing with the snack, the formerly neutral chime now elicits salivation and orienting as a conditioned response."
      },
      {
        "id": "B",
        "text": "A discriminative stimulus for salivation",
        "isCorrect": false,
        "explanation": "Discriminative stimuli set the occasion for operants whose reinforcement is available; salivation here is elicited, not emitted for a consequence."
      },
      {
        "id": "C",
        "text": "A conditioned reinforcer for salivation",
        "isCorrect": false,
        "explanation": "A conditioned reinforcer follows behavior and strengthens it; the chime precedes and elicits the response."
      },
      {
        "id": "D",
        "text": "An unconditioned stimulus, because salivation is unlearned",
        "isCorrect": false,
        "explanation": "Salivation to food is unlearned, but the chime only gained its effect through pairing."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "When a neutral stimulus is repeatedly paired with an unconditioned stimulus, it can become a conditioned stimulus that elicits a conditioned response resembling the original reflex. Position and function matter for the distractors: the chime comes before the behavior and elicits it, so it is neither a reinforcer nor a signal that reinforcement is available.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Conditioned stimuli and responses. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Conditioned stimuli and responses",
    "keywords": [
      "B — Concepts and Principles",
      "Conditioned stimuli and responses",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Conditioned stimuli and responses"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-005",
    "certification": "BCaBA",
    "question": "What is the main reason for this sequence?",
    "scenarioText": "A BCBA's teaching plan reinforces every correct response while a new skill is being acquired, then thins to reinforcing only some correct responses once the skill is fluent.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Continuous reinforcement prevents extinction bursts later",
        "isCorrect": false,
        "explanation": "No schedule history guarantees freedom from extinction effects; if anything, continuous reinforcement makes extinction easier to detect."
      },
      {
        "id": "B",
        "text": "Thinning is done mainly to save money on reinforcers",
        "isCorrect": false,
        "explanation": "Cost may matter practically, but the behavioral reason is resistance to extinction and more natural contingencies."
      },
      {
        "id": "C",
        "text": "Intermittent reinforcement builds new behavior fastest, and continuous reinforcement maintains it longest",
        "isCorrect": false,
        "explanation": "This reverses the well-established effects of the two arrangements."
      },
      {
        "id": "D",
        "text": "Continuous reinforcement builds new behavior quickly, while intermittent reinforcement makes established behavior more resistant to extinction",
        "isCorrect": true,
        "explanation": "Reinforcing every response supports rapid acquisition; reinforcing some responses produces behavior that persists longer without reinforcement."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Continuous reinforcement is generally best for establishing new behavior because every response pays off, while intermittent reinforcement produces greater resistance to extinction, since the learner has learned that unreinforced responses do not mean reinforcement has ended. That difference is why teaching plans usually acquire under continuous reinforcement and then thin the schedule.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Continuous and intermittent reinforcement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Continuous and intermittent reinforcement",
    "keywords": [
      "B — Concepts and Principles",
      "Continuous and intermittent reinforcement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Continuous and intermittent reinforcement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-006",
    "certification": "BCaBA",
    "question": "At the concept level, which differential schedule does this arrangement illustrate?",
    "scenarioText": "A student asks for help appropriately, but so often that she rarely attempts work herself. The supervising BCBA's plan delivers help and praise for a request only when at least three minutes have passed since her previous request.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Differential reinforcement of low rates, because reinforcement requires responses to be spaced apart in time",
        "isCorrect": true,
        "explanation": "Reinforcing a response only when enough time has passed since the last one selects for a lower rate of that same behavior."
      },
      {
        "id": "B",
        "text": "Differential reinforcement of high rates, because requesting is frequent",
        "isCorrect": false,
        "explanation": "High-rate schedules reinforce fast responding; this plan does the opposite."
      },
      {
        "id": "C",
        "text": "Differential reinforcement of other behavior, because help is delivered for not requesting",
        "isCorrect": false,
        "explanation": "Other-behavior arrangements reinforce the absence of the target behavior for an interval, whereas here the request itself still earns help when it is spaced out."
      },
      {
        "id": "D",
        "text": "Differential reinforcement of incompatible behavior, because waiting is incompatible with requesting",
        "isCorrect": false,
        "explanation": "Incompatible-behavior arrangements reinforce a specified behavior that cannot occur at the same time; no such behavior is named."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Differential reinforcement of low rates keeps reinforcing the target behavior itself, but only when responses are spaced far enough apart, which suits behavior that is appropriate in form but too frequent. That distinguishes it from reinforcing the behavior's absence or reinforcing a named incompatible alternative.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Differential schedules. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Differential schedules",
    "keywords": [
      "B — Concepts and Principles",
      "Differential schedules",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Differential schedules"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-007",
    "certification": "BCaBA",
    "question": "How should the BCaBA interpret the initial increase, and what should the BCaBA do?",
    "scenarioText": "A supervising BCBA's plan stops delivering attention for a learner's shouting, which attention had maintained, while teaching a replacement request. In the first two sessions shouting becomes louder and more frequent than baseline, and the learner also stomps, which he had not done before. Shouting then declines steadily.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The plan has failed, so the BCaBA should abandon it and design a new one independently",
        "isCorrect": false,
        "explanation": "A temporary worsening is expected under extinction and does not show failure; redesigning plans independently is outside the BCaBA's scope."
      },
      {
        "id": "B",
        "text": "It is spontaneous recovery, so attention should be restored immediately",
        "isCorrect": false,
        "explanation": "Spontaneous recovery is the reappearance of extinguished behavior after a break, not an increase at the start of extinction."
      },
      {
        "id": "C",
        "text": "It is an extinction burst, a predictable temporary increase in frequency, intensity, and variability; the BCaBA should implement the plan as written, keep everyone safe, and report the data promptly to the supervising BCBA",
        "isCorrect": true,
        "explanation": "Extinction commonly produces a burst of more frequent, intense, and varied responding before decline, and the BCaBA's role is safe implementation plus prompt reporting."
      },
      {
        "id": "D",
        "text": "It proves shouting was maintained by automatic reinforcement",
        "isCorrect": false,
        "explanation": "A burst when attention is withheld actually supports attention as the maintaining reinforcer, not automatic reinforcement."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "An extinction burst is the temporary increase in the frequency, intensity, and variability of behavior when its reinforcer is first withheld, and giving in during the burst would reinforce the louder, more intense form. The BCaBA implements the BCBA-designed plan safely and reports the data, rather than abandoning or redesigning the intervention independently.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Extinction burst. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Extinction burst",
    "keywords": [
      "B — Concepts and Principles",
      "Extinction burst",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Extinction burst"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-008",
    "certification": "BCaBA",
    "question": "Which principle best describes this allocation of behavior?",
    "scenarioText": "During free time a learner can play at either of two stations. Over a week, station A delivers about three times as much reinforcement, in points and peer attention, as station B, and the learner spends roughly three-quarters of free time at A and one-quarter at B.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The matching law, because behavior is allocated across concurrent options in proportion to the reinforcement each option provides",
        "isCorrect": true,
        "explanation": "Matching describes the proportional relation between relative rates of behavior and relative rates of reinforcement across concurrent schedules."
      },
      {
        "id": "B",
        "text": "Stimulus generalization between the stations",
        "isCorrect": false,
        "explanation": "Generalization would mean similar responding to similar stimuli, not proportional allocation."
      },
      {
        "id": "C",
        "text": "Behavioral momentum, because the learner persists at station A",
        "isCorrect": false,
        "explanation": "Momentum concerns persistence through disruption, not how time divides between options."
      },
      {
        "id": "D",
        "text": "Extinction, because station B is visited less",
        "isCorrect": false,
        "explanation": "Station B still delivers reinforcement and still gets visits, so nothing has been extinguished."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "The matching law states that, given concurrent options, organisms allocate behavior roughly in proportion to the reinforcement obtained from each option. Practically, it predicts that problem behavior will keep a share of the day as long as it keeps earning a share of the reinforcement, which is useful information for the BCaBA to bring to the supervising BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Matching law. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Matching law",
    "keywords": [
      "B — Concepts and Principles",
      "Matching law",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Matching law"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-009",
    "certification": "BCaBA",
    "question": "How is the large lunch best classified in relation to cookie reinforcement?",
    "scenarioText": "Right after a large lunch with dessert, a learner who normally works hard for small pieces of cookie pushes the cookie away and stops requesting snacks for the next hour.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An abolishing operation that decreased the value of cookies and abated snack-seeking behavior",
        "isCorrect": true,
        "explanation": "Satiation from lunch reduced how effective cookies are as reinforcers and reduced behavior that has obtained snacks, which is an abolishing operation."
      },
      {
        "id": "B",
        "text": "An S-delta for requesting",
        "isCorrect": false,
        "explanation": "An S-delta signals nonavailability, but cookies are still available here and simply not wanted."
      },
      {
        "id": "C",
        "text": "Extinction of requesting",
        "isCorrect": false,
        "explanation": "Extinction would mean requests stopped producing cookies; here the learner refuses cookies that are offered."
      },
      {
        "id": "D",
        "text": "An establishing operation for cookies",
        "isCorrect": false,
        "explanation": "Establishing operations increase value and evoke behavior; the lunch did the opposite."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "An abolishing operation decreases the reinforcing effectiveness of a consequence and abates behavior that has produced it, and satiation is the common example. Availability has not changed, which rules out an S-delta and extinction; what changed is the value of the cookie itself.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Motivating operations — abolishing operation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Motivating operations — abolishing operation",
    "keywords": [
      "B — Concepts and Principles",
      "Motivating operations — abolishing operation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Motivating operations — abolishing operation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-010",
    "certification": "BCaBA",
    "question": "Which effects of an establishing operation does this scenario show?",
    "scenarioText": "After a long, hot walk with no water, a learner works eagerly for sips of water that he usually ignores, and he also starts requesting water, pointing at cups, and heading toward the fountain.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A behavior-altering effect only, because value cannot be observed",
        "isCorrect": false,
        "explanation": "Value is inferred from exactly this kind of evidence, such as working for sips that are usually ignored."
      },
      {
        "id": "B",
        "text": "Both a value-altering effect, since water became more effective as a reinforcer, and a behavior-altering effect, since behavior that has produced water increased",
        "isCorrect": true,
        "explanation": "Establishing operations both increase a consequence's reinforcing effectiveness and evoke behavior that has obtained that consequence before."
      },
      {
        "id": "C",
        "text": "Neither, because thirst is a discriminative stimulus",
        "isCorrect": false,
        "explanation": "Thirst does not signal that reinforcement is available; it changes how much water matters."
      },
      {
        "id": "D",
        "text": "Only a value-altering effect, because water became more valuable",
        "isCorrect": false,
        "explanation": "Water did become more valuable, but the increased requesting and approaching are the second, behavior-altering effect."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Motivating operations have two effects: they alter the value of a consequence, and they alter the current frequency of behavior that has produced that consequence. Water deprivation shows both at once, since sips now reinforce work and water-seeking behavior of several forms increases.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Motivating operations — establishing operation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Motivating operations — establishing operation",
    "keywords": [
      "B — Concepts and Principles",
      "Motivating operations — establishing operation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Motivating operations — establishing operation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-011",
    "certification": "BCaBA",
    "question": "What does the screwed-shut compartment illustrate?",
    "scenarioText": "A learner wants to use a tablet, but its battery compartment is screwed shut and the battery is dead. Suddenly a particular small screwdriver, which the learner has never cared about before, becomes something he searches for and requests.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Automatic reinforcement for searching",
        "isCorrect": false,
        "explanation": "Searching is maintained by finding the screwdriver, not by a consequence the searching itself produces."
      },
      {
        "id": "B",
        "text": "A conditioned motivating operation, because blocked access to the tablet established the screwdriver as a reinforcer and evoked behavior to get it",
        "isCorrect": true,
        "explanation": "When access to a reinforcer is blocked, the blocking condition can establish whatever removes the block as a reinforcer; that learned effect makes it a conditioned motivating operation."
      },
      {
        "id": "C",
        "text": "An unconditioned motivating operation, like food deprivation",
        "isCorrect": false,
        "explanation": "Unconditioned motivating operations, such as deprivation and pain, owe their effects to phylogeny, not to a learned relation between screwdrivers and tablets."
      },
      {
        "id": "D",
        "text": "A discriminative stimulus for screwdriver use",
        "isCorrect": false,
        "explanation": "The compartment does not signal that screwdriver behavior will be reinforced; it makes the screwdriver worth having."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Conditioned motivating operations acquire their value-altering effects through learning history, as when blocked access to something wanted establishes the tool that removes the block as a reinforcer. Unconditioned motivating operations such as food deprivation or pain need no such learning, and a discriminative stimulus would signal availability rather than create value.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Motivating operations — unconditioned and conditioned. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Motivating operations — unconditioned and conditioned",
    "keywords": [
      "B — Concepts and Principles",
      "Motivating operations — unconditioned and conditioned",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Motivating operations — unconditioned and conditioned"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-012",
    "certification": "BCaBA",
    "question": "Which process does the subtraction of earned time illustrate?",
    "scenarioText": "Under a BCBA-designed plan, each time a student grabs materials from a peer, one minute is subtracted from the student's earned free-choice time, and grabbing declines over the following weeks.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Negative reinforcement, because something was taken away",
        "isCorrect": false,
        "explanation": "Negative reinforcement increases behavior by removing something aversive; here behavior decreased and something valued was removed."
      },
      {
        "id": "B",
        "text": "Positive punishment, because the staff acted after the behavior",
        "isCorrect": false,
        "explanation": "Acting after behavior is common to all consequences; positive requires a stimulus to be added."
      },
      {
        "id": "C",
        "text": "Negative punishment, because a valued stimulus was removed following the behavior and the behavior decreased",
        "isCorrect": true,
        "explanation": "Removal of a valued stimulus contingent on behavior, with the behavior decreasing, is negative punishment, in this case a response-cost arrangement."
      },
      {
        "id": "D",
        "text": "Extinction, because free-choice time was reduced",
        "isCorrect": false,
        "explanation": "Extinction withholds the consequence that maintained grabbing; subtracting earned time is an added contingency, not simply withholding that reinforcer."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Negative punishment removes a valued stimulus following behavior and thereby decreases it, and response cost, such as losing earned minutes, is a common form. The shared word negative causes most of the confusion: in negative reinforcement the removal strengthens behavior, while here the removal weakens it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Negative punishment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Negative punishment",
    "keywords": [
      "B — Concepts and Principles",
      "Negative punishment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Negative punishment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-013",
    "certification": "BCaBA",
    "question": "Which process best explains the increase in headphone use?",
    "scenarioText": "During noisy assemblies, a learner puts on headphones and the noise she hears drops sharply. Over weeks she reaches for the headphones sooner and more reliably whenever assemblies begin.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Negative reinforcement, because the behavior removed or reduced an aversive stimulus and increased",
        "isCorrect": true,
        "explanation": "Headphone use terminates or reduces the noise, and that escape consequence strengthens the behavior."
      },
      {
        "id": "B",
        "text": "Positive reinforcement, because headphones were added to the environment",
        "isCorrect": false,
        "explanation": "The headphones were already available; the controlling consequence is the reduction of noise, not the addition of a stimulus after the response."
      },
      {
        "id": "C",
        "text": "Extinction, because the noise stopped",
        "isCorrect": false,
        "explanation": "Extinction withholds the reinforcer that maintained a behavior; here the behavior keeps producing relief."
      },
      {
        "id": "D",
        "text": "Positive punishment, because noise is aversive",
        "isCorrect": false,
        "explanation": "Punishment decreases behavior, and headphone use increased."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "In negative reinforcement, behavior increases because it removes, reduces, or postpones an aversive stimulus, and escape from noise is a textbook case. The word negative refers to subtraction of a stimulus, not to anything bad about the procedure, which is why punishment and extinction, both of which reduce behavior, cannot fit an increase.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Negative reinforcement — escape. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Negative reinforcement — escape",
    "keywords": [
      "B — Concepts and Principles",
      "Negative reinforcement — escape",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Negative reinforcement — escape"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-014",
    "certification": "BCaBA",
    "question": "Which classification of the two behaviors is correct?",
    "scenarioText": "A learner salivates when a sour candy touches her tongue. She also raises her hand more often after hand-raising starts reliably producing a turn to answer.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Both are operant, because both happen at school",
        "isCorrect": false,
        "explanation": "Setting does not decide the type of conditioning; the controlling variables do."
      },
      {
        "id": "B",
        "text": "Both are respondent, because a stimulus precedes each one",
        "isCorrect": false,
        "explanation": "Operants also have antecedents, so a preceding stimulus alone does not make behavior respondent."
      },
      {
        "id": "C",
        "text": "Salivation is operant and hand-raising is respondent",
        "isCorrect": false,
        "explanation": "This reverses the two: salivation is elicited, hand-raising is consequence-controlled."
      },
      {
        "id": "D",
        "text": "Salivation is respondent behavior elicited by an antecedent stimulus; hand-raising is operant behavior controlled by its consequences",
        "isCorrect": true,
        "explanation": "The candy elicits salivation reflexively, while hand-raising increased because of what it produced."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Respondent behavior is elicited by antecedent stimuli, as the candy elicits salivation, whereas operant behavior is selected by its consequences, as hand-raising increased when it produced turns to answer. Nearly all operants occur in the presence of antecedents too, so the test is what controls the behavior, not whether a stimulus came first.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Operant and respondent conditioning. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Operant and respondent conditioning",
    "keywords": [
      "B — Concepts and Principles",
      "Operant and respondent conditioning",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Operant and respondent conditioning"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-015",
    "certification": "BCaBA",
    "question": "Which process best describes the decline in pressing?",
    "scenarioText": "A learner's repeated button-pressing on a toy used to produce music every time. The battery dies, pressing no longer produces music, and over several sessions pressing declines to near zero.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Respondent extinction",
        "isCorrect": false,
        "explanation": "Respondent extinction involves a conditioned stimulus presented without the unconditioned stimulus, not an operant losing its reinforcer."
      },
      {
        "id": "B",
        "text": "Operant extinction, because the reinforcer that maintained pressing is no longer delivered",
        "isCorrect": true,
        "explanation": "When a previously reinforced operant no longer produces its reinforcer, the behavior declines through operant extinction."
      },
      {
        "id": "C",
        "text": "Negative punishment",
        "isCorrect": false,
        "explanation": "Nothing valued was taken away contingent on pressing; the music simply stopped following the response."
      },
      {
        "id": "D",
        "text": "Satiation, because the learner heard too much music",
        "isCorrect": false,
        "explanation": "Satiation is a motivating-operation effect from consuming a lot of a reinforcer, and the scenario gives no such history."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Operant extinction is the procedure of withholding the reinforcer that maintained a behavior, and the resulting decline in that behavior. It differs from punishment because no new aversive or loss contingency is imposed; the environment simply stops paying off the response.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Operant extinction. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Operant extinction",
    "keywords": [
      "B — Concepts and Principles",
      "Operant extinction",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Operant extinction"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-016",
    "certification": "BCaBA",
    "question": "Which arrangement meets the definition of positive punishment?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A behavior is followed by a reprimand, and the behavior becomes more frequent",
        "isCorrect": false,
        "explanation": "If the behavior increases, the reprimand functioned as a reinforcer, whatever it was meant to be."
      },
      {
        "id": "B",
        "text": "A behavior is no longer followed by attention, and the behavior decreases",
        "isCorrect": false,
        "explanation": "Withholding the attention that maintained behavior is extinction, not punishment."
      },
      {
        "id": "C",
        "text": "A behavior is followed by the loss of tokens, and the behavior decreases",
        "isCorrect": false,
        "explanation": "Losing tokens is removal of a stimulus, so a decrease would be negative punishment."
      },
      {
        "id": "D",
        "text": "A behavior is followed by an added stimulus, and the behavior decreases in the future",
        "isCorrect": true,
        "explanation": "Positive punishment requires a stimulus added after behavior and a resulting decrease in that behavior."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Punishment, like reinforcement, is defined by its effect: the behavior must decrease, and positive means a stimulus was added. A reprimand that makes behavior more frequent is functioning as reinforcement, while token loss and withheld attention belong to negative punishment and extinction respectively.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Positive punishment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Positive punishment",
    "keywords": [
      "B — Concepts and Principles",
      "Positive punishment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Positive punishment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-017",
    "certification": "BCaBA",
    "question": "Why is the token delivery an example of positive reinforcement?",
    "scenarioText": "When a student finishes a worksheet problem, staff add a token to his board, and over the following days he completes problems at a higher rate than before. The plan was designed by the supervising BCBA.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Because something was removed and the behavior increased",
        "isCorrect": false,
        "explanation": "Removal followed by increase would be negative reinforcement, and here a token was added."
      },
      {
        "id": "B",
        "text": "Because a stimulus was added after the behavior and the behavior increased",
        "isCorrect": true,
        "explanation": "Positive reinforcement is defined by addition of a stimulus following behavior plus an increase in that behavior."
      },
      {
        "id": "C",
        "text": "Because tokens are pleasant and the student smiles",
        "isCorrect": false,
        "explanation": "Pleasantness and smiling do not define reinforcement; the effect on future behavior does."
      },
      {
        "id": "D",
        "text": "Because the staff intended to encourage the student",
        "isCorrect": false,
        "explanation": "Intentions do not determine function; a well-meant consequence that does not increase behavior is not reinforcement."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Reinforcement is defined functionally, by the increase in behavior, and positive refers only to a stimulus being added. Pleasantness, smiles, and good intentions are common-sense clues, but none of them substitutes for showing that problem completion actually increased.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Positive reinforcement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Positive reinforcement",
    "keywords": [
      "B — Concepts and Principles",
      "Positive reinforcement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Positive reinforcement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-018",
    "certification": "BCaBA",
    "question": "Which process accounts for the loss of salivation to the chime?",
    "scenarioText": "A chime that used to precede snack time, and that had come to elicit salivation, is now played many times a day with no snack following it. Gradually the chime stops eliciting salivation.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Operant extinction, because salivation was not reinforced",
        "isCorrect": false,
        "explanation": "Salivation was elicited, not emitted for reinforcement, so withholding reinforcement is the wrong frame."
      },
      {
        "id": "B",
        "text": "Negative punishment of salivation",
        "isCorrect": false,
        "explanation": "Nothing valued was removed contingent on salivation."
      },
      {
        "id": "C",
        "text": "Respondent extinction, because the conditioned stimulus was repeatedly presented without the unconditioned stimulus",
        "isCorrect": true,
        "explanation": "Presenting a conditioned stimulus repeatedly without the unconditioned stimulus weakens the conditioned response, which is respondent extinction."
      },
      {
        "id": "D",
        "text": "Habituation to the snack",
        "isCorrect": false,
        "explanation": "The snack is absent in this phase, so repeated exposure to the snack cannot explain the change."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Respondent extinction occurs when a conditioned stimulus is presented repeatedly without the unconditioned stimulus it was paired with, and the conditioned response weakens. The parallel with operant extinction is only loose, because here no behavior was earning a reinforcer that someone then withheld.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Respondent extinction. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Respondent extinction",
    "keywords": [
      "B — Concepts and Principles",
      "Respondent extinction",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Respondent extinction"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-019",
    "certification": "BCaBA",
    "question": "Why do these physically different behaviors belong to one response class?",
    "scenarioText": "To get a break, a learner sometimes hands over a break card, sometimes says 'break,' and sometimes pushes his chair back and stands by the door. All three reliably produce a break, and when one form stops working, the others increase.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Because staff listed them on the same data sheet",
        "isCorrect": false,
        "explanation": "Documentation choices follow the analysis; they do not create the class."
      },
      {
        "id": "B",
        "text": "Because they occur in the same room",
        "isCorrect": false,
        "explanation": "Sharing a setting does not group behaviors into a class in any useful analytic sense."
      },
      {
        "id": "C",
        "text": "Because they share the same function, producing a break",
        "isCorrect": true,
        "explanation": "A response class groups responses by their common effect on the environment, here obtaining a break."
      },
      {
        "id": "D",
        "text": "Because they look alike topographically",
        "isCorrect": false,
        "explanation": "Handing a card, speaking, and standing by a door do not resemble each other in form."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Response classes are defined by function, the common consequence the responses produce, rather than by what the responses look like. That is why blocking one member of the class often increases the others, and why teaching a safer member, such as the card, can replace a disruptive one.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Response classes. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Response classes",
    "keywords": [
      "B — Concepts and Principles",
      "Response classes",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Response classes"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-020",
    "certification": "BCaBA",
    "question": "Which process best describes these untaught forms?",
    "scenarioText": "A learner is taught to say 'help, please' when a jar will not open. Later, without direct teaching, he also holds the jar out to an adult, taps the lid and looks up, and says 'open it?' in the same situation.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Stimulus generalization, because the jar is present",
        "isCorrect": false,
        "explanation": "The situation is essentially the same; what varied is the form of the behavior."
      },
      {
        "id": "B",
        "text": "Extinction-induced variability only",
        "isCorrect": false,
        "explanation": "Nothing suggests the taught request stopped being reinforced, so extinction is not the occasion for the new forms."
      },
      {
        "id": "C",
        "text": "Rule-governed behavior",
        "isCorrect": false,
        "explanation": "No verbal rule is described as controlling these responses."
      },
      {
        "id": "D",
        "text": "Response generalization, because new response forms appear that serve the same function",
        "isCorrect": true,
        "explanation": "Untaught responses that resemble the taught one in function, and appear in its place, illustrate response generalization."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Response generalization is the appearance of untaught response forms that are functionally similar to a taught response, while stimulus generalization keeps the response the same and varies the stimuli. Holding out the jar and saying 'open it?' are new ways of getting help in the same situation, which places them on the response side.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Response generalization. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Response generalization",
    "keywords": [
      "B — Concepts and Principles",
      "Response generalization",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Response generalization"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-021",
    "certification": "BCaBA",
    "question": "Which analysis of the two staff members' behavior is correct?",
    "scenarioText": "A new staff member who has never been near a particular learner's biting follows the written safety plan exactly, keeping materials between herself and the learner because the plan says bites follow close face-to-face demands. A veteran colleague keeps the same distance, but learned to do so after being bitten twice early in his career.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The new staff member's behavior is rule-governed, controlled by the verbal description of the contingency, while the veteran's was shaped by direct contact with the contingency itself",
        "isCorrect": true,
        "explanation": "Rule-governed behavior is controlled by a verbal statement of a contingency, whereas contingency-shaped behavior comes from experiencing the consequences directly."
      },
      {
        "id": "B",
        "text": "The new staff member's behavior is contingency-shaped and the veteran's is rule-governed",
        "isCorrect": false,
        "explanation": "This reverses the histories the scenario gives."
      },
      {
        "id": "C",
        "text": "Neither counts as operant behavior, because safety is involved",
        "isCorrect": false,
        "explanation": "Both are operants maintained by consequences, including social consequences for following the plan."
      },
      {
        "id": "D",
        "text": "Both are contingency-shaped, because both avoid bites",
        "isCorrect": false,
        "explanation": "Avoiding the same outcome does not mean the behavior was acquired the same way."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Rules let people benefit from contingencies they have never contacted, which is why written safety plans matter, while contingency-shaped behavior reflects direct experience of consequences. Rule-governed behavior can also be insensitive when contingencies change, one reason the BCaBA reports mismatches between a plan and what the data show to the supervising BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Rule-governed and contingency-shaped behavior. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Rule-governed and contingency-shaped behavior",
    "keywords": [
      "B — Concepts and Principles",
      "Rule-governed and contingency-shaped behavior",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Rule-governed and contingency-shaped behavior"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-022",
    "certification": "BCaBA",
    "question": "Which schedule is operating, and what is the pattern called?",
    "scenarioText": "In a BCBA-designed program, a token becomes available ten minutes after the previous token, and the student earns it for the first worksheet problem she completes once those ten minutes have elapsed. Problems completed earlier earn nothing. Her work rate is low right after a token and climbs steadily as the ten minutes run out.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Differential reinforcement of low rates",
        "isCorrect": false,
        "explanation": "Differential reinforcement of low rates reinforces spacing responses apart, which is not the contingency described."
      },
      {
        "id": "B",
        "text": "Fixed interval, with a scalloped pattern of responding",
        "isCorrect": true,
        "explanation": "Reinforcement becomes available after a fixed time and requires one response, producing slow responding early and faster responding as the time approaches: the fixed-interval scallop."
      },
      {
        "id": "C",
        "text": "Fixed ratio, with a break-and-run pattern",
        "isCorrect": false,
        "explanation": "Break-and-run belongs to fixed ratio schedules, where a count of responses is required."
      },
      {
        "id": "D",
        "text": "Variable interval, with a steady moderate rate",
        "isCorrect": false,
        "explanation": "Variable interval times would be unpredictable, which removes the reason to wait and then speed up."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Under a fixed interval schedule, the first response after a set time has elapsed earns reinforcement, so responding early in the interval cannot pay off and learners tend to wait, then accelerate as the time approaches. That scallop is a product of the schedule, not of laziness, which is worth reporting to the supervising BCBA before anyone blames the student.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Schedules of reinforcement — fixed interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Schedules of reinforcement — fixed interval",
    "keywords": [
      "B — Concepts and Principles",
      "Schedules of reinforcement — fixed interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Schedules of reinforcement — fixed interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-023",
    "certification": "BCaBA",
    "question": "Which schedule is in effect?",
    "scenarioText": "A student earns a sticker after every five math problems completed, no matter how long the five problems take. She typically pauses briefly after each sticker, then works at a high, steady rate until the next one.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Fixed ratio 5",
        "isCorrect": true,
        "explanation": "Reinforcement after a fixed number of responses is a fixed ratio schedule, and the post-reinforcement pause followed by high-rate responding is its signature pattern."
      },
      {
        "id": "B",
        "text": "Continuous reinforcement",
        "isCorrect": false,
        "explanation": "Continuous reinforcement would deliver a sticker for every problem."
      },
      {
        "id": "C",
        "text": "Variable ratio 5",
        "isCorrect": false,
        "explanation": "A variable ratio would vary the number required around an average rather than holding it at five."
      },
      {
        "id": "D",
        "text": "Fixed interval 5",
        "isCorrect": false,
        "explanation": "Interval schedules make reinforcement available after time passes; here the count of problems, not time, controls delivery."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Ratio schedules base reinforcement on the number of responses, and a fixed ratio keeps that number constant, here five problems per sticker. The brief pause after reinforcement followed by a high run rate is the characteristic fixed-ratio pattern, quite different from the time-based patterns interval schedules produce.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Schedules of reinforcement — fixed ratio. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Schedules of reinforcement — fixed ratio",
    "keywords": [
      "B — Concepts and Principles",
      "Schedules of reinforcement — fixed ratio",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Schedules of reinforcement — fixed ratio"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-024",
    "certification": "BCaBA",
    "question": "Which schedule best describes the supervisor's praise?",
    "scenarioText": "A supervisor's praise for staff engagement works on a timer that varies unpredictably, averaging twenty minutes. When the timer ends, the supervisor praises the first instance of a staff member engaging with a learner, and a new, unpredictable interval begins. Engagement stays at a moderate, fairly steady level all day.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Variable interval, averaging twenty minutes",
        "isCorrect": true,
        "explanation": "Reinforcement for the first response after an unpredictable time averaging twenty minutes is a variable interval schedule, which typically sustains moderate, steady responding."
      },
      {
        "id": "B",
        "text": "Variable ratio 20",
        "isCorrect": false,
        "explanation": "Ratio schedules count responses; praise here depends on time elapsing and then on one instance of engagement."
      },
      {
        "id": "C",
        "text": "Fixed interval 20 minutes",
        "isCorrect": false,
        "explanation": "A fixed interval would make the times predictable and produce scalloping around the known time."
      },
      {
        "id": "D",
        "text": "Continuous reinforcement",
        "isCorrect": false,
        "explanation": "Continuous reinforcement would praise every instance of engagement."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Variable interval schedules make reinforcement available after unpredictable times around an average, so there is no safe moment to stop responding and no known moment to rush toward. The result is the moderate, steady rate seen here, in contrast to fixed-interval scalloping.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Schedules of reinforcement — variable interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Schedules of reinforcement — variable interval",
    "keywords": [
      "B — Concepts and Principles",
      "Schedules of reinforcement — variable interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Schedules of reinforcement — variable interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-025",
    "certification": "BCaBA",
    "question": "Which schedule and pattern does this describe?",
    "scenarioText": "A learner presses a button on a game that pays out points after an unpredictable number of presses, averaging about ten presses per payout. Pressing stays at a high, steady rate with almost no pausing after payouts.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Fixed interval, producing a scallop",
        "isCorrect": false,
        "explanation": "Fixed interval scallops involve waiting for time to pass, which plays no role here."
      },
      {
        "id": "B",
        "text": "Variable ratio, producing a high steady rate with little pausing",
        "isCorrect": true,
        "explanation": "An unpredictable response requirement averaging ten is a variable ratio, famous for high, steady responding because any press might pay off."
      },
      {
        "id": "C",
        "text": "Fixed ratio, producing a pause after each payout",
        "isCorrect": false,
        "explanation": "A fixed requirement would be predictable and would typically produce post-reinforcement pauses."
      },
      {
        "id": "D",
        "text": "Variable interval, producing a moderate steady rate",
        "isCorrect": false,
        "explanation": "Interval schedules depend on time elapsing, and here payouts depend on presses."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Variable ratio schedules reinforce after an unpredictable number of responses around an average, so faster responding always means faster reinforcement and no press is known to be safe to skip. That is why they generate high, steady rates with little pausing, unlike the pause-and-run of fixed ratios.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Schedules of reinforcement — variable ratio. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Schedules of reinforcement — variable ratio",
    "keywords": [
      "B — Concepts and Principles",
      "Schedules of reinforcement — variable ratio",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Schedules of reinforcement — variable ratio"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-026",
    "certification": "BCaBA",
    "question": "Which phenomenon best explains the reappearance?",
    "scenarioText": "A learner's calling out was extinguished in October and stayed at zero for weeks. After the winter break, on the first day back, calling out reappears at a moderate rate even though attention still does not follow it, and it fades again within two days.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An extinction burst",
        "isCorrect": false,
        "explanation": "Bursts occur when extinction begins, not after weeks at zero followed by a break."
      },
      {
        "id": "B",
        "text": "Spontaneous recovery of the extinguished behavior after time away from the setting",
        "isCorrect": true,
        "explanation": "Extinguished behavior commonly reappears after a period of time, usually weaker than before, and declines again if extinction continues."
      },
      {
        "id": "C",
        "text": "Positive reinforcement of calling out during the break",
        "isCorrect": false,
        "explanation": "The scenario says attention still does not follow calling out, and nothing suggests it was reinforced over the break."
      },
      {
        "id": "D",
        "text": "A failure showing extinction never actually occurred",
        "isCorrect": false,
        "explanation": "Recovery is a normal feature of extinction and does not mean the earlier extinction was unreal."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Spontaneous recovery is the reappearance of previously extinguished behavior after time has passed, typically at a lower level, and it fades again when the reinforcer continues to be withheld. Treating it as proof that extinction failed leads teams to abandon procedures that were actually working as the principles predict.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Spontaneous recovery. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Spontaneous recovery",
    "keywords": [
      "B — Concepts and Principles",
      "Spontaneous recovery",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Spontaneous recovery"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-027",
    "certification": "BCaBA",
    "question": "What have the photographs, cartoon, and printed words come to form for this learner?",
    "scenarioText": "A learner responds 'dog' to photographs of many different dogs, a cartoon dog, and the word dog printed in several fonts, but not to cats or to the word cat.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A chain of behaviors",
        "isCorrect": false,
        "explanation": "A chain is a sequence of responses, not a set of equivalent stimuli."
      },
      {
        "id": "B",
        "text": "A stimulus class, since physically different stimuli now evoke the same response",
        "isCorrect": true,
        "explanation": "A stimulus class is a set of stimuli that share a common effect on behavior despite differing physically."
      },
      {
        "id": "C",
        "text": "A motivating operation",
        "isCorrect": false,
        "explanation": "These stimuli do not change the value of any consequence."
      },
      {
        "id": "D",
        "text": "A response class",
        "isCorrect": false,
        "explanation": "Response classes group behaviors; here the behavior is one response and the stimuli are what vary."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "A stimulus class is a group of physically different stimuli that have come to control the same response, whether through shared features or through learned equivalence. The learner's single response to photos, cartoons, and print shows the stimuli functioning as a class, while the absence of responding to cats shows the class has boundaries.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Stimulus classes. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Stimulus classes",
    "keywords": [
      "B — Concepts and Principles",
      "Stimulus classes",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Stimulus classes"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-028",
    "certification": "BCaBA",
    "question": "Which analysis of this pattern is correct?",
    "scenarioText": "A learner requests the tablet when a particular staff member who honors requests is present, and almost never requests it when a different staff member who never honors tablet requests is on duty.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The second staff member is a punisher for requesting",
        "isCorrect": false,
        "explanation": "No aversive or loss consequence follows requesting in her presence; requests simply do not pay off."
      },
      {
        "id": "B",
        "text": "The learner has lost the ability to request",
        "isCorrect": false,
        "explanation": "The learner requests readily with the other staff member, so the repertoire is intact and the difference is stimulus control."
      },
      {
        "id": "C",
        "text": "Both staff members are discriminative stimuli, because both are present before requests",
        "isCorrect": false,
        "explanation": "Presence before behavior is not enough; the functions differ because the reinforcement histories differ."
      },
      {
        "id": "D",
        "text": "The second staff member functions as an S-delta for tablet requests, and requesting under these conditions is a discriminated operant",
        "isCorrect": true,
        "explanation": "An S-delta is a stimulus in whose presence the response has not been reinforced, and an operant under such antecedent control is a discriminated operant."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "An S-delta signals that reinforcement is not available for a response, based on a history of nonreinforcement in its presence, and behavior that occurs under such antecedent control is a discriminated operant. The pattern shows precise discrimination rather than a lost skill, a distinction that changes what the team should teach next.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Stimulus control — S-delta and discriminated operant. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Stimulus control — S-delta and discriminated operant",
    "keywords": [
      "B — Concepts and Principles",
      "Stimulus control — S-delta and discriminated operant",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Stimulus control — S-delta and discriminated operant"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-029",
    "certification": "BCaBA",
    "question": "What is the green sign, in stimulus-control terms?",
    "scenarioText": "When the green 'open' sign is showing on the classroom store, handing over tokens buys items. A learner now approaches with tokens mainly when the green sign is showing.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An unconditioned stimulus eliciting approach",
        "isCorrect": false,
        "explanation": "Approach was learned through reinforcement, not elicited reflexively."
      },
      {
        "id": "B",
        "text": "A conditioned reinforcer for approaching",
        "isCorrect": false,
        "explanation": "Reinforcers follow behavior; the sign precedes approaching and signals availability."
      },
      {
        "id": "C",
        "text": "A motivating operation that makes items valuable",
        "isCorrect": false,
        "explanation": "The sign does not change how much the learner wants the items; it signals whether exchange will work."
      },
      {
        "id": "D",
        "text": "A discriminative stimulus signaling that reinforcement is available for token exchange",
        "isCorrect": true,
        "explanation": "A discriminative stimulus is an antecedent in whose presence a response has been reinforced and in whose absence it has not, so it now evokes the response."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A discriminative stimulus gains its function from a history in which a response was reinforced in its presence and not in its absence, so it comes to evoke that response. It does not make the reinforcer more valuable, which is the work of a motivating operation, and it precedes rather than follows the behavior.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Stimulus control — discriminative stimulus. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Stimulus control — discriminative stimulus",
    "keywords": [
      "B — Concepts and Principles",
      "Stimulus control — discriminative stimulus",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Stimulus control — discriminative stimulus"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-030",
    "certification": "BCaBA",
    "question": "Which process does this performance show?",
    "scenarioText": "A learner taught to hand her card to one bus driver on one bus later hands the card to different drivers on different buses, without additional teaching.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Discrimination, because the buses differ",
        "isCorrect": false,
        "explanation": "Discrimination would mean responding differently to different drivers, the opposite of what happened."
      },
      {
        "id": "B",
        "text": "Response generalization",
        "isCorrect": false,
        "explanation": "Response generalization involves new forms of behavior; the card-handing itself has not changed."
      },
      {
        "id": "C",
        "text": "Spontaneous recovery",
        "isCorrect": false,
        "explanation": "Spontaneous recovery concerns extinguished behavior returning after time."
      },
      {
        "id": "D",
        "text": "Stimulus generalization, because the same response occurs to stimuli that resemble the teaching stimuli",
        "isCorrect": true,
        "explanation": "The response stays the same while the drivers and buses vary, which is generalization across stimuli."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Stimulus generalization occurs when a response learned in the presence of one stimulus also occurs to similar stimuli, here new drivers and buses. It is the hoped-for outcome in much teaching, though the team still needs discrimination where responding to look-alike stimuli would be unsafe or wrong.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Stimulus generalization. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Stimulus generalization",
    "keywords": [
      "B — Concepts and Principles",
      "Stimulus generalization",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Stimulus generalization"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-031",
    "certification": "BCaBA",
    "question": "A bright flash of light makes a learner blink the first time it happens, with no learning history involved. In respondent terms, what are the flash and the blink?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Discriminative stimulus and discriminated operant",
        "isCorrect": false,
        "explanation": "Discriminative stimuli signal that reinforcement is available for an operant; the blink is reflexive, not an operant."
      },
      {
        "id": "B",
        "text": "Motivating operation and operant response",
        "isCorrect": false,
        "explanation": "Motivating operations alter the value of consequences and evoke operants, which does not describe a reflex."
      },
      {
        "id": "C",
        "text": "Unconditioned stimulus and unconditioned response",
        "isCorrect": true,
        "explanation": "A stimulus that elicits a response without prior conditioning is unconditioned, as is the reflexive response it elicits."
      },
      {
        "id": "D",
        "text": "Conditioned stimulus and conditioned response",
        "isCorrect": false,
        "explanation": "Conditioned stimuli acquire their function through pairing, and no learning history is involved here."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "An unconditioned stimulus elicits an unconditioned response on the basis of phylogenic history, with no pairing or training required. Calling the flash discriminative or motivating would wrongly treat a reflex as an operant under antecedent control of a different kind.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Unconditioned stimuli and responses. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Unconditioned stimuli and responses",
    "keywords": [
      "B — Concepts and Principles",
      "Unconditioned stimuli and responses",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Unconditioned stimuli and responses"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-032",
    "certification": "BCaBA",
    "question": "Which verbal operant is the learner's response?",
    "scenarioText": "A staff member says 'banana,' and the learner immediately says 'banana,' matching the sounds in the same order. No banana is present.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "A tact of a banana",
        "isCorrect": false,
        "explanation": "No banana is present to evoke a tact."
      },
      {
        "id": "B",
        "text": "An intraverbal answer",
        "isCorrect": false,
        "explanation": "Intraverbals lack point-to-point correspondence with the evoking verbal stimulus, as when 'fruit' evokes 'banana.'"
      },
      {
        "id": "C",
        "text": "A mand for a banana",
        "isCorrect": false,
        "explanation": "Nothing indicates deprivation or that a banana follows the response."
      },
      {
        "id": "D",
        "text": "An echoic, because it repeats a verbal model with point-to-point correspondence",
        "isCorrect": true,
        "explanation": "Echoics are controlled by a verbal stimulus and match it in form, sound by sound."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "An echoic is verbal behavior controlled by a verbal model that it matches with point-to-point correspondence, which is what repeating 'banana' shows. The absence of a banana rules out a tact, and exact matching is what separates echoics from intraverbals.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Verbal behavior — echoic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Verbal behavior — echoic",
    "keywords": [
      "B — Concepts and Principles",
      "Verbal behavior — echoic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Verbal behavior — echoic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-033",
    "certification": "BCaBA",
    "question": "Which verbal operant is the learner's answer?",
    "scenarioText": "A teacher asks, 'What do you sleep in at night?' and the learner answers 'a bed,' although no bed is visible and the answer shares no sounds in order with the question.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A mand for a bed",
        "isCorrect": false,
        "explanation": "The learner is answering, not requesting a bed under deprivation."
      },
      {
        "id": "B",
        "text": "A tact",
        "isCorrect": false,
        "explanation": "No bed is present to be tacted."
      },
      {
        "id": "C",
        "text": "An intraverbal, because verbal behavior evoked verbal behavior without point-to-point correspondence",
        "isCorrect": true,
        "explanation": "Intraverbals are verbal responses controlled by other verbal stimuli, such as questions, without matching them in form."
      },
      {
        "id": "D",
        "text": "An echoic",
        "isCorrect": false,
        "explanation": "The answer does not repeat the question's sounds, so it is not an echoic."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Intraverbal behavior covers much of conversation: questions, associations, and fill-ins where words evoke other words that they do not resemble. The missing bed rules out a tact, and the lack of point-to-point correspondence with the question rules out an echoic.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Verbal behavior — intraverbal. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Verbal behavior — intraverbal",
    "keywords": [
      "B — Concepts and Principles",
      "Verbal behavior — intraverbal",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Verbal behavior — intraverbal"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-034",
    "certification": "BCaBA",
    "question": "How is the learner's performance best classified?",
    "scenarioText": "A staff member says 'put the cup in the sink,' and the learner, without saying anything, picks up the cup and places it in the sink.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A tact of the cup",
        "isCorrect": false,
        "explanation": "The learner did not name the cup."
      },
      {
        "id": "B",
        "text": "An intraverbal, because language was involved",
        "isCorrect": false,
        "explanation": "Intraverbals are verbal responses; the learner produced no verbal behavior."
      },
      {
        "id": "C",
        "text": "Listener behavior, because the learner responded nonverbally to someone else's verbal behavior",
        "isCorrect": true,
        "explanation": "Listener behavior is behavior under the control of a speaker's verbal behavior, such as following an instruction."
      },
      {
        "id": "D",
        "text": "An echoic performed silently",
        "isCorrect": false,
        "explanation": "Echoics require an overt verbal response matching a model."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Listener behavior is the behavior of the audience: responding appropriately to verbal stimuli, as in following directions or selecting named items. Skinner's analysis treats speaker and listener as separate repertoires, which is why a learner can follow instructions he could not yet give.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Verbal behavior — listener behavior. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Verbal behavior — listener behavior",
    "keywords": [
      "B — Concepts and Principles",
      "Verbal behavior — listener behavior",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Verbal behavior — listener behavior"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-035",
    "certification": "BCaBA",
    "question": "Which verbal operant is 'water' in this episode?",
    "scenarioText": "A thirsty learner who has had nothing to drink all morning says 'water' to a staff member, who hands her a cup of water. She rarely says 'water' right after drinking her fill.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "A mand, because the response is controlled by deprivation and reinforced by receiving water",
        "isCorrect": true,
        "explanation": "Mands are evoked by motivating operations such as deprivation and reinforced by the specific consequence they specify."
      },
      {
        "id": "B",
        "text": "An intraverbal, because it is spoken language",
        "isCorrect": false,
        "explanation": "Intraverbals are controlled by other verbal behavior, such as answering a question, which is not what evoked this response."
      },
      {
        "id": "C",
        "text": "An echoic, because staff understand the word",
        "isCorrect": false,
        "explanation": "An echoic repeats a verbal model with point-to-point correspondence, and nobody said 'water' first."
      },
      {
        "id": "D",
        "text": "A tact, because water exists in the room",
        "isCorrect": false,
        "explanation": "Tacts are controlled by the presence of the thing named and maintained by generalized reinforcement, not by thirst and water itself."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A mand is defined by its controlling variables: a motivating operation evokes it, and the specific reinforcer it specifies maintains it. The same word could be a tact on another occasion, which is why verbal operants are classified by function and history rather than by the word itself.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Verbal behavior — mand. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Verbal behavior — mand",
    "keywords": [
      "B — Concepts and Principles",
      "Verbal behavior — mand",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Verbal behavior — mand"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-b-036",
    "certification": "BCaBA",
    "question": "Which verbal operant does this episode best illustrate?",
    "scenarioText": "Walking through a park, a learner points at a squirrel and says 'squirrel.' Staff say 'yes, a squirrel!' and the walk continues. The learner does not want the squirrel and makes no attempt to get it.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An intraverbal",
        "isCorrect": false,
        "explanation": "Intraverbals are controlled by verbal stimuli, not by seeing an animal."
      },
      {
        "id": "B",
        "text": "A mand for the squirrel",
        "isCorrect": false,
        "explanation": "A mand would require a motivating operation for the squirrel and reinforcement by getting it, neither of which is present."
      },
      {
        "id": "C",
        "text": "Listener behavior",
        "isCorrect": false,
        "explanation": "Listener behavior is responding to someone else's verbal behavior, whereas this learner is the speaker."
      },
      {
        "id": "D",
        "text": "A tact, because the response is evoked by the squirrel's presence and maintained by generalized social reinforcement",
        "isCorrect": true,
        "explanation": "Tacts are evoked by nonverbal stimuli such as objects and events, and maintained by generalized conditioned reinforcement like acknowledgment."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A tact names or comments on something in the environment and is kept going by generalized social consequences such as acknowledgment, not by receiving the thing named. Because the learner neither wants nor receives the squirrel, the episode cannot be a mand even though the word refers to a real object.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles: Verbal behavior — tact. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain B — Concepts and Principles",
    "category": "B — Concepts and Principles",
    "subCategory": "Verbal behavior — tact",
    "keywords": [
      "B — Concepts and Principles",
      "Verbal behavior — tact",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain B",
      "Verbal behavior — tact"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-001",
    "certification": "BCaBA",
    "question": "How should this measurement be described?",
    "scenarioText": "Two observers agree 100% across five sessions because both were trained to ignore quiet vocal stereotypy. The written definition, however, includes vocalizations at any volume, and video review shows many quiet instances went unrecorded.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Invalid only because video was used",
        "isCorrect": false,
        "explanation": "Video review revealed the problem; it didn't create one."
      },
      {
        "id": "B",
        "text": "Both accurate and valid because agreement is perfect",
        "isCorrect": false,
        "explanation": "Perfect agreement can't rescue data that systematically omit defined responses."
      },
      {
        "id": "C",
        "text": "Accurate but unreliable",
        "isCorrect": false,
        "explanation": "Agreement is perfect, so reliability isn't the failure here."
      },
      {
        "id": "D",
        "text": "Reliable between observers but inaccurate relative to the true value",
        "isCorrect": true,
        "explanation": "The observers consistently applied the same wrong rule, so their data miss the true amount."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Reliability concerns consistency, while accuracy concerns closeness to the true value, and this system has only the first. Both observers shared the same mistaken rule, so IOA looked perfect while the data undercounted the defined behavior. Periodic checks against the written definition, not just against each other, protect accuracy.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Accuracy versus reliability. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Accuracy versus reliability",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Accuracy versus reliability",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Accuracy versus reliability"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-002",
    "certification": "BCaBA",
    "question": "Which statement about displays is correct?",
    "scenarioText": "A school team wants one slide comparing average out-of-seat behavior during math, reading, and lunch. The BCBA also wants to know whether math behavior is improving week to week.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A bar graph can summarize the three setting averages, but a line graph is needed to judge the week-to-week trend in math",
        "isCorrect": true,
        "explanation": "Bars suit summary comparisons, while repeated measures over time belong on a line graph."
      },
      {
        "id": "B",
        "text": "A cumulative record is the only way to compare setting averages",
        "isCorrect": false,
        "explanation": "Cumulative records show responding over time, not simple setting averages."
      },
      {
        "id": "C",
        "text": "Averages should never be graphed in behavior analysis",
        "isCorrect": false,
        "explanation": "Summary bar graphs are legitimate when their limits are understood."
      },
      {
        "id": "D",
        "text": "A bar graph of averages shows trend and variability better than a line graph",
        "isCorrect": false,
        "explanation": "Averaging removes trend and variability rather than displaying them."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Bar graphs are useful for comparing summarized values across settings or conditions, but the average hides how data moved over time. Trend and variability questions require the repeated measures themselves, usually on a line graph. Choosing the display to match the question keeps the team from over-reading a summary.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Bar graphs. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Bar graphs",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Bar graphs",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Bar graphs"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-003",
    "certification": "BCaBA",
    "question": "A learner's correct reading rate goes from 20 words per minute to 40 in one week, then to 80 the next week. Which statement best describes celeration in this example?",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Celeration is the average rate across all sessions combined",
        "isCorrect": false,
        "explanation": "An average hides the upward change entirely."
      },
      {
        "id": "B",
        "text": "Celeration is the total number of words read across the three weeks",
        "isCorrect": false,
        "explanation": "A cumulative total doesn't describe how quickly rate is changing."
      },
      {
        "id": "C",
        "text": "Celeration is the time between the instruction and the first word read",
        "isCorrect": false,
        "explanation": "That describes latency, not change in rate."
      },
      {
        "id": "D",
        "text": "Celeration is the change in rate over time, here a doubling of rate each week",
        "isCorrect": true,
        "explanation": "Celeration captures acceleration or deceleration of rate, and doubling weekly is a proportional change."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Celeration is the change in a rate of responding over time, often expressed as a multiplier such as doubling per week. It's different from rate itself, which only describes responding at one point in time. Averages and totals can't show whether progress is speeding up, slowing down, or flat.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Celeration basics. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Celeration basics",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Celeration basics",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Celeration basics"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-004",
    "certification": "BCaBA",
    "question": "Which system should she propose to the BCBA as the most practical fit?",
    "scenarioText": "A BCaBA must collect engagement data on eight students while also delivering a group lesson. Engagement is an ongoing state, and she cannot watch any one student continuously.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Exact frequency count of every glance away",
        "isCorrect": false,
        "explanation": "Counting every brief glance for eight students would be inaccurate and impractical."
      },
      {
        "id": "B",
        "text": "Trials-to-criterion for the lesson objective",
        "isCorrect": false,
        "explanation": "Trials-to-criterion measures acquisition, not engagement during a lesson."
      },
      {
        "id": "C",
        "text": "Momentary time sampling with a brief scan at each timer signal",
        "isCorrect": true,
        "explanation": "Sampling at the signal lets one person estimate engagement for the whole group."
      },
      {
        "id": "D",
        "text": "Continuous duration recording for every student",
        "isCorrect": false,
        "explanation": "Continuous duration for eight students isn't feasible while teaching."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Measurement choice depends on the behavior's form and the observer's real constraints, not only on precision in the abstract. Momentary time sampling fits an ongoing state when one person must teach and observe a group. The BCaBA proposes it with its limits noted, and the BCBA decides whether the estimate is good enough for the decision at hand.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Choosing a measurement system. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Choosing a measurement system",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Choosing a measurement system",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Choosing a measurement system"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-005",
    "certification": "BCaBA",
    "question": "Which continuous measure best captures the dimension the team cares about?",
    "scenarioText": "A learner has crying episodes about twice a day, but the episodes range from 2 minutes to 45 minutes. The family's main concern is how much of the day the episodes consume.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Number of demands presented each day",
        "isCorrect": false,
        "explanation": "Demands describe the environment, not the target behavior."
      },
      {
        "id": "B",
        "text": "Frequency of crying episodes only",
        "isCorrect": false,
        "explanation": "The count could stay at two while total time drops sharply."
      },
      {
        "id": "C",
        "text": "Latency from a demand to the first cry",
        "isCorrect": false,
        "explanation": "Latency measures time to start, not how long crying lasts."
      },
      {
        "id": "D",
        "text": "Total duration of crying per day",
        "isCorrect": true,
        "explanation": "It directly measures how much time crying occupies."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "When episodes vary widely in length and total time is the concern, duration is the dimension that matters. Frequency could look unchanged at two episodes a day even if those episodes shrink from 45 minutes to 5. The team may still count episodes, but duration should be the primary measure reported to the BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Choosing duration recording. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Choosing duration recording",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Choosing duration recording",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Choosing duration recording"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-006",
    "certification": "BCaBA",
    "question": "Which interpretation is accurate?",
    "scenarioText": "Two cumulative records cover the same 30 minutes. Record A ends higher on the y-axis but was flat for the last 15 minutes. Record B ends lower, with a steady moderate slope throughout.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Both records show the same rate because the sessions were equally long",
        "isCorrect": false,
        "explanation": "Equal time doesn't mean equal rate when totals and patterns differ."
      },
      {
        "id": "B",
        "text": "Record B shows more total responses because its slope never stopped",
        "isCorrect": false,
        "explanation": "A steady slope can still end at a lower total than a fast start."
      },
      {
        "id": "C",
        "text": "Record A shows more total responses, but all of them occurred in the first half; Record B shows steadier responding",
        "isCorrect": true,
        "explanation": "Final height gives the total, and the flat second half shows when responding stopped."
      },
      {
        "id": "D",
        "text": "Record A's flat portion means responses were subtracted",
        "isCorrect": false,
        "explanation": "Cumulative records never subtract responses."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Cumulative records carry two kinds of information at once: height for total responses and slope for rate at any moment. Record A produced more responses overall, yet its flat second half may worry the team more than Record B's lower but steady output. Reading only the endpoint would miss that pattern entirely.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Cumulative records — interpretation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Cumulative records — interpretation",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Cumulative records — interpretation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Cumulative records — interpretation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-007",
    "certification": "BCaBA",
    "question": "What does the flat segment mean?",
    "scenarioText": "On a cumulative record of completed problems, the line rises steeply for 10 minutes, then runs flat for the next 10 minutes.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The total number of problems returned to zero",
        "isCorrect": false,
        "explanation": "A cumulative total doesn't decrease or reset within the record."
      },
      {
        "id": "B",
        "text": "The learner completed no problems during that period",
        "isCorrect": true,
        "explanation": "No responses were added to the cumulative total during those 10 minutes."
      },
      {
        "id": "C",
        "text": "The learner completed problems at a steady average rate",
        "isCorrect": false,
        "explanation": "A steady rate would produce a steady upward slope, not a flat line."
      },
      {
        "id": "D",
        "text": "The recording device must have failed",
        "isCorrect": false,
        "explanation": "A flat segment is meaningful data, not automatically an error."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "On a cumulative record, slope represents rate: steep means fast responding and flat means no responding. The total itself never goes down, which is what makes changes in rate so visible. The BCaBA should check what happened during the flat period, such as a break or difficult problems, before interpreting it for the BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Cumulative records — slope. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Cumulative records — slope",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Cumulative records — slope",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Cumulative records — slope"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-008",
    "certification": "BCaBA",
    "question": "What should the BCaBA do?",
    "scenarioText": "A learner's correct responding has been flat at about 40% for six sessions, far from the 90% mastery criterion. The technician asks the BCaBA whether to change the prompting procedure and add a new reinforcer.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Approve both changes so the learner doesn't lose more time",
        "isCorrect": false,
        "explanation": "Approving treatment changes independently is outside a BCaBA's role under supervision."
      },
      {
        "id": "B",
        "text": "Graph and summarize the flat data, check that the current procedure is being run with fidelity, and bring the decision to the supervising BCBA",
        "isCorrect": true,
        "explanation": "The BCaBA prepares trustworthy data and fidelity information; the BCBA makes the clinical change."
      },
      {
        "id": "C",
        "text": "Tell the technician to keep going for another month without reviewing the data",
        "isCorrect": false,
        "explanation": "Six flat sessions call for review, not a month of unexamined repetition."
      },
      {
        "id": "D",
        "text": "Discontinue the goal because progress has stalled",
        "isCorrect": false,
        "explanation": "Dropping a goal is a clinical decision that belongs to the BCBA with the team."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Flat data well below criterion should trigger review, and the BCaBA makes that review useful by confirming fidelity and presenting clean graphed data. The decision to change prompting, reinforcers, or the goal itself rests with the supervising BCBA. Working this way keeps the learner from losing time while keeping clinical authority where it belongs.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Data-based decisions — scope of practice. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Data-based decisions — scope of practice",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Data-based decisions — scope of practice",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Data-based decisions — scope of practice"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-009",
    "certification": "BCaBA",
    "question": "What is the appropriate action?",
    "scenarioText": "Intervention data for independent handwashing steps rise steadily from 3 of 10 steps to 8 of 10 over two weeks. Variability is low, IOA is 92%, and fidelity checks look good. The BCBA's plan says to continue while progress is steady and to report at the weekly meeting.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Change the procedure now to see whether progress speeds up",
        "isCorrect": false,
        "explanation": "Changing a working procedure without BCBA direction risks the gains and confuses interpretation."
      },
      {
        "id": "B",
        "text": "Raise the mastery criterion because the learner is doing well",
        "isCorrect": false,
        "explanation": "Criteria changes belong to the BCBA, even when data look encouraging."
      },
      {
        "id": "C",
        "text": "Continue the procedure as written and report the steady progress at the weekly meeting",
        "isCorrect": true,
        "explanation": "Steady progress with good fidelity is exactly when a plan should be left alone and reported on schedule."
      },
      {
        "id": "D",
        "text": "Return to baseline to prove the procedure is responsible",
        "isCorrect": false,
        "explanation": "A withdrawal for proof isn't justified clinically and isn't the BCaBA's call to make."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Data-based practice includes knowing when not to change anything, and steady improvement with low variability and good fidelity is that situation. The BCaBA continues the written plan and reports on the agreed schedule. Unapproved tweaks, however well meant, make it impossible to know what produced the learner's progress.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Data-based decisions — when to continue. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Data-based decisions — when to continue",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Data-based decisions — when to continue",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Data-based decisions — when to continue"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-010",
    "certification": "BCaBA",
    "question": "What is the problem with this display?",
    "scenarioText": "A report graphs on-task behavior with a y-axis running from 88% to 100%. The data move from 90% to 94%, and the line appears to climb most of the chart's height.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The graph needs a cumulative record instead",
        "isCorrect": false,
        "explanation": "Cumulative records suit count data over time, not session percentages."
      },
      {
        "id": "B",
        "text": "Percentages can't be placed on a y-axis",
        "isCorrect": false,
        "explanation": "Percentage is a standard y-axis measure when opportunities vary."
      },
      {
        "id": "C",
        "text": "The truncated axis visually exaggerates a 4-point change, which could mislead the team",
        "isCorrect": true,
        "explanation": "Starting the axis at 88% stretches a small change across the chart."
      },
      {
        "id": "D",
        "text": "Four-point changes are always clinically meaningless",
        "isCorrect": false,
        "explanation": "Whether 4 points matter is a clinical judgment, not something the axis should decide."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Axes should start at zero in standard behavior-analytic graphs precisely so the visual size of a change matches its real size. A truncated axis can make a modest gain look dramatic, or hide how close behavior already is to a ceiling. The BCaBA should regraph on a 0-to-100 scale and let the BCBA and team judge significance honestly.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Graph scale distortion. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Graph scale distortion",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Graph scale distortion",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Graph scale distortion"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-011",
    "certification": "BCaBA",
    "question": "What is exact count-per-interval IOA?",
    "scenarioText": "Across 10 intervals, Observer 1 records 2, 0, 3, 1, 4, 0, 2, 1, 3, 2 responses. Observer 2 records 2, 0, 2, 1, 4, 0, 2, 2, 3, 2 for the same intervals.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "20%",
        "isCorrect": false,
        "explanation": "That is the percentage of intervals with disagreement."
      },
      {
        "id": "B",
        "text": "100%",
        "isCorrect": false,
        "explanation": "The session totals match, but exact count-per-interval checks each interval separately."
      },
      {
        "id": "C",
        "text": "90%",
        "isCorrect": false,
        "explanation": "That would require agreement in nine intervals, not eight."
      },
      {
        "id": "D",
        "text": "80%",
        "isCorrect": true,
        "explanation": "The counts match exactly in 8 of 10 intervals, so agreement is 80%."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Exact count-per-interval IOA gives credit only when both observers record the identical count in an interval, which happened in 8 of 10 intervals here. Both observers totaled 18 responses, so total count IOA would have read 100% and hidden the two interval disagreements. The stricter method shows where observers actually diverged.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: IOA — exact count-per-interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "IOA — exact count-per-interval",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "IOA — exact count-per-interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "IOA — exact count-per-interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-012",
    "certification": "BCaBA",
    "question": "What is interval-by-interval IOA?",
    "scenarioText": "Two observers score 20 intervals for whether calling out occurred. They agree, either both scoring or both not scoring, in 17 intervals and disagree in 3.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "83%",
        "isCorrect": false,
        "explanation": "That doesn't follow from 17 agreements out of 20."
      },
      {
        "id": "B",
        "text": "17%",
        "isCorrect": false,
        "explanation": "That reports the number of agreements as a percentage."
      },
      {
        "id": "C",
        "text": "15%",
        "isCorrect": false,
        "explanation": "That is the percentage of intervals with disagreement."
      },
      {
        "id": "D",
        "text": "85%",
        "isCorrect": true,
        "explanation": "17 divided by 20 intervals, multiplied by 100, equals 85%."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Interval-by-interval IOA divides agreements by total intervals, so 17 of 20 is 85%. It counts agreement on both occurrence and nonoccurrence, which can inflate the result when behavior is very rare or very frequent. The BCaBA should report how IOA was calculated, not just the percentage.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: IOA — interval-by-interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "IOA — interval-by-interval",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "IOA — interval-by-interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "IOA — interval-by-interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-013",
    "certification": "BCaBA",
    "question": "What is scored-interval IOA?",
    "scenarioText": "Observers score 20 intervals for a low-frequency behavior. At least one observer scores an occurrence in 10 intervals, and both score an occurrence in 8 of those 10. In the other 10 intervals, neither scores the behavior.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "100%",
        "isCorrect": false,
        "explanation": "The observers disagreed in two intervals where behavior was scored."
      },
      {
        "id": "B",
        "text": "40%",
        "isCorrect": false,
        "explanation": "That divides the 8 agreed occurrence intervals by all 20 intervals."
      },
      {
        "id": "C",
        "text": "80%",
        "isCorrect": true,
        "explanation": "8 agreed occurrence intervals divided by the 10 intervals where anyone scored occurrence equals 80%."
      },
      {
        "id": "D",
        "text": "90%",
        "isCorrect": false,
        "explanation": "That is interval-by-interval IOA, which also credits the 10 shared nonoccurrences."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Scored-interval IOA considers only intervals in which at least one observer recorded the behavior, so the denominator is 10 rather than 20. Agreement in 8 of those intervals gives 80%, a more honest picture for low-frequency behavior than the 90% that interval-by-interval IOA would produce. Shared empty intervals shouldn't carry the agreement score.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: IOA — scored-interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "IOA — scored-interval",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "IOA — scored-interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "IOA — scored-interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-014",
    "certification": "BCaBA",
    "question": "What is total count interobserver agreement?",
    "scenarioText": "Two observers independently count hand raises in the same session. One records 45 and the other records 50.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "95%",
        "isCorrect": false,
        "explanation": "That treats the difference of five as five percentage points."
      },
      {
        "id": "B",
        "text": "90%",
        "isCorrect": true,
        "explanation": "45 divided by 50, multiplied by 100, equals 90%."
      },
      {
        "id": "C",
        "text": "10%",
        "isCorrect": false,
        "explanation": "That is the percentage disagreement relative to the larger count."
      },
      {
        "id": "D",
        "text": "47%",
        "isCorrect": false,
        "explanation": "That comes from dividing one count by the sum of both counts."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Total count IOA divides the smaller count by the larger count and multiplies by 100, giving 90% here. The method is simple, but it can hide disagreement about when responses occurred because errors can cancel out. That's why a BCBA may ask for a stricter interval-based check as well.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: IOA — total count. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "IOA — total count",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "IOA — total count",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "IOA — total count"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-015",
    "certification": "BCaBA",
    "question": "Which IOA check best addresses that concern?",
    "scenarioText": "A learner is engaged in nearly every interval, so observers almost always score occurrence. The BCBA is concerned that agreement looks high simply because the behavior is so common.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "A second total duration measure from the same observer",
        "isCorrect": false,
        "explanation": "One observer measuring twice isn't interobserver agreement."
      },
      {
        "id": "B",
        "text": "Unscored-interval IOA, which examines intervals where at least one observer recorded nonoccurrence",
        "isCorrect": true,
        "explanation": "It focuses on the rare nonoccurrence intervals where disagreement is most informative."
      },
      {
        "id": "C",
        "text": "Exact count-per-interval IOA, which requires identical counts",
        "isCorrect": false,
        "explanation": "That method applies to count data, not scored intervals."
      },
      {
        "id": "D",
        "text": "Total count IOA, which compares only session totals",
        "isCorrect": false,
        "explanation": "Session totals would hide interval-level disagreement even further."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "When behavior fills almost every interval, unscored-interval IOA is the stringent check because it looks only at intervals where someone recorded nonoccurrence. The logic mirrors scored-interval IOA for rare behavior: test agreement on the less common outcome. Total count IOA would make the inflation problem worse, not better.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: IOA — unscored-interval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "IOA — unscored-interval",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "IOA — unscored-interval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "IOA — unscored-interval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-016",
    "certification": "BCaBA",
    "question": "What are the two interresponse times?",
    "scenarioText": "During a timed observation, brief instances of calling out occur at 10 seconds, 25 seconds, and 45 seconds after the observation begins. The BCBA wants data that could later inform an interval schedule.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "15 seconds and 35 seconds",
        "isCorrect": false,
        "explanation": "35 seconds spans from the first response to the third, skipping the middle one."
      },
      {
        "id": "B",
        "text": "10 seconds and 15 seconds",
        "isCorrect": false,
        "explanation": "The first 10 seconds run from the start of observation, not from a response."
      },
      {
        "id": "C",
        "text": "15 seconds and 20 seconds",
        "isCorrect": true,
        "explanation": "25 minus 10 is 15 seconds, and 45 minus 25 is 20 seconds."
      },
      {
        "id": "D",
        "text": "25 seconds and 45 seconds",
        "isCorrect": false,
        "explanation": "Those are the clock times of responses, not the gaps between them."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Interresponse time is the time between successive responses, so the gaps here are 15 and 20 seconds. Time before the first response isn't an interresponse time because no earlier response precedes it. Knowing typical gaps helps a BCBA set an initial interval that the learner can actually contact reinforcement under.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Interresponse time. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Interresponse time",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Interresponse time",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Interresponse time"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-017",
    "certification": "BCaBA",
    "question": "A team using momentary time sampling for engagement switches from 5-minute intervals to 30-second intervals, keeping everything else the same. What generally happens to the estimate?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It becomes a closer estimate of true duration because behavior is sampled more often",
        "isCorrect": true,
        "explanation": "Shorter intervals sample the behavior more densely, so the estimate tracks true duration more closely."
      },
      {
        "id": "B",
        "text": "It becomes less accurate because more samples create more error",
        "isCorrect": false,
        "explanation": "More samples generally reduce, rather than increase, estimation error."
      },
      {
        "id": "C",
        "text": "It necessarily overestimates engagement by a fixed amount",
        "isCorrect": false,
        "explanation": "Momentary sampling can miss in either direction; no fixed overestimate applies."
      },
      {
        "id": "D",
        "text": "It becomes exact continuous measurement",
        "isCorrect": false,
        "explanation": "Sampling at instants never becomes continuous recording, however short the interval."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Discontinuous systems get closer to true values as intervals shrink, because less behavior goes unobserved between samples. The trade-off is observer effort, which is why interval length is a practical decision the BCBA makes with the team. Even very short sampling remains an estimate and should be reported as one.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Interval length and accuracy. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Interval length and accuracy",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Interval length and accuracy",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Interval length and accuracy"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-018",
    "certification": "BCaBA",
    "question": "What is the latency to begin following the instruction?",
    "scenarioText": "A teacher gives the instruction 'Put your folder in the bin' at 10:00:00. The learner begins walking toward the bin at 10:00:25 and drops the folder in at 10:00:40.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "15 seconds",
        "isCorrect": false,
        "explanation": "That is the time spent completing the task after starting."
      },
      {
        "id": "B",
        "text": "25 seconds",
        "isCorrect": true,
        "explanation": "Latency runs from the instruction to the start of the response: 25 seconds."
      },
      {
        "id": "C",
        "text": "40 seconds",
        "isCorrect": false,
        "explanation": "That is the time from the instruction until the task is finished."
      },
      {
        "id": "D",
        "text": "65 seconds",
        "isCorrect": false,
        "explanation": "This adds intervals that shouldn't be combined."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Latency measures the time between an antecedent stimulus and the beginning of the response. Here that's the 25 seconds before the learner starts moving, not the time needed to finish. Completion time would be a duration measure, which answers a different question.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Latency. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Latency",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Latency",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Latency"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-019",
    "certification": "BCaBA",
    "question": "Which graphing practice is correct?",
    "scenarioText": "A BCaBA is graphing baseline and intervention data for a team meeting. The intervention began on session 8.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Plot sessions on the y-axis and behavior on the x-axis",
        "isCorrect": false,
        "explanation": "Time belongs on the horizontal axis and behavior on the vertical axis."
      },
      {
        "id": "B",
        "text": "Start the y-axis just below the lowest data point to save space",
        "isCorrect": false,
        "explanation": "Truncating the y-axis exaggerates changes visually."
      },
      {
        "id": "C",
        "text": "Draw a vertical condition-change line between sessions 7 and 8 and don't connect data points across it",
        "isCorrect": true,
        "explanation": "A vertical line marks the condition change, and data paths stay within phases."
      },
      {
        "id": "D",
        "text": "Connect session 7 to session 8 with a solid data path and skip the phase line",
        "isCorrect": false,
        "explanation": "Connecting across the change implies continuity that the design doesn't support."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Standard line graphs put time on the x-axis, behavior on the y-axis starting at zero, and a vertical line where conditions change. Data points aren't connected across phase lines because the gap between phases isn't a measured trend. These conventions let any reader judge level, trend, and variability without distortion.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Line graph conventions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Line graph conventions",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Line graph conventions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Line graph conventions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-020",
    "certification": "BCaBA",
    "question": "What best explains the flat interval graph?",
    "scenarioText": "Partial-interval data show shouting in 100% of intervals for three weeks. Direct counts taken during IOA checks, though, fell from about eight shouts per interval to about two.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Observer reactivity caused the learner to shout more during checks",
        "isCorrect": false,
        "explanation": "Reactivity wouldn't produce identical scored intervals alongside falling counts."
      },
      {
        "id": "B",
        "text": "The behavior increased in duration while frequency fell",
        "isCorrect": false,
        "explanation": "Nothing in the data shows longer shouts; the scoring rule alone explains the pattern."
      },
      {
        "id": "C",
        "text": "The intervention had no effect on shouting",
        "isCorrect": false,
        "explanation": "The counts show a real reduction that the interval system missed."
      },
      {
        "id": "D",
        "text": "A ceiling artifact: intervals stay scored as long as even one shout occurs, so the system can't show the reduction",
        "isCorrect": true,
        "explanation": "Partial intervals saturate at 100% and become insensitive to further change in frequency."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Partial-interval recording hits a ceiling when behavior is frequent, because one response scores the interval just as fully as eight do. The flat line is an artifact of the measurement system, not evidence that treatment failed. The BCaBA should bring both data sets to the BCBA, who may switch to frequency or shorten the intervals.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Measurement artifacts. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Measurement artifacts",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Measurement artifacts",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Measurement artifacts"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-021",
    "certification": "BCaBA",
    "question": "Which measurement system is she using?",
    "scenarioText": "A BCaBA is checking engagement for six learners in a classroom. A timer beeps every 2 minutes, and at the beep she records whether each learner is engaged at that exact moment.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Momentary time sampling",
        "isCorrect": true,
        "explanation": "Only the instant of the beep counts, which defines momentary time sampling."
      },
      {
        "id": "B",
        "text": "Partial-interval recording",
        "isCorrect": false,
        "explanation": "Partial-interval recording scores engagement occurring at any time in an interval."
      },
      {
        "id": "C",
        "text": "Whole-interval recording",
        "isCorrect": false,
        "explanation": "Whole-interval recording requires engagement throughout an interval."
      },
      {
        "id": "D",
        "text": "Permanent product recording",
        "isCorrect": false,
        "explanation": "No lasting product of engagement is being measured."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Momentary time sampling records behavior only at the end of each interval, which makes it practical for scanning several learners or running a session at the same time. It doesn't capture what happened between beeps, so it's a poor fit for brief, low-frequency behavior. For ongoing states like engagement, it gives a reasonable estimate with short intervals.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Momentary time sampling. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Momentary time sampling",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Momentary time sampling",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Momentary time sampling"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-022",
    "certification": "BCaBA",
    "question": "What has most likely happened, and what is the appropriate response?",
    "scenarioText": "IOA for aggression was 94% in September. By December it's 78%, and one observer has gradually stopped recording pushes that don't move the other person, although the definition never changed.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Improved accuracy; update the definition to match the observer",
        "isCorrect": false,
        "explanation": "Quietly rewriting the definition to fit drift would make old and new data incomparable."
      },
      {
        "id": "B",
        "text": "Observer drift; notify the BCBA and recalibrate observers against the written definition",
        "isCorrect": true,
        "explanation": "The observer's application of the definition shifted over time, so retraining against the original criteria is needed."
      },
      {
        "id": "C",
        "text": "A history effect; restart baseline immediately",
        "isCorrect": false,
        "explanation": "No outside event explains a gradual change in one observer's scoring."
      },
      {
        "id": "D",
        "text": "Reactivity; stop collecting data until the learner habituates",
        "isCorrect": false,
        "explanation": "The learner's behavior isn't what changed; the recording rule in one observer's head did."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Observer drift is the gradual, unintended shift in how an observer applies a definition, which is why IOA checks continue throughout a case rather than only at the start. Recalibration against the written criteria, under the BCBA's direction, restores comparability. Letting the definition follow the drift would hide real change in the learner.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Observer drift. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Observer drift",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Observer drift",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Observer drift"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-023",
    "certification": "BCaBA",
    "question": "Which definition is best to submit to the BCBA for approval?",
    "scenarioText": "A BCBA asks a BCaBA to draft a definition for hitting for staff review. The team wants two observers who have never met the learner to record the same events.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Forceful contact of the learner's open or closed hand with another person's body, excluding accidental contact and high-fives",
        "isCorrect": true,
        "explanation": "It names observable movement and contact, plus clear exclusions."
      },
      {
        "id": "B",
        "text": "Any aggressive or mean behavior toward another person",
        "isCorrect": false,
        "explanation": "'Aggressive' and 'mean' require inference and will differ across observers."
      },
      {
        "id": "C",
        "text": "Physical behavior that staff consider unsafe or inappropriate",
        "isCorrect": false,
        "explanation": "'Unsafe or inappropriate' is a judgment, not a description of the response."
      },
      {
        "id": "D",
        "text": "Behavior that shows the learner is frustrated or wants attention",
        "isCorrect": false,
        "explanation": "Frustration and intent are not directly observable."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A useful operational definition describes observable, measurable movement and sets boundaries so independent observers can agree. Labels such as aggressive, frustrated, and inappropriate invite inference about intent or severity. The BCBA still reviews the draft before the team uses it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Operational definitions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Operational definitions",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Operational definitions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Operational definitions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-024",
    "certification": "BCaBA",
    "question": "Which event should staff record as screaming?",
    "scenarioText": "A plan defines screaming as a vocalization above conversational volume, audible from at least 10 feet away, lasting 3 seconds or longer. Brief loud exclamations under 3 seconds are listed as nonexamples.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A loud yell lasting 5 seconds that is audible in the hallway",
        "isCorrect": true,
        "explanation": "It meets the volume, distance, and duration criteria."
      },
      {
        "id": "B",
        "text": "Quiet humming for 20 seconds during independent work",
        "isCorrect": false,
        "explanation": "It is long enough, but it is not above conversational volume."
      },
      {
        "id": "C",
        "text": "Mouthing words without sound for 4 seconds",
        "isCorrect": false,
        "explanation": "There is no audible vocalization to measure."
      },
      {
        "id": "D",
        "text": "A 1-second loud 'Hey!' heard across the room",
        "isCorrect": false,
        "explanation": "It is loud, but it falls below the 3-second boundary in the nonexamples."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "The definition has three criteria, and only the 5-second yell meets all of them. Examples and nonexamples matter most at the boundaries, which is why the brief loud exclamation doesn't count even though it sounds similar. Recording by the written criteria, rather than by impression, protects agreement between observers.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Operational definitions — examples and nonexamples. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Operational definitions — examples and nonexamples",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Operational definitions — examples and nonexamples",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Operational definitions — examples and nonexamples"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-025",
    "certification": "BCaBA",
    "question": "Which measurement bias should the BCaBA expect from this system?",
    "scenarioText": "Staff use 30-second partial intervals for a brief 2-second shout. If a shout occurs at any point in an interval, staff score the whole interval.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It will give an exact count of every shout",
        "isCorrect": false,
        "explanation": "Several shouts in one interval still produce only one score."
      },
      {
        "id": "B",
        "text": "It will tend to underestimate duration because intervals must be filled completely",
        "isCorrect": false,
        "explanation": "That complete-interval requirement belongs to whole-interval recording."
      },
      {
        "id": "C",
        "text": "It will tend to overestimate the total duration of shouting",
        "isCorrect": true,
        "explanation": "A 2-second shout scores a full 30-second interval, inflating apparent duration."
      },
      {
        "id": "D",
        "text": "It cannot be used unless the behavior leaves a permanent product",
        "isCorrect": false,
        "explanation": "Partial-interval recording is a direct observation method."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Partial-interval recording scores an interval if the behavior occurs at any time during it, so brief responses make behavior appear to occupy more time than it did. The same system can undercount frequency when several responses fall in one interval. The BCaBA should report the data as percentage of intervals, not as true duration or count.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Partial-interval recording — bias. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Partial-interval recording — bias",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Partial-interval recording — bias",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Partial-interval recording — bias"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-026",
    "certification": "BCaBA",
    "question": "What is the percentage correct?",
    "scenarioText": "During a session, a learner responds correctly on 18 of 24 teaching trials. The BCBA asked for percentage correct because trial counts differ between sessions.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "75%",
        "isCorrect": true,
        "explanation": "18 divided by 24, multiplied by 100, equals 75%."
      },
      {
        "id": "B",
        "text": "133%",
        "isCorrect": false,
        "explanation": "That divides opportunities by correct responses, reversing the calculation."
      },
      {
        "id": "C",
        "text": "67%",
        "isCorrect": false,
        "explanation": "That would be 16 of 24, not 18 of 24."
      },
      {
        "id": "D",
        "text": "57%",
        "isCorrect": false,
        "explanation": "That doesn't come from 18 correct out of 24 opportunities."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Percentage correct divides correct responses by total opportunities, giving 75% here. It allows comparison across sessions with different numbers of trials, though the team should still note when opportunities are very few. A percentage built on four trials swings far more than one built on 24.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Percentage of opportunities. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Percentage of opportunities",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Percentage of opportunities",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Percentage of opportunities"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-027",
    "certification": "BCaBA",
    "question": "Why is this an appropriate use of permanent product measurement?",
    "scenarioText": "A learner completes math worksheets while the technician works with another student. After the session, the BCaBA counts correct and incorrect problems on the finished pages.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "The behavior changes the environment in a way that remains available to measure later",
        "isCorrect": true,
        "explanation": "The completed problems persist after the behavior ends."
      },
      {
        "id": "B",
        "text": "The observer watched each response as it happened",
        "isCorrect": false,
        "explanation": "No one observed the responses as they occurred."
      },
      {
        "id": "C",
        "text": "Permanent products are always more valid than direct observation",
        "isCorrect": false,
        "explanation": "Products can be misleading if someone else helped or the product doesn't match the target."
      },
      {
        "id": "D",
        "text": "The worksheet proves how long the learner spent on each problem",
        "isCorrect": false,
        "explanation": "The finished page doesn't reveal time per problem."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Permanent product measurement works when behavior leaves a lasting result, like completed problems, that can be measured after the fact. It frees the observer during the session, but it can't show process details such as latency or whether help was given. The team should confirm the product was produced under the intended conditions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Permanent products. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Permanent products",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Permanent products",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Permanent products"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-028",
    "certification": "BCaBA",
    "question": "What should the BCaBA do next?",
    "scenarioText": "IOA for a new technician comes back at 62% for elopement, well below the team's 80% criterion. The BCaBA notices the two observers disagree mainly on whether leaving the chair counts before the learner crosses the doorway.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Drop the lower observer's data because the other observer has more experience",
        "isCorrect": false,
        "explanation": "Experience alone doesn't prove which observer applied the definition correctly."
      },
      {
        "id": "B",
        "text": "Report the low IOA and the likely boundary problem to the BCBA, and arrange retraining once the definition is clarified",
        "isCorrect": true,
        "explanation": "Low IOA signals a measurement problem to solve with the BCBA before trusting the data."
      },
      {
        "id": "C",
        "text": "Switch to a different intervention since the data are unreliable",
        "isCorrect": false,
        "explanation": "The intervention isn't the problem; the measurement system is."
      },
      {
        "id": "D",
        "text": "Average the two observers' data and continue the intervention as planned",
        "isCorrect": false,
        "explanation": "Averaging unreliable data doesn't fix a definition problem."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "IOA exists to catch exactly this kind of drift in how a definition is applied, and 62% means the team can't yet trust the numbers. The BCaBA brings the specific boundary disagreement to the BCBA, who can clarify the definition before retraining. Changing treatment on the basis of unreliable data would compound the error.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Purpose and use of IOA. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Purpose and use of IOA",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Purpose and use of IOA",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Purpose and use of IOA"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-029",
    "certification": "BCaBA",
    "question": "What is the rate of independent requests?",
    "scenarioText": "A technician records 36 independent requests during a 24-minute observation. Session lengths vary across the week, so the BCBA asked for rate rather than raw count.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "12 requests per minute",
        "isCorrect": false,
        "explanation": "This subtracts the minutes from the count rather than dividing."
      },
      {
        "id": "B",
        "text": "0.67 requests per minute",
        "isCorrect": false,
        "explanation": "This divides the minutes by the count instead of the count by the minutes."
      },
      {
        "id": "C",
        "text": "36 requests per minute",
        "isCorrect": false,
        "explanation": "This is the raw count, not a rate."
      },
      {
        "id": "D",
        "text": "1.5 requests per minute",
        "isCorrect": true,
        "explanation": "36 divided by 24 minutes equals 1.5 per minute."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Rate is count divided by observation time, so 36 requests in 24 minutes is 1.5 per minute. Reporting rate lets the team compare sessions of different lengths fairly. The raw count alone would make a longer session look better even if responding hadn't changed.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Rate calculation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Rate calculation",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Rate calculation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Rate calculation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-030",
    "certification": "BCaBA",
    "question": "Which threat to measurement does this pattern suggest?",
    "scenarioText": "A teacher's rate of behavior-specific praise triples on days when the BCaBA sits in the classroom with a clipboard. On other days, brief unannounced checks by the BCBA show much lower rates.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Reactivity, because being observed changes the teacher's behavior",
        "isCorrect": true,
        "explanation": "The teacher behaves differently when observation is obvious, which is reactivity."
      },
      {
        "id": "B",
        "text": "Maturation of the students",
        "isCorrect": false,
        "explanation": "Student development wouldn't track the observer's schedule."
      },
      {
        "id": "C",
        "text": "A ceiling effect in the praise data",
        "isCorrect": false,
        "explanation": "Praise isn't pinned at the top of the scale."
      },
      {
        "id": "D",
        "text": "Attrition from the classroom",
        "isCorrect": false,
        "explanation": "No one has left the study or classroom."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Reactivity occurs when the measurement process itself changes the behavior being measured, and praise that rises only under obvious observation fits that pattern. The team can reduce it with less intrusive observation, longer habituation, or permanent products where appropriate. The BCaBA should report the discrepancy rather than presenting clipboard-day rates as typical.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Reactivity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Reactivity",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Reactivity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Reactivity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-031",
    "certification": "BCaBA",
    "question": "On a semilogarithmic chart such as the Standard Celeration Chart, what does an equal vertical distance represent at different places on the y-axis?",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "An equal number of additional responses per minute",
        "isCorrect": false,
        "explanation": "Equal absolute changes are the property of a linear axis, not a logarithmic one."
      },
      {
        "id": "B",
        "text": "An equal amount of elapsed time",
        "isCorrect": false,
        "explanation": "Time is represented on the horizontal axis."
      },
      {
        "id": "C",
        "text": "An equal proportional change, such as a doubling of rate",
        "isCorrect": true,
        "explanation": "A move from 2 to 4 per minute covers the same vertical distance as 20 to 40."
      },
      {
        "id": "D",
        "text": "An equal number of sessions",
        "isCorrect": false,
        "explanation": "Sessions aren't scaled on the y-axis."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "A logarithmic y-axis spaces values by proportion, so doubling looks the same whether rate goes from 2 to 4 or from 20 to 40. That's what lets celeration be read directly from the slope. On a linear chart the same doubling at a low rate would look trivial, which can mislead decisions about early progress.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Semilogarithmic charts. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Semilogarithmic charts",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Semilogarithmic charts",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Semilogarithmic charts"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-032",
    "certification": "BCaBA",
    "question": "Which measure most directly compares efficiency of acquisition?",
    "scenarioText": "A BCBA compares how quickly a learner acquires two sets of sight words taught with different prompting procedures. Mastery is defined as 90% correct across two consecutive sessions.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The number of teaching trials needed to reach the mastery criterion",
        "isCorrect": true,
        "explanation": "Trials-to-criterion counts response opportunities needed to reach a preset level."
      },
      {
        "id": "B",
        "text": "Momentary time sampling of on-task behavior",
        "isCorrect": false,
        "explanation": "On-task samples don't show when the words were mastered."
      },
      {
        "id": "C",
        "text": "The total duration of all sessions combined",
        "isCorrect": false,
        "explanation": "Session duration mixes teaching with breaks and other activities."
      },
      {
        "id": "D",
        "text": "Latency to the first correct response in each session",
        "isCorrect": false,
        "explanation": "Latency shows speed of starting, not how much teaching acquisition required."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Trials-to-criterion measures how many response opportunities a learner needs to reach a predetermined performance level. That makes it well suited for comparing teaching procedures under a BCBA's direction. Duration and latency may be interesting, but neither isolates the amount of teaching required.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Trials-to-criterion. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Trials-to-criterion",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Trials-to-criterion",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Trials-to-criterion"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-033",
    "certification": "BCaBA",
    "question": "What is the main measurement problem?",
    "scenarioText": "A goal targets accurate independent toothbrushing. A caregiver instead records only whether the toothbrush is wet after the morning routine, even though siblings sometimes use the sink.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The measure uses too many intervals for a brief routine",
        "isCorrect": false,
        "explanation": "No interval system is being used here."
      },
      {
        "id": "B",
        "text": "The measure lacks validity because a wet brush doesn't directly show accurate independent brushing",
        "isCorrect": true,
        "explanation": "The product doesn't correspond reliably to the target behavior."
      },
      {
        "id": "C",
        "text": "The measure is too sensitive to small changes in brushing",
        "isCorrect": false,
        "explanation": "A wet-or-dry check is actually insensitive to brushing quality."
      },
      {
        "id": "D",
        "text": "The measure is reactive because the learner knows about the toothbrush",
        "isCorrect": false,
        "explanation": "Reactivity isn't the issue; the indicator itself is off target."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Valid measurement yields data directly relevant to the behavior and dimension the goal names. A wet toothbrush could come from a sibling or a quick rinse, so it says little about accurate independent brushing. The BCaBA should flag the mismatch and help the BCBA set up direct observation or a task analysis checklist instead.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Validity of measurement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Validity of measurement",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Validity of measurement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Validity of measurement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-034",
    "certification": "BCaBA",
    "question": "Which feature of visual analysis does this repetition demonstrate?",
    "scenarioText": "In an ABAB design run under a BCBA's direction, both baseline phases show high, stable rates of disruption, and both intervention phases show low, stable rates. The pattern repeats each time conditions change.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "An artifact of the y-axis scale",
        "isCorrect": false,
        "explanation": "Nothing suggests the scale created the repeating pattern."
      },
      {
        "id": "B",
        "text": "Consistency of data patterns across similar phases",
        "isCorrect": true,
        "explanation": "Similar phases look alike, and the effect replicated when the intervention returned."
      },
      {
        "id": "C",
        "text": "A maturation effect",
        "isCorrect": false,
        "explanation": "Maturation would produce gradual change over time, not behavior tracking conditions back and forth."
      },
      {
        "id": "D",
        "text": "High variability within phases",
        "isCorrect": false,
        "explanation": "The phases are described as stable, not variable."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Consistency across similar phases is powerful evidence because behavior changed when, and only when, conditions changed, and it did so twice. That replication within the same learner rules out many one-time explanations. It's also why a single AB comparison, however clean, stays weaker than a repeated demonstration.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — consistency. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — consistency",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — consistency",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — consistency"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-035",
    "certification": "BCaBA",
    "question": "Which feature most strengthens the case that the intervention produced the change?",
    "scenarioText": "The last three baseline sessions show 15, 16, and 15 call-outs. The first three intervention sessions show 7, 6, and 7, with the drop appearing in the very first intervention session.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The fact that baseline contained an even number of points",
        "isCorrect": false,
        "explanation": "Even or odd counts of points carry no interpretive weight."
      },
      {
        "id": "B",
        "text": "The total number of sessions collected",
        "isCorrect": false,
        "explanation": "More sessions help, but timing of the change is the feature described."
      },
      {
        "id": "C",
        "text": "Overlap between the two phases",
        "isCorrect": false,
        "explanation": "There is no overlap here, and overlap would weaken rather than strengthen the case."
      },
      {
        "id": "D",
        "text": "The immediacy of the effect at the point of the condition change",
        "isCorrect": true,
        "explanation": "Behavior changed as soon as conditions changed, which is what an effective intervention predicts."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Immediacy compares data just before and just after a condition change, and a sharp drop in the first intervention session is exactly the pattern a real effect produces. Slow drift downward would leave more room for other explanations. Combined with stable phases and no overlap, immediacy gives the BCBA a strong visual case.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — immediacy. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — immediacy",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — immediacy",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — immediacy"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-036",
    "certification": "BCaBA",
    "question": "Which feature of visual analysis does the shift from about 20 to about 8 describe?",
    "scenarioText": "Baseline aggression averages about 20 instances per day across six stable sessions. During intervention the data stabilize around 8 per day with little trend in either phase.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Consistency across similar phases",
        "isCorrect": false,
        "explanation": "There's only one phase of each type, so similar phases can't be compared."
      },
      {
        "id": "B",
        "text": "A change in level",
        "isCorrect": true,
        "explanation": "Level is the typical value of the data within a phase, and it dropped here."
      },
      {
        "id": "C",
        "text": "A change in variability only",
        "isCorrect": false,
        "explanation": "Spread around the typical value isn't the feature described."
      },
      {
        "id": "D",
        "text": "A change in the direction of trend",
        "isCorrect": false,
        "explanation": "Neither phase shows much trend, so trend direction didn't change."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Level refers to where the data sit on the y-axis, often summarized by the mean or median of a phase. A stable baseline near 20 followed by stable data near 8 is a clear level change. Visual analysis still weighs trend, variability, and immediacy before the BCBA draws a conclusion.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — level. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — level",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — level",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — level"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-037",
    "certification": "BCaBA",
    "question": "How should the BCaBA characterize these data for the BCBA?",
    "scenarioText": "Baseline on-task percentages range from 30% to 75%. Intervention percentages range from 45% to 80%, and the intervention mean is 10 points higher than the baseline mean.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "A clear, strong effect because the mean increased",
        "isCorrect": false,
        "explanation": "Means can differ while most individual sessions look like baseline sessions."
      },
      {
        "id": "B",
        "text": "A reversal effect, because the ranges cross",
        "isCorrect": false,
        "explanation": "Crossing ranges describe overlap, not a reversal design or effect."
      },
      {
        "id": "C",
        "text": "No data were collected during baseline",
        "isCorrect": false,
        "explanation": "Baseline clearly contains data across a wide range."
      },
      {
        "id": "D",
        "text": "Substantial overlap between phases, so the mean difference alone doesn't demonstrate a convincing effect",
        "isCorrect": true,
        "explanation": "When intervention points fall inside the baseline range, visual analysis treats the effect as weak or unclear."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Visual analysis judges the individual data points, not just phase averages, and heavy overlap means many intervention sessions were indistinguishable from baseline. A 10-point mean difference can come from a few high sessions. The BCaBA should present the overlap plainly so the BCBA can decide whether to modify the intervention or collect more data.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — overlap. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — overlap",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — overlap",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — overlap"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-038",
    "certification": "BCaBA",
    "question": "What should the BCaBA point out to the BCBA about this baseline?",
    "scenarioText": "Baseline data for independent requests run 2, 4, 5, 7, 9, 10 per session. The team is eager to start a new teaching procedure tomorrow.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Trend doesn't matter as long as IOA is high",
        "isCorrect": false,
        "explanation": "Reliable measurement and interpretable design are separate requirements."
      },
      {
        "id": "B",
        "text": "The baseline is stable, so intervention can begin with a clean comparison",
        "isCorrect": false,
        "explanation": "Data rising from 2 to 10 aren't stable by any definition."
      },
      {
        "id": "C",
        "text": "The upward trend proves the new procedure will work",
        "isCorrect": false,
        "explanation": "A baseline trend can't prove anything about a procedure that hasn't started."
      },
      {
        "id": "D",
        "text": "The baseline is already trending upward, so gains after intervention will be hard to attribute to the new procedure",
        "isCorrect": true,
        "explanation": "Improvement before intervention starts undermines a clear demonstration of effect."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A baseline trending in the therapeutic direction makes later improvement ambiguous, because the learner might have kept improving anyway. The BCBA may extend baseline, look for what's already helping, or proceed for clinical reasons with the limitation noted. The BCaBA's job is to surface the trend clearly, not to start or delay treatment independently.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — trend. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — trend",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — trend",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — trend"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-039",
    "certification": "BCaBA",
    "question": "What is the best next step for the BCaBA?",
    "scenarioText": "Baseline tantrum duration swings between 2 and 40 minutes with no clear pattern across eight sessions. Session notes mention different staff, times of day, and a recent schedule change.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Delete the highest and lowest sessions to make the baseline look stable",
        "isCorrect": false,
        "explanation": "Removing inconvenient data points misrepresents the learner's behavior."
      },
      {
        "id": "B",
        "text": "Begin the intervention immediately so the variability resolves",
        "isCorrect": false,
        "explanation": "Starting treatment on an unpredictable baseline makes effects nearly impossible to detect."
      },
      {
        "id": "C",
        "text": "Report the high variability and possible uncontrolled variables to the BCBA, who may standardize conditions or extend baseline",
        "isCorrect": true,
        "explanation": "Identifying what's driving the swings comes before a fair test of intervention."
      },
      {
        "id": "D",
        "text": "Average the sessions into one bar and treat that as the baseline",
        "isCorrect": false,
        "explanation": "An average hides the very variability the team needs to understand."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "High variability means the baseline can't yet predict what behavior will do without intervention, which is the baseline's whole purpose. Checking staff, timing, and schedule changes may reveal a controllable source of the swings. The BCBA decides whether to stabilize conditions, collect more baseline, or proceed, while the BCaBA keeps every data point honest.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Visual analysis — variability. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Visual analysis — variability",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Visual analysis — variability",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Visual analysis — variability"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-c-040",
    "certification": "BCaBA",
    "question": "How should that interval be scored, and what does this illustrate?",
    "scenarioText": "An observer uses 10-second whole intervals for looking at the teacher during instruction. In one interval the learner looks at the teacher for 9 seconds and glances at the floor for 1 second.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Not scored, which shows how whole-interval recording can underestimate duration",
        "isCorrect": true,
        "explanation": "The behavior must continue through the entire interval, so a brief break loses the interval."
      },
      {
        "id": "B",
        "text": "Scored, because the behavior occurred during most of the interval",
        "isCorrect": false,
        "explanation": "'Most of the interval' is not the whole-interval rule."
      },
      {
        "id": "C",
        "text": "Scored as half an interval to reflect the glance away",
        "isCorrect": false,
        "explanation": "Interval systems use scored or unscored, not fractions of an interval."
      },
      {
        "id": "D",
        "text": "Not scored, because whole-interval recording only applies to problem behavior",
        "isCorrect": false,
        "explanation": "Whole-interval recording is often used for desirable ongoing behavior."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Whole-interval recording requires the behavior to last through the full interval, so this interval isn't scored despite 9 seconds of looking. That's why the method tends to underestimate total duration. It's still useful when the goal is sustained behavior, provided the team understands the conservative estimate.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation: Whole-interval recording. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain C — Measurement, Data Display, and Interpretation",
    "category": "C — Measurement, Data Display, and Interpretation",
    "subCategory": "Whole-interval recording",
    "keywords": [
      "C — Measurement, Data Display, and Interpretation",
      "Whole-interval recording",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain C",
      "Whole-interval recording"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-001",
    "certification": "BCaBA",
    "question": "What is the main advantage of this arrangement?",
    "scenarioText": "A BCBA wants to compare two prompting methods for teaching similar word sets. Methods alternate across sessions in a counterbalanced order, with distinct materials signaling which method is in effect.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It proves which method will work for every learner",
        "isCorrect": false,
        "explanation": "One learner's comparison doesn't settle the question for everyone."
      },
      {
        "id": "B",
        "text": "It allows a fast comparison of treatments without withdrawing teaching or waiting for one method to finish entirely",
        "isCorrect": true,
        "explanation": "Rapid alternation puts both methods in front of the learner during the same period, so time-based explanations lose force."
      },
      {
        "id": "C",
        "text": "It eliminates the need for IOA",
        "isCorrect": false,
        "explanation": "IOA requirements don't change with the design."
      },
      {
        "id": "D",
        "text": "It requires each method to be run for several weeks before the other can begin",
        "isCorrect": false,
        "explanation": "Long sequential phases are what rapid alternation is designed to avoid."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Alternating treatments designs compare interventions efficiently because both run during the same stretch of time, separated by clear signals like different materials. Counterbalancing the order keeps time of day or session order from favoring one method. The BCaBA's careful implementation of each method exactly as written is what makes the comparison fair.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Alternating treatments design. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Alternating treatments design",
    "keywords": [
      "D — Experimental Design",
      "Alternating treatments design",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Alternating treatments design"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-002",
    "certification": "BCaBA",
    "question": "Which sequence correctly describes the logic of baseline in single-case designs?",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Baseline exists mainly to give staff practice before the real data begin",
        "isCorrect": false,
        "explanation": "Staff practice may happen, but it isn't the baseline's experimental purpose."
      },
      {
        "id": "B",
        "text": "Baseline predicts future behavior if nothing changes, later baseline or untreated tiers verify that prediction, and repeated effects provide replication",
        "isCorrect": true,
        "explanation": "Prediction, verification, and replication are the three elements that let a single case support a causal claim."
      },
      {
        "id": "C",
        "text": "Prediction comes from the intervention phase, verification from the literature, and replication from a larger sample",
        "isCorrect": false,
        "explanation": "The prediction must come from this learner's own baseline, not from other sources."
      },
      {
        "id": "D",
        "text": "Baseline proves the intervention works, intervention verifies the baseline, and IOA provides replication",
        "isCorrect": false,
        "explanation": "Baseline alone can't prove an intervention effect, and IOA checks measurement rather than replicating effects."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Baseline logic runs in three steps: a stable baseline predicts what behavior would do without intervention, returning to baseline or watching untreated tiers verifies that prediction, and reproducing the effect supplies replication. Together they substitute for the control group that single-case work doesn't use. An unstable baseline breaks the chain at its first link, which is why teams wait for a readable pattern when safety allows.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Baseline logic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Baseline logic",
    "keywords": [
      "D — Experimental Design",
      "Baseline logic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Baseline logic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-003",
    "certification": "BCaBA",
    "question": "Why does this design fit the goal?",
    "scenarioText": "A learner currently reads independently for about 4 minutes. The BCBA's plan sets reinforcement criteria at 5, then 8, then 12, then 15 minutes, moving up only after the learner meets each step steadily.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It requires returning to baseline between steps",
        "isCorrect": false,
        "explanation": "Changing criterion designs don't insert baseline phases between steps."
      },
      {
        "id": "B",
        "text": "It shapes gradual improvement, and behavior that tracks each new criterion supports the intervention's effect",
        "isCorrect": true,
        "explanation": "Stepwise criteria match a behavior the team wants to build gradually, and close tracking of each step is the evidence."
      },
      {
        "id": "C",
        "text": "It works best when behavior is expected to change all at once",
        "isCorrect": false,
        "explanation": "A single large jump would call for a different design and an unrealistic first criterion."
      },
      {
        "id": "D",
        "text": "It compares two reading programs in rapid alternation",
        "isCorrect": false,
        "explanation": "Only one program is running; nothing alternates."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Changing criterion designs suit behaviors that should improve in steps, like duration of reading or number of problems completed. Experimental control shows when behavior rises to meet each criterion and settles there until the criterion moves again. Steps that are too small or changed too often weaken the demonstration, which is why the BCBA sets the schedule in advance.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Changing criterion design. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Changing criterion design",
    "keywords": [
      "D — Experimental Design",
      "Changing criterion design",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Changing criterion design"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-004",
    "certification": "BCaBA",
    "question": "Which analysis addresses that question?",
    "scenarioText": "A package combining priming, choice-making, and a token system has worked for a semester. The BCBA now wants to know which parts are actually necessary before simplifying the plan for a new classroom.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Parametric analysis of token values",
        "isCorrect": false,
        "explanation": "Parametric analysis varies the amount of one variable rather than isolating package parts."
      },
      {
        "id": "B",
        "text": "External validity replication with new learners",
        "isCorrect": false,
        "explanation": "New learners test generality, not which component does the work."
      },
      {
        "id": "C",
        "text": "A changing criterion design for token earning",
        "isCorrect": false,
        "explanation": "Raising earning criteria in steps wouldn't reveal whether priming or choices matter."
      },
      {
        "id": "D",
        "text": "Component analysis, which tests elements of the package separately or in combinations",
        "isCorrect": true,
        "explanation": "Systematically including and omitting elements shows which ones carry the effect."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Component analysis takes an effective package apart to find which elements are necessary, which can make a plan simpler and easier for new staff to run with fidelity. It's recognition-level knowledge for a BCaBA: the BCBA designs and oversees such an analysis. Dropping components casually, without that structure, risks losing the effect without learning why.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Component analysis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Component analysis",
    "keywords": [
      "D — Experimental Design",
      "Component analysis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Component analysis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-005",
    "certification": "BCaBA",
    "question": "What is the most accurate response for the BCaBA to give, with the BCBA involved in the plan?",
    "scenarioText": "A prompting procedure works well for one 6-year-old learning handwashing at a clinic sink. A parent asks whether it will definitely work for her 15-year-old's laundry routine at home.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "No procedure ever transfers between learners",
        "isCorrect": false,
        "explanation": "Procedures often transfer; the point is that transfer must be demonstrated, not assumed."
      },
      {
        "id": "B",
        "text": "Yes, because the clinic result was clear and replicated within that learner",
        "isCorrect": false,
        "explanation": "A clear effect in one case doesn't guarantee the same effect elsewhere."
      },
      {
        "id": "C",
        "text": "The result is promising, but whether it generalizes to a different learner, skill, and setting is an external validity question that needs its own data",
        "isCorrect": true,
        "explanation": "Different learner, skill, and setting all sit outside what the original demonstration showed."
      },
      {
        "id": "D",
        "text": "External validity only matters in group research",
        "isCorrect": false,
        "explanation": "Generalization questions arise in single-case work constantly."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "External validity concerns how far a finding extends beyond the learners, behaviors, and settings actually studied. Single-case designs build that case through replication across cases, not through one strong demonstration. The honest answer pairs optimism with a plan to collect data on the teenager's own routine under the BCBA's direction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: External validity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "External validity",
    "keywords": [
      "D — Experimental Design",
      "External validity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "External validity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-006",
    "certification": "BCaBA",
    "question": "Why don't the two findings contradict each other?",
    "scenarioText": "A district report says a reading program raised the average score of 200 students. A BCaBA's own graphed data show her learner's reading rate flat for two months under the same program.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The district must have fabricated its average",
        "isCorrect": false,
        "explanation": "Nothing here suggests dishonesty; both results can be true at once."
      },
      {
        "id": "B",
        "text": "Averages and individual data measure the same thing, so one must be wrong",
        "isCorrect": false,
        "explanation": "They describe different units, the group and the individual, so both can stand."
      },
      {
        "id": "C",
        "text": "Single-case data are always more accurate than any group study",
        "isCorrect": false,
        "explanation": "Each approach answers different questions, and neither wins by default."
      },
      {
        "id": "D",
        "text": "Group averages can rise while individual learners stay flat or decline, which is why single-case data guide decisions for this learner",
        "isCorrect": true,
        "explanation": "An average summarizes many learners and can hide the ones the program didn't help."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Group designs estimate average effects, while single-case designs show what happened to a particular learner under repeated measurement. A program can help most students and still fail the child in front of you, whose flat graph is what should drive her team's next step. The BCaBA brings that individual data to the BCBA rather than deferring to the district average.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Group versus single-case designs. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Group versus single-case designs",
    "keywords": [
      "D — Experimental Design",
      "Group versus single-case designs",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Group versus single-case designs"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-007",
    "certification": "BCaBA",
    "question": "Which pairing is correct?",
    "scenarioText": "Under a BCBA's direction, a team introduces a visual schedule and measures the learner's independent transitions per day before and after the change.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Both the schedule and the transitions are dependent variables",
        "isCorrect": false,
        "explanation": "Only the measured behavior is the dependent variable."
      },
      {
        "id": "B",
        "text": "Independent variable: independent transitions; dependent variable: the visual schedule",
        "isCorrect": false,
        "explanation": "This reverses the roles; the team manipulates the schedule, not the transitions."
      },
      {
        "id": "C",
        "text": "Independent variable: the visual schedule; dependent variable: independent transitions per day",
        "isCorrect": true,
        "explanation": "The schedule is what the team introduces, and transitions are the measured behavior."
      },
      {
        "id": "D",
        "text": "The number of school days is the independent variable",
        "isCorrect": false,
        "explanation": "Days provide the timeline, not the manipulated condition."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "The independent variable is the condition the team deliberately changes, here the visual schedule. The dependent variable is the behavior measured to see whether that change mattered. Keeping the two straight matters because every design decision that follows is about isolating the effect of one on the other.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Independent and dependent variables. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Independent and dependent variables",
    "keywords": [
      "D — Experimental Design",
      "Independent and dependent variables",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Independent and dependent variables"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-008",
    "certification": "BCaBA",
    "question": "Why can't the team confidently credit the token system?",
    "scenarioText": "In the same week a token system begins, a learner also gets a new classroom aide, a medication adjustment, and a quieter seat. Disruption drops sharply.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Several changes happened together, so internal validity is threatened by confounding variables",
        "isCorrect": true,
        "explanation": "With four simultaneous changes, any of them, alone or combined, could explain the drop."
      },
      {
        "id": "B",
        "text": "The dependent variable wasn't measured often enough",
        "isCorrect": false,
        "explanation": "Measurement frequency isn't the flaw described here."
      },
      {
        "id": "C",
        "text": "The study lacks external validity because it involves one learner",
        "isCorrect": false,
        "explanation": "One learner limits generalization claims, but the immediate problem is identifying the cause."
      },
      {
        "id": "D",
        "text": "Token systems can't be studied with single-case designs",
        "isCorrect": false,
        "explanation": "Token systems are studied with single-case designs routinely."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Internal validity asks whether the independent variable, rather than something else, produced the change. When an aide, medication, seating, and tokens all change at once, the design can't separate their effects. The BCaBA should document every concurrent change in the notes so the BCBA can judge how much credit the intervention deserves.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Internal validity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Internal validity",
    "keywords": [
      "D — Experimental Design",
      "Internal validity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Internal validity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-009",
    "certification": "BCaBA",
    "question": "What pattern would support an effect of teaching?",
    "scenarioText": "A BCBA plans to teach requesting a break, requesting help, and requesting a preferred item. Baseline runs for all three, and teaching begins for one request at a time while the others stay in baseline.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Each request increases only after teaching reaches it, while untaught requests stay near baseline",
        "isCorrect": true,
        "explanation": "Change that follows the stagger, tier by tier, is the design's demonstration of control."
      },
      {
        "id": "B",
        "text": "Baseline for the third request is the shortest",
        "isCorrect": false,
        "explanation": "Later tiers need longer baselines, not shorter ones, to show they waited."
      },
      {
        "id": "C",
        "text": "The requests increase in the order of their difficulty regardless of teaching",
        "isCorrect": false,
        "explanation": "Difficulty order without regard to teaching timing doesn't test the intervention."
      },
      {
        "id": "D",
        "text": "All three requests increase as soon as the first one is taught",
        "isCorrect": false,
        "explanation": "Improvement everywhere at once suggests something other than the staggered teaching, or strong generalization the design can't separate."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "In a multiple baseline, untreated tiers act as the control while intervention starts elsewhere. When each behavior changes only after teaching reaches it, history and maturation become poor explanations because they'd have moved all tiers together. The behaviors also need to be similar enough to respond to the same intervention yet independent enough not to change together.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Multiple baseline across behaviors. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Multiple baseline across behaviors",
    "keywords": [
      "D — Experimental Design",
      "Multiple baseline across behaviors",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Multiple baseline across behaviors"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-010",
    "certification": "BCaBA",
    "question": "Which design is this, and what must the BCaBA watch for?",
    "scenarioText": "A team wants to know whether an arrival-routine checklist helps at home, at school, and at an after-school program. The BCBA staggers introduction across the three places.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Multiple baseline across settings; improvement in one setting might generalize to the others before the checklist arrives there",
        "isCorrect": true,
        "explanation": "The same behavior and intervention are staggered across places, and generalization across settings can blur the demonstration."
      },
      {
        "id": "B",
        "text": "Changing criterion; the criterion might rise too quickly",
        "isCorrect": false,
        "explanation": "No stepwise performance criterion is being raised."
      },
      {
        "id": "C",
        "text": "Multiple baseline across participants; participants might drop out",
        "isCorrect": false,
        "explanation": "There's one learner, so participants aren't the tiers."
      },
      {
        "id": "D",
        "text": "Alternating treatments; the checklist versions might be confused",
        "isCorrect": false,
        "explanation": "Nothing alternates rapidly here; each setting gets the checklist once, at different times."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Staggering one intervention across home, school, and after-school makes settings the tiers of a multiple baseline. Generalization is clinically welcome but experimentally inconvenient, because a setting that improves early can't show that the checklist caused its change. The BCaBA should report early movement in waiting tiers promptly so the BCBA can adjust timing or interpretation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Multiple baseline across settings. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Multiple baseline across settings",
    "keywords": [
      "D — Experimental Design",
      "Multiple baseline across settings",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Multiple baseline across settings"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-011",
    "certification": "BCaBA",
    "question": "What problem should the BCaBA bring to the BCBA?",
    "scenarioText": "In an alternating treatments comparison, a learner receives a highly preferred edible in morning sessions with Method A and only praise in afternoon sessions with Method B. Afternoon responding collapses below its earlier baseline.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "A ceiling effect in Method A",
        "isCorrect": false,
        "explanation": "The concern is depressed responding in one condition, not a measure running out of room."
      },
      {
        "id": "B",
        "text": "Attrition from afternoon sessions",
        "isCorrect": false,
        "explanation": "The learner is present; responding, not attendance, changed."
      },
      {
        "id": "C",
        "text": "Possible multiple treatment interference, where experiencing one condition changes responding in the other",
        "isCorrect": true,
        "explanation": "Contrast between a rich morning and a lean afternoon can suppress afternoon behavior beyond what Method B alone would produce."
      },
      {
        "id": "D",
        "text": "Maturation across the school day",
        "isCorrect": false,
        "explanation": "Development doesn't explain an afternoon collapse tied to the morning condition."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "When treatments alternate closely, each can color the other through contrast or carryover, and a lean condition can look worse than it would on its own. That interference threatens the comparison the design was built to make. The BCBA may separate sessions further, equate reinforcers, or choose a different design once the BCaBA surfaces the pattern.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Multiple treatment interference. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Multiple treatment interference",
    "keywords": [
      "D — Experimental Design",
      "Multiple treatment interference",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Multiple treatment interference"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-012",
    "certification": "BCaBA",
    "question": "What kind of analysis is this?",
    "scenarioText": "A BCBA is studying how reinforcement frequency affects on-task behavior. Across conditions, the learner can earn a break every 2 minutes, every 5 minutes, or every 10 minutes, with everything else held constant.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Parametric analysis, because different values of one independent variable are being compared",
        "isCorrect": true,
        "explanation": "Two, five, and ten minutes are values of the same variable, reinforcement frequency."
      },
      {
        "id": "B",
        "text": "A history effect",
        "isCorrect": false,
        "explanation": "History is a threat to validity, not a planned analysis."
      },
      {
        "id": "C",
        "text": "Component analysis, because breaks have several parts",
        "isCorrect": false,
        "explanation": "No package elements are being added or removed; one variable changes in amount."
      },
      {
        "id": "D",
        "text": "A multiple baseline across settings",
        "isCorrect": false,
        "explanation": "The setting stays the same while the schedule value changes."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Parametric analysis asks how much of a variable is needed by comparing its values, here break frequency, while holding the rest of the arrangement constant. The result can guide a practical schedule that maintains behavior without constant breaks. As with component analysis, the BCaBA implements and measures carefully while the BCBA directs the experimental question.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Parametric analysis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Parametric analysis",
    "keywords": [
      "D — Experimental Design",
      "Parametric analysis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Parametric analysis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-013",
    "certification": "BCaBA",
    "question": "Why is this ABAB pattern convincing?",
    "scenarioText": "Disruption is high in baseline, drops when a break card system starts, rises when the BCBA briefly returns to baseline conditions for a planned check, and drops again when the system is reinstated.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Because the learner experienced the intervention twice as long as baseline",
        "isCorrect": false,
        "explanation": "Phase length isn't what makes the pattern persuasive."
      },
      {
        "id": "B",
        "text": "Because four phases always guarantee internal validity",
        "isCorrect": false,
        "explanation": "Four phases with messy, overlapping data would convince no one."
      },
      {
        "id": "C",
        "text": "Because baseline data were collected first",
        "isCorrect": false,
        "explanation": "Baseline first is standard, but a single AB would remain weak."
      },
      {
        "id": "D",
        "text": "Because behavior tracked the presence and absence of the intervention, replicating the effect within the same learner",
        "isCorrect": true,
        "explanation": "Change that appears, reverses, and reappears with the condition is hard to explain by coincidence or outside events."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A reversal design earns its strength from replication: the effect shows up each time the intervention is present and fades when it isn't. Outside events would have to line up with every phase change to explain that pattern, which becomes implausible. The design still needs stable, separated data in each phase to deliver that argument.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Reversal design logic. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Reversal design logic",
    "keywords": [
      "D — Experimental Design",
      "Reversal design logic",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Reversal design logic"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-014",
    "certification": "BCaBA",
    "question": "Which design should the BCaBA expect the BCBA to favor, and why?",
    "scenarioText": "A BCBA and BCaBA are planning how to evaluate teaching of a new communication skill. Once the learner acquires the skill, it won't disappear if teaching stops, and the team also doesn't want to remove effective instruction.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Multiple baseline, because it doesn't require behavior to return to baseline or effective teaching to be withdrawn",
        "isCorrect": true,
        "explanation": "Staggered introduction across skills, settings, or learners demonstrates control while teaching, once started, stays in place."
      },
      {
        "id": "B",
        "text": "A single AB comparison, because it provides the strongest control",
        "isCorrect": false,
        "explanation": "One AB comparison leaves history and maturation as live rival explanations."
      },
      {
        "id": "C",
        "text": "Alternating treatments with no signals between conditions",
        "isCorrect": false,
        "explanation": "Unsignaled alternation would confuse the learner and the comparison alike."
      },
      {
        "id": "D",
        "text": "ABAB reversal, because learned skills reverse cleanly",
        "isCorrect": false,
        "explanation": "Acquired skills typically persist, so a reversal phase wouldn't show the expected return to baseline."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Reversal designs assume behavior will track conditions, an assumption that fails for irreversible learning and raises ethical concerns besides. Multiple baseline designs were developed for exactly this situation, demonstrating control through staggered starts instead of withdrawal. The BCaBA can contribute by identifying suitable tiers and keeping baseline measurement going until the BCBA signals each start.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Selecting a design. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Selecting a design",
    "keywords": [
      "D — Experimental Design",
      "Selecting a design",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Selecting a design"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-015",
    "certification": "BCaBA",
    "question": "What is the main consequence for the design?",
    "scenarioText": "A multiple baseline across three participants is underway under a BCBA's direction. Before intervention reaches the third participant, that family moves out of state.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Internal validity improves because fewer participants means less variability",
        "isCorrect": false,
        "explanation": "Fewer replications weaken, rather than strengthen, the argument."
      },
      {
        "id": "B",
        "text": "The design loses a planned replication, weakening the demonstration and the case for generality",
        "isCorrect": true,
        "explanation": "Each tier is a replication opportunity, and attrition removes one before it can contribute."
      },
      {
        "id": "C",
        "text": "The baseline data for the first two participants must be discarded",
        "isCorrect": false,
        "explanation": "The completed tiers remain usable; the demonstration is simply thinner."
      },
      {
        "id": "D",
        "text": "The remaining two tiers become a reversal design",
        "isCorrect": false,
        "explanation": "Losing a tier doesn't turn staggered baselines into a withdrawal design."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Attrition costs a single-case design its replications, which are the design's main source of confidence. Two tiers can still show an effect, but the BCBA may add a participant or treat conclusions more cautiously. Reporting the loss and its timing matters, especially if families who leave differ from those who stay.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Threats to validity — attrition. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Threats to validity — attrition",
    "keywords": [
      "D — Experimental Design",
      "Threats to validity — attrition",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Threats to validity — attrition"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-016",
    "certification": "BCaBA",
    "question": "Which threat to internal validity does the transfer represent?",
    "scenarioText": "A learner's aggression falls to near zero in the first intervention week. That same week, a classmate who frequently teased him transferred to another school.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Testing",
        "isCorrect": false,
        "explanation": "Testing involves effects of repeated measurement itself."
      },
      {
        "id": "B",
        "text": "Instrumentation",
        "isCorrect": false,
        "explanation": "Instrumentation concerns changes in how behavior is measured."
      },
      {
        "id": "C",
        "text": "History, because an outside event coincided with the intervention",
        "isCorrect": true,
        "explanation": "A specific event outside the intervention offers a rival explanation for the drop."
      },
      {
        "id": "D",
        "text": "Maturation",
        "isCorrect": false,
        "explanation": "Maturation is change within the learner over time, like development or fatigue."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "History threats are events outside the intervention that occur alongside it and could explain the change. Losing a teasing classmate is exactly the kind of event that competes with the treatment explanation. Careful session notes about such events let the BCBA weigh them instead of discovering them months later.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Threats to validity — history. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Threats to validity — history",
    "keywords": [
      "D — Experimental Design",
      "Threats to validity — history",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Threats to validity — history"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-017",
    "certification": "BCaBA",
    "question": "Which threat should the BCaBA flag for the BCBA?",
    "scenarioText": "Halfway through a study, a clinic replaces its paper interval sheets with an app that uses shorter intervals and a slightly different definition prompt. Recorded engagement jumps that same week.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "External validity",
        "isCorrect": false,
        "explanation": "The concern is whether the change is real, not whether it generalizes."
      },
      {
        "id": "B",
        "text": "Consistency across phases",
        "isCorrect": false,
        "explanation": "Consistency describes data patterns, not a threat created by new tools."
      },
      {
        "id": "C",
        "text": "Maturation of the learners",
        "isCorrect": false,
        "explanation": "Learners don't all mature in the same week the app arrives."
      },
      {
        "id": "D",
        "text": "Instrumentation, because the measurement system changed mid-study",
        "isCorrect": true,
        "explanation": "New intervals and a new prompt can shift the numbers without any change in behavior."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Instrumentation threats arise when the tools or rules of measurement change during a study, because data before and after the change may not be comparable. Shorter intervals and a reworded prompt are more than enough to move engagement percentages. Measurement systems should stay constant across phases, and any unavoidable change belongs in the record with IOA rechecked.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Threats to validity — instrumentation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Threats to validity — instrumentation",
    "keywords": [
      "D — Experimental Design",
      "Threats to validity — instrumentation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Threats to validity — instrumentation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-018",
    "certification": "BCaBA",
    "question": "What rival explanation should the team take seriously?",
    "scenarioText": "A language program for a 2-year-old runs for eight months with no comparison condition. Her vocabulary grows steadily the whole time.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Reactivity to the clipboard",
        "isCorrect": false,
        "explanation": "Clipboard reactivity wouldn't produce steady growth across eight months."
      },
      {
        "id": "B",
        "text": "A ceiling effect in vocabulary counts",
        "isCorrect": false,
        "explanation": "Nothing suggests the measure ran out of room to grow."
      },
      {
        "id": "C",
        "text": "Maturation, because toddlers' language typically develops over eight months even without a program",
        "isCorrect": true,
        "explanation": "Normal development over a long period can mimic a treatment effect."
      },
      {
        "id": "D",
        "text": "Attrition, because the program lasted a long time",
        "isCorrect": false,
        "explanation": "Attrition means participants leaving, and this child stayed."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Maturation covers natural changes in the learner over time, and eight months is a large slice of a toddler's development. Designs that stagger or withdraw intervention help separate program effects from growing up. The BCaBA should present the growth honestly while noting that this arrangement can't isolate the program's contribution.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Threats to validity — maturation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Threats to validity — maturation",
    "keywords": [
      "D — Experimental Design",
      "Threats to validity — maturation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Threats to validity — maturation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-019",
    "certification": "BCaBA",
    "question": "Which threat best explains the climbing scores?",
    "scenarioText": "Students take the same 20-item social skills quiz every Friday. Scores climb steadily, and several students say they've memorized which answers the quiz wants, although playground behavior looks unchanged.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "History",
        "isCorrect": false,
        "explanation": "No outside event is described; the quiz itself is doing the work."
      },
      {
        "id": "B",
        "text": "Testing, because repeated exposure to the same measure is changing performance on it",
        "isCorrect": true,
        "explanation": "Practice and memorization from repeated testing can raise scores without real behavior change."
      },
      {
        "id": "C",
        "text": "Multiple treatment interference",
        "isCorrect": false,
        "explanation": "Only one condition is in place, so treatments can't be interfering with each other."
      },
      {
        "id": "D",
        "text": "Attrition",
        "isCorrect": false,
        "explanation": "The students haven't left the study."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Testing effects occur when the measurement procedure itself changes later scores, as repeated identical quizzes teach students the expected answers. The unchanged playground behavior is the warning sign that scores and skills have parted ways. Direct observation of the actual behavior, which the BCBA can arrange, avoids most of this problem.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Threats to validity — testing. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Threats to validity — testing",
    "keywords": [
      "D — Experimental Design",
      "Threats to validity — testing",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Threats to validity — testing"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-d-020",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to that suggestion?",
    "scenarioText": "A self-injury intervention has reduced head hitting from 30 instances a day to near zero. A colleague suggests withdrawing it for a week to prove the intervention is responsible.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Withdraw the intervention for one day instead of a week without telling anyone",
        "isCorrect": false,
        "explanation": "A shorter unapproved withdrawal is still an unapproved risk to the learner."
      },
      {
        "id": "B",
        "text": "Run the withdrawal, since experimental control comes first",
        "isCorrect": false,
        "explanation": "Experimental elegance never outranks the learner's safety."
      },
      {
        "id": "C",
        "text": "Stop collecting data so the question doesn't arise",
        "isCorrect": false,
        "explanation": "Abandoning measurement harms ongoing clinical decisions."
      },
      {
        "id": "D",
        "text": "Raise the concern with the BCBA and not withdraw an effective treatment for dangerous behavior merely to demonstrate control; other designs or existing data can support decisions",
        "isCorrect": true,
        "explanation": "Reinstating conditions known to produce serious self-injury isn't justified by curiosity about causation."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Reversal logic has real ethical limits when withdrawal predictably brings back dangerous behavior. Teams can rely on the existing demonstration, use designs that don't require removing effective treatment, or test components in safer ways the BCBA approves. The BCaBA's role is to flag the risk clearly, not to run or quietly shorten a withdrawal.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design: Withdrawal ethics. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain D — Experimental Design",
    "category": "D — Experimental Design",
    "subCategory": "Withdrawal ethics",
    "keywords": [
      "D — Experimental Design",
      "Withdrawal ethics",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain D",
      "Withdrawal ethics"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-001",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to the request to run cases independently after her supervisor leaves?",
    "scenarioText": "A BCaBA's supervising BCBA leaves the agency, and the owner asks the BCaBA to keep running all cases independently for a few months until a replacement is hired.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Explain that she cannot practice without BCBA supervision and help arrange qualified interim supervision or transition of cases",
        "isCorrect": true,
        "explanation": "A BCaBA must work under BCBA supervision; continuity must be arranged within that requirement."
      },
      {
        "id": "B",
        "text": "Continue, but document that the owner authorized it",
        "isCorrect": false,
        "explanation": "An employer's authorization cannot override certification and ethics requirements."
      },
      {
        "id": "C",
        "text": "Continue only the cases that seem to be going well",
        "isCorrect": false,
        "explanation": "The requirement applies to all practice, not only difficult cases."
      },
      {
        "id": "D",
        "text": "Continue independently because the clients already know her",
        "isCorrect": false,
        "explanation": "Client familiarity does not waive the supervision requirement."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "BCaBA practice requires ongoing supervision by a qualified BCBA, regardless of employer pressure or how smoothly cases appear to be running. The BCaBA should protect continuity by helping secure interim supervision or an orderly transition. Documenting the owner's instruction does not make unsupervised practice ethical.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: BCBA supervision requirement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "BCBA supervision requirement",
    "keywords": [
      "E — Ethical and Professional Issues",
      "BCBA supervision requirement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "BCBA supervision requirement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-002",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about billing for the session that ended 40 minutes early?",
    "scenarioText": "A session ends 40 minutes early because a child becomes ill. The agency's scheduler tells the BCaBA to bill the full scheduled time since the slot was reserved.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Bill only for services actually provided, following payer and agency rules, and document what occurred",
        "isCorrect": true,
        "explanation": "Billing must reflect services actually provided and be accurately documented."
      },
      {
        "id": "B",
        "text": "Bill the full time but note the illness in the record",
        "isCorrect": false,
        "explanation": "A note does not make an inaccurate claim accurate."
      },
      {
        "id": "C",
        "text": "Split the difference and bill part of the unused time",
        "isCorrect": false,
        "explanation": "Partial billing for undelivered time is still inaccurate."
      },
      {
        "id": "D",
        "text": "Bill the full time because the slot could not be refilled",
        "isCorrect": false,
        "explanation": "A reserved slot is not a delivered service."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior analysts bill truthfully and only for services actually delivered, in line with payer and legal requirements. An early ending, however inconvenient, does not create billable service time. Accurate documentation should match the claim submitted.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Billing accuracy. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Billing accuracy",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Billing accuracy",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Billing accuracy"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-003",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to the child's repeated avoidance and distress during that program?",
    "scenarioText": "A nonspeaking child whose parent has consented to services begins pushing materials away, crying, and moving to the door whenever a particular teaching program starts.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Continue unchanged because parental consent settles the matter",
        "isCorrect": false,
        "explanation": "Guardian consent does not erase the obligation to monitor the client's assent."
      },
      {
        "id": "B",
        "text": "Add a larger reinforcer so the child tolerates the program",
        "isCorrect": false,
        "explanation": "A bigger reinforcer may mask distress without addressing why assent was withdrawn."
      },
      {
        "id": "C",
        "text": "Record the behavior as noncompliance and increase prompting",
        "isCorrect": false,
        "explanation": "Increasing demands ignores the child's communication and dignity."
      },
      {
        "id": "D",
        "text": "Treat the behavior as possible assent withdrawal, pause the program, and review the approach with the supervising BCBA",
        "isCorrect": true,
        "explanation": "Pushing away, crying, and leaving may communicate withdrawal of assent and require review."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts obtain guardian consent where required and also seek and monitor the client's assent, including nonvocal indications. Repeated avoidance and distress should prompt a pause and a BCBA-led review of goals, methods, and conditions. Simply increasing reinforcement or prompting treats communication as an obstacle rather than information.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Client assent. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Client assent",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Client assent",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Client assent"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-004",
    "certification": "BCaBA",
    "question": "What should the BCaBA do when pressured to keep intensive hours the client no longer needs?",
    "scenarioText": "Data show a client has met his goals and no longer needs intensive hours, but the agency director pressures the BCaBA to recommend keeping hours high to protect revenue.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Let the family decide hours without clinical input",
        "isCorrect": false,
        "explanation": "Families deserve honest clinical guidance, not silence."
      },
      {
        "id": "B",
        "text": "Base her input on the client's needs and data, raise the conflict with her BCBA, and refuse to misrepresent medical or clinical necessity",
        "isCorrect": true,
        "explanation": "The client's best interests and truthful representation come before employer revenue."
      },
      {
        "id": "C",
        "text": "Keep hours high but add easy goals to fill time",
        "isCorrect": false,
        "explanation": "Manufactured goals still misrepresent need."
      },
      {
        "id": "D",
        "text": "Recommend the hours the director wants",
        "isCorrect": false,
        "explanation": "Revenue is not a clinical justification."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavior analysts act in the client's best interest and represent service needs truthfully, even under organizational pressure. Hours should follow assessment and progress data under BCBA direction, not revenue targets. Adding filler goals is another form of the same misrepresentation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Client best interest vs employer pressure. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Client best interest vs employer pressure",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Client best interest vs employer pressure",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Client best interest vs employer pressure"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-005",
    "certification": "BCaBA",
    "question": "How should the BCaBA handle the conflicting communication recommendations?",
    "scenarioText": "A speech-language pathologist recommends a communication system that differs from the one in the behavior plan. The family asks the BCaBA which professional is right.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "With consent, coordinate with the speech-language pathologist and the BCBA so the team can align recommendations around the client's needs",
        "isCorrect": true,
        "explanation": "Consented collaboration keeps recommendations consistent and client-centered."
      },
      {
        "id": "B",
        "text": "Change the behavior plan on her own to match the speech recommendation",
        "isCorrect": false,
        "explanation": "Final plan changes require BCBA direction, not unilateral action."
      },
      {
        "id": "C",
        "text": "Tell the family to ignore the speech recommendation",
        "isCorrect": false,
        "explanation": "Dismissing another discipline harms coordinated care."
      },
      {
        "id": "D",
        "text": "Ask the family to choose one provider and drop the other",
        "isCorrect": false,
        "explanation": "Forcing a choice deprives the client of needed expertise."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior analysts collaborate with other professionals in the client's best interest, sharing information with appropriate consent. Conflicting recommendations call for team discussion and BCBA-led plan decisions, not rivalry. The BCaBA should not unilaterally rewrite the plan or tell the family to discard another discipline.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Collaborating with professionals. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Collaborating with professionals",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Collaborating with professionals",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Collaborating with professionals"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-006",
    "certification": "BCaBA",
    "question": "What should she do about the reasonable suspicion of child abuse?",
    "scenarioText": "During a home session, a BCaBA observes injuries and statements that give her reasonable suspicion a child is being abused by someone in the home.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Confront the suspected person and report only if he admits it",
        "isCorrect": false,
        "explanation": "Investigation and confrontation are not her role and may increase danger."
      },
      {
        "id": "B",
        "text": "Follow mandatory reporting law and organizational procedure promptly, sharing only the information required, and involve her supervisor",
        "isCorrect": true,
        "explanation": "Reasonable suspicion triggers mandatory reporting duties; disclosure should be limited to what is required."
      },
      {
        "id": "C",
        "text": "Wait for proof before telling anyone",
        "isCorrect": false,
        "explanation": "Mandatory reporting is based on reasonable suspicion, not proof."
      },
      {
        "id": "D",
        "text": "Keep it confidential because she learned it during services",
        "isCorrect": false,
        "explanation": "Confidentiality has legal and safety limits that clients should be told about in advance."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Confidentiality is not absolute when law or serious safety concerns require disclosure, and those limits belong in the initial consent discussion. Suspected child abuse must be reported promptly under applicable law, with only necessary information shared. Waiting for proof or investigating personally endangers the child.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Confidentiality — disclosure limits. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Confidentiality — disclosure limits",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Confidentiality — disclosure limits",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Confidentiality — disclosure limits"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-007",
    "certification": "BCaBA",
    "question": "What is the ethical choice?",
    "scenarioText": "A BCaBA needs to finish session notes at home. Her agency provides an encrypted, access-controlled records system, but emailing documents to her personal account would be faster.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Print the records and take them home in a sealed folder",
        "isCorrect": false,
        "explanation": "Removing paper records creates loss and unauthorized-access risks when a secure system exists."
      },
      {
        "id": "B",
        "text": "Email them if client names are replaced with initials",
        "isCorrect": false,
        "explanation": "Initials can still identify a client in context and do not secure the record."
      },
      {
        "id": "C",
        "text": "Email the notes and delete them after finishing",
        "isCorrect": false,
        "explanation": "Deletion afterward does not undo the insecure transmission and storage."
      },
      {
        "id": "D",
        "text": "Use only the agency's secure system and keep client information out of personal accounts",
        "isCorrect": true,
        "explanation": "Confidential records belong in secure, authorized systems with controlled access."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts safeguard confidential information and use secure methods for storing and transmitting records. Personal email and unsecured paper copies expose clients to avoidable privacy risks, even when names are shortened. Convenience does not justify bypassing an available secure system.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Confidentiality — records. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Confidentiality — records",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Confidentiality — records",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Confidentiality — records"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-008",
    "certification": "BCaBA",
    "question": "What is the central ethical problem?",
    "scenarioText": "A BCaBA owns part of a tutoring company and routinely steers her therapy families to it without mentioning her ownership or other options.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Families should never receive referrals",
        "isCorrect": false,
        "explanation": "Appropriate referrals are part of good care."
      },
      {
        "id": "B",
        "text": "An undisclosed financial conflict of interest may influence her recommendations",
        "isCorrect": true,
        "explanation": "Hidden financial benefit compromises, or appears to compromise, professional judgment."
      },
      {
        "id": "C",
        "text": "The problem exists only if the tutoring is poor quality",
        "isCorrect": false,
        "explanation": "Even good services do not remove the conflict."
      },
      {
        "id": "D",
        "text": "Tutoring and behavior analysis can never be combined",
        "isCorrect": false,
        "explanation": "The services themselves are not inherently incompatible."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Financial interests that could influence recommendations must be avoided or, where unavoidable, disclosed and managed so the client's interests stay primary. Secretly profiting from referrals breaches that duty regardless of the tutoring quality. Families deserve to know about the interest and about alternatives.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Conflicts of interest — referrals. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Conflicts of interest — referrals",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Conflicts of interest — referrals",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Conflicts of interest — referrals"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-009",
    "certification": "BCaBA",
    "question": "What is required before the procedure begins?",
    "scenarioText": "Midway through services, the team proposes adding a restrictive procedure that was not part of the original plan the guardian approved.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A BCBA-led discussion of rationale, risks, benefits, and alternatives, with specific informed consent and ongoing assent monitoring",
        "isCorrect": true,
        "explanation": "Significant changes, especially restrictive ones, need specific disclosure and consent."
      },
      {
        "id": "B",
        "text": "Nothing, because the original consent covered all future changes",
        "isCorrect": false,
        "explanation": "General consent does not automatically cover materially different, higher-risk procedures."
      },
      {
        "id": "C",
        "text": "Verbal agreement from the RBT who will implement it",
        "isCorrect": false,
        "explanation": "Implementer agreement is not client or guardian consent."
      },
      {
        "id": "D",
        "text": "A note in the file after the first week of use",
        "isCorrect": false,
        "explanation": "Consent must come before, not after, implementation."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Informed consent must be revisited when services change in material ways, and restrictive procedures demand particular care. The guardian needs the rationale, risks, benefits, safeguards, and alternatives before deciding. Relying on an old general form would leave the decision uninformed.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Consent for new procedures. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Consent for new procedures",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Consent for new procedures",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Consent for new procedures"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-010",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the eye-contact goal that conflicts with the family's values?",
    "scenarioText": "A family explains that eye contact with adults is considered disrespectful in their culture, but the current program rewards their child for sustained eye contact during greetings.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Keep the program but stop mentioning it in reports",
        "isCorrect": false,
        "explanation": "Hiding the program violates honesty and collaboration."
      },
      {
        "id": "B",
        "text": "Bring the family's values to the BCBA and collaborate on a greeting goal that respects the family's culture and the child's needs",
        "isCorrect": true,
        "explanation": "Cultural humility means learning from the family and adapting goals with supervisory input."
      },
      {
        "id": "C",
        "text": "Ask the family to set aside their values during therapy",
        "isCorrect": false,
        "explanation": "Therapy should not require families to abandon their values for a nonessential target."
      },
      {
        "id": "D",
        "text": "Keep the goal because eye contact is a standard social skill",
        "isCorrect": false,
        "explanation": "A common goal is not automatically an appropriate goal for every client."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavior analysts practice cultural humility, learn how culture shapes goals and acceptable procedures, and involve clients and families in decisions. A greeting can be taught in ways that honor family values. Standard practice does not override the client's cultural context.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Cultural humility. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Cultural humility",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Cultural humility",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Cultural humility"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-011",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the hallway discussion of the student's toileting program?",
    "scenarioText": "A toileting program for an older student is being discussed by staff in a busy hallway where other students can hear details.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ask staff to speak more quietly in the same hallway",
        "isCorrect": false,
        "explanation": "Quieter talk in a public place still risks disclosure."
      },
      {
        "id": "B",
        "text": "Move the discussion to a private setting and share details only with those who need them",
        "isCorrect": true,
        "explanation": "Privacy and dignity require a private setting and need-to-know sharing."
      },
      {
        "id": "C",
        "text": "Use the student's initials and continue in the hallway",
        "isCorrect": false,
        "explanation": "Initials rarely protect identity in a school context."
      },
      {
        "id": "D",
        "text": "Join in, since staff need to coordinate",
        "isCorrect": false,
        "explanation": "Coordination does not require a public setting."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Clients have a right to dignity and privacy, especially around sensitive care routines. Sensitive discussions belong in private settings with only the people who need the information. Initials or lowered voices in a hallway do not reliably protect the student.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Dignity and privacy. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Dignity and privacy",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Dignity and privacy",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Dignity and privacy"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-012",
    "certification": "BCaBA",
    "question": "What should the BCaBA advocate?",
    "scenarioText": "An agency wants a BCaBA to stop services for a client immediately because the family frequently questions recommendations, although the client still needs support and no alternative provider is in place.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A planned process with the BCBA that addresses barriers, gives reasonable notice, and supports transition so the client is not abandoned",
        "isCorrect": true,
        "explanation": "Discontinuation requires planning, notice, and transition support."
      },
      {
        "id": "B",
        "text": "Continuing forever regardless of whether services can be delivered effectively",
        "isCorrect": false,
        "explanation": "Services may end appropriately when they cannot be effective, but only through a proper process."
      },
      {
        "id": "C",
        "text": "Immediate discharge to end the conflict",
        "isCorrect": false,
        "explanation": "Family questions are not grounds for abrupt abandonment."
      },
      {
        "id": "D",
        "text": "Reducing sessions quietly until the family quits",
        "isCorrect": false,
        "explanation": "Quietly forcing a family out is dishonest and harmful."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior analysts do not abandon clients. When services must end, they work with the supervisor to address barriers, provide reasonable notice, and support transition to other services where possible. Neither abrupt discharge nor indefinite ineffective service meets that standard.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Discontinuing services. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Discontinuing services",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Discontinuing services",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Discontinuing services"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-013",
    "certification": "BCaBA",
    "question": "How should the BCaBA handle this?",
    "scenarioText": "An RBT tells the BCaBA he forgot to collect data during a busy session and has filled in plausible numbers so the graph will not have a gap.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Average the fabricated numbers with other sessions",
        "isCorrect": false,
        "explanation": "Averaging does not turn invented numbers into observations."
      },
      {
        "id": "B",
        "text": "Leave the numbers because gaps make graphs hard to read",
        "isCorrect": false,
        "explanation": "Graph appearance never justifies fabricated data."
      },
      {
        "id": "C",
        "text": "Keep the data if the RBT believes it is close to what happened",
        "isCorrect": false,
        "explanation": "Belief that numbers are close is not measurement."
      },
      {
        "id": "D",
        "text": "Remove or clearly correct the fabricated data, document the missing data honestly, retrain the RBT, and inform the BCBA",
        "isCorrect": true,
        "explanation": "Records must be truthful; missing data should be shown as missing and the practice corrected through supervision."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Clinical decisions depend on trustworthy data, so fabricated entries must not remain in the record as observations. The BCaBA should correct the record transparently, address the behavior through training and supervision, and involve the BCBA. An honest gap is far safer than plausible invention.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Documentation accuracy. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Documentation accuracy",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Documentation accuracy",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Documentation accuracy"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-014",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to the request to provide and bill an unproven treatment as behavior-analytic therapy?",
    "scenarioText": "A parent asks the BCaBA to add an unproven treatment that promises rapid cures and to record it as behavior-analytic therapy for insurance.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Explain respectfully that she can only provide and bill for evidence-based services within the plan, and discuss the request and alternatives with the BCBA",
        "isCorrect": true,
        "explanation": "Services and billing must be evidence-based, truthful, and within scope and the supervised plan."
      },
      {
        "id": "B",
        "text": "Provide it but label it differently in notes",
        "isCorrect": false,
        "explanation": "Relabeling is still misrepresentation."
      },
      {
        "id": "C",
        "text": "Tell the parent the treatment is dangerous without knowing anything about it",
        "isCorrect": false,
        "explanation": "Claims about danger should also be accurate and evidence-based."
      },
      {
        "id": "D",
        "text": "Add it to keep the family happy",
        "isCorrect": false,
        "explanation": "Family preference does not authorize unproven treatment billed as something else."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior analysts base services on scientific evidence and describe and bill them truthfully. A BCaBA can listen respectfully, share what is and is not known, and involve the BCBA in discussing alternatives. She cannot deliver an unproven procedure under a behavior-analytic label.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Evidence-based practice. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Evidence-based practice",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Evidence-based practice",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Evidence-based practice"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-015",
    "certification": "BCaBA",
    "question": "What is the most ethical response?",
    "scenarioText": "At the holidays, a client's parent offers the BCaBA an expensive watch, saying the family wants to thank her for extra effort.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Accept it and avoid telling the supervisor",
        "isCorrect": false,
        "explanation": "Secrecy compounds the problem."
      },
      {
        "id": "B",
        "text": "Accept it and give the family extra sessions in return",
        "isCorrect": false,
        "explanation": "Trading services for a gift is a clear conflict and may also involve improper billing."
      },
      {
        "id": "C",
        "text": "Accept it so the family does not feel rejected",
        "isCorrect": false,
        "explanation": "Avoiding awkwardness does not justify a gift that could influence professional judgment."
      },
      {
        "id": "D",
        "text": "Thank the family warmly, explain she cannot accept valuable gifts, and follow agency and supervisor guidance",
        "isCorrect": true,
        "explanation": "Valuable gifts create conflicts of interest and should be declined graciously."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts do not accept gifts that could influence, or appear to influence, professional decisions. An expensive watch is well beyond a token of appreciation and should be declined with thanks and a clear explanation. Accepting secretly or reciprocating with services makes the conflict worse.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Gifts. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Gifts",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Gifts",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Gifts"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-016",
    "certification": "BCaBA",
    "question": "What should the BCaBA do after observing a procedure that causes bruising and panic?",
    "scenarioText": "A BCaBA observes another provider using a procedure with her client that repeatedly causes bruising and panic, and the provider insists it is necessary for compliance.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Document what she observed, promptly involve her BCBA supervisor, and take appropriate steps to protect the client and address the harmful practice",
        "isCorrect": true,
        "explanation": "Observed harm requires prompt documentation, supervisory involvement, and protective action."
      },
      {
        "id": "B",
        "text": "Tell the family privately but avoid involving her supervisor or the provider's organization",
        "isCorrect": false,
        "explanation": "A private comment alone is insufficient and bypasses needed oversight."
      },
      {
        "id": "C",
        "text": "Wait for the next quarterly meeting to mention it",
        "isCorrect": false,
        "explanation": "Delay leaves the client exposed to continued harm."
      },
      {
        "id": "D",
        "text": "Say nothing because the procedure belongs to another discipline",
        "isCorrect": false,
        "explanation": "Disciplinary boundaries do not cancel the duty to protect the client from harm."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior analysts act to protect clients when they encounter harmful interventions, even when another professional delivers them. Prompt documentation and escalation through the supervising BCBA and appropriate organizational channels are required. Waiting or treating the matter as someone else's discipline leaves the client at risk.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Harmful interventions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Harmful interventions",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Harmful interventions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Harmful interventions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-017",
    "certification": "BCaBA",
    "question": "What is the BCaBA's responsibility?",
    "scenarioText": "Six months of data show no progress on a client's central goals, yet the same plan continues unchanged because the schedule is convenient.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Change the goals to ones the client has already met",
        "isCorrect": false,
        "explanation": "Lowering goals to manufacture success misrepresents progress."
      },
      {
        "id": "B",
        "text": "Bring the data to the BCBA promptly and support reassessment and revision, or referral if the team cannot meet the client's needs",
        "isCorrect": true,
        "explanation": "Data showing no progress require supervisory review and meaningful change."
      },
      {
        "id": "C",
        "text": "Keep implementing the plan without comment",
        "isCorrect": false,
        "explanation": "Silence allows ineffective services to continue at the client's expense."
      },
      {
        "id": "D",
        "text": "Tell the family progress is happening but is hard to measure",
        "isCorrect": false,
        "explanation": "Claiming unmeasurable progress contradicts the data."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavior analysts monitor effectiveness and act when interventions are not producing benefit. The BCaBA should surface the data to the BCBA, support reassessment and revision, and consider referral if needed. Convenience, cosmetic goal changes, and reassuring claims do not serve the client.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Ineffective interventions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Ineffective interventions",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Ineffective interventions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Ineffective interventions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-018",
    "certification": "BCaBA",
    "question": "What is a reasonable first step?",
    "scenarioText": "A BCaBA notices a colleague RBT occasionally describing himself to parents as a 'behavior analyst.' No client harm has occurred, and the RBT seems unaware the title is inaccurate.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ignore it because parents do not understand titles anyway",
        "isCorrect": false,
        "explanation": "Inaccurate titles mislead families and must be corrected."
      },
      {
        "id": "B",
        "text": "Address it directly and through supervision, clarifying the correct title and monitoring that it stops",
        "isCorrect": true,
        "explanation": "Direct correction with supervisory follow-up fits a remediable concern with no harm."
      },
      {
        "id": "C",
        "text": "Immediately file a formal complaint without speaking to anyone",
        "isCorrect": false,
        "explanation": "A minor, apparently unknowing error can often be corrected informally first."
      },
      {
        "id": "D",
        "text": "Tell parents the RBT cannot be trusted",
        "isCorrect": false,
        "explanation": "Undermining the colleague does not correct the behavior professionally."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "When a concern appears minor, remediable, and not harmful, informal resolution through direct discussion and supervision is often appropriate. The BCaBA should still ensure the misrepresentation stops and escalate if it continues. Ignoring it or disparaging the colleague serves neither families nor professional standards.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Informal resolution. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Informal resolution",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Informal resolution",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Informal resolution"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-019",
    "certification": "BCaBA",
    "question": "What does this situation show about consent?",
    "scenarioText": "Before services begin, a parent signs a general intake form but later says nobody explained what data will be collected, who will see it, or what procedures might be used.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The parent should be given the agency handbook to read on her own",
        "isCorrect": false,
        "explanation": "Handing over a handbook does not ensure understanding or answer the parent's questions."
      },
      {
        "id": "B",
        "text": "Consent matters only for restrictive procedures",
        "isCorrect": false,
        "explanation": "Consent applies to services generally, with additional care for higher-risk procedures."
      },
      {
        "id": "C",
        "text": "Consent is complete because a signature was obtained",
        "isCorrect": false,
        "explanation": "A signature without understanding is not informed consent."
      },
      {
        "id": "D",
        "text": "The BCaBA should pause and, with the BCBA, explain the services, risks, benefits, data practices, and the right to withdraw, then obtain informed consent",
        "isCorrect": true,
        "explanation": "Consent requires understandable disclosure and a genuine opportunity to ask questions and decide."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Informed consent is a process of understandable disclosure, not merely a signed form. Clients or guardians need information about procedures, risks and benefits, data use, alternatives, and their right to withdraw. A handbook alone or limiting consent to restrictive procedures falls short of that standard.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Informed consent. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Informed consent",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Informed consent",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Informed consent"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-020",
    "certification": "BCaBA",
    "question": "What is the ethical response to the proposal for all-day separation?",
    "scenarioText": "A student occasionally leaves his seat during independent work. A teacher asks the BCaBA to support a plan that would keep him in a separate room for the whole school day.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Stay out of the decision because placement is the school's job",
        "isCorrect": false,
        "explanation": "The BCaBA has a responsibility to advocate for the client's best interests within her role."
      },
      {
        "id": "B",
        "text": "Advocate, with the BCBA, for effective, least-restrictive supports based on assessment rather than all-day separation",
        "isCorrect": true,
        "explanation": "Services should use the least restrictive procedures likely to be effective and preserve access to learning and peers."
      },
      {
        "id": "C",
        "text": "Support the plan because it would prevent disruption",
        "isCorrect": false,
        "explanation": "Preventing disruption does not justify a highly restrictive response to occasional behavior."
      },
      {
        "id": "D",
        "text": "Support separation for one week to see whether behavior improves",
        "isCorrect": false,
        "explanation": "A trial does not make a disproportionate restriction appropriate."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavior analysts prioritize the client's best interests and recommend the least restrictive procedures that are likely to be effective. All-day separation for occasional seat-leaving is disproportionate and removes educational and social access. Assessment-based antecedent supports and skill teaching should be considered first.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Least restrictive procedures. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Least restrictive procedures",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Least restrictive procedures",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Least restrictive procedures"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-021",
    "certification": "BCaBA",
    "question": "Which statement best reflects a BCaBA's responsibility for maintaining competence?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "She should engage in ongoing professional development and seek training and supervision when her work moves into new areas",
        "isCorrect": true,
        "explanation": "Ongoing development plus supervised training for new areas is the ethical standard."
      },
      {
        "id": "B",
        "text": "Continuing education matters only when an employer requires it",
        "isCorrect": false,
        "explanation": "The obligation belongs to the certificant, not only the employer."
      },
      {
        "id": "C",
        "text": "Experience removes the need to keep up with current evidence",
        "isCorrect": false,
        "explanation": "Experience does not replace current evidence."
      },
      {
        "id": "D",
        "text": "Certification alone guarantees competence for the rest of a career",
        "isCorrect": false,
        "explanation": "Competence can erode and the field changes."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Maintaining competence is an ongoing professional responsibility that includes continuing education and staying current with evidence and standards. Moving into a new population or procedure calls for additional training and supervision before independent responsibility. Certification is a starting point, not a lifetime guarantee.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Maintaining competence. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Maintaining competence",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Maintaining competence",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Maintaining competence"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-022",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the invitation to become the parent's close friend and babysitter?",
    "scenarioText": "A BCaBA provides services to a family's child and is invited to become the parent's close friend and regular weekend babysitter for the same child.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Accept both if the parent signs a waiver",
        "isCorrect": false,
        "explanation": "A waiver does not make a harmful multiple relationship ethical."
      },
      {
        "id": "B",
        "text": "Accept the babysitting because she already knows the child's behavior plan",
        "isCorrect": false,
        "explanation": "Familiarity does not remove the conflict between clinical and personal roles."
      },
      {
        "id": "C",
        "text": "Decline roles that could impair objectivity or create a conflict, and discuss boundaries respectfully with BCBA guidance",
        "isCorrect": true,
        "explanation": "Multiple relationships that risk impaired judgment or exploitation should be avoided and boundaries clarified."
      },
      {
        "id": "D",
        "text": "Accept the friendship but keep session discussions brief",
        "isCorrect": false,
        "explanation": "A close friendship can still impair objectivity even if work talk is limited."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Multiple relationships are problematic when they could impair objectivity, competence, or effectiveness, or risk exploitation. Babysitting and close friendship with a current client's family blur clinical boundaries in exactly that way. A signed waiver cannot remove those risks.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Multiple relationships. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Multiple relationships",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Multiple relationships",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Multiple relationships"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-023",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the suggestion to reassign the family because of their language?",
    "scenarioText": "A scheduler suggests assigning a family to another provider solely because the parents speak a language other than English, although qualified interpreters are available.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Provide services without explaining procedures to the parents",
        "isCorrect": false,
        "explanation": "Parents must understand services for consent and collaboration."
      },
      {
        "id": "B",
        "text": "Accept the family but communicate only through the child",
        "isCorrect": false,
        "explanation": "Using the child as interpreter is inappropriate and burdens the client."
      },
      {
        "id": "C",
        "text": "Raise the concern with her supervisor and support access to services with qualified language support rather than exclusion",
        "isCorrect": true,
        "explanation": "Equitable access with qualified interpreters protects both rights and service quality."
      },
      {
        "id": "D",
        "text": "Agree, since services are easier in English",
        "isCorrect": false,
        "explanation": "Ease for the agency does not justify discriminatory denial of services."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Behavior analysts do not discriminate and should work to remove barriers to equitable services. Qualified interpreters allow informed consent and genuine collaboration. Excluding the family, using the child to interpret, or proceeding without understandable explanation all fail that responsibility.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Nondiscrimination. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Nondiscrimination",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Nondiscrimination",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Nondiscrimination"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-024",
    "certification": "BCaBA",
    "question": "What is the ethical response when her personal crisis starts affecting safety and follow-through?",
    "scenarioText": "A BCaBA going through a severe personal crisis notices she is missing safety details, forgetting follow-ups, and becoming irritable with families.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Take on extra cases to stay distracted",
        "isCorrect": false,
        "explanation": "More work is likely to worsen the risk."
      },
      {
        "id": "B",
        "text": "Rely on RBTs to catch her mistakes without telling them why",
        "isCorrect": false,
        "explanation": "Supervisees cannot be the unknowing safety net for an impaired supervisor."
      },
      {
        "id": "C",
        "text": "Push through and hide the problem from her supervisor",
        "isCorrect": false,
        "explanation": "Hiding impairment leaves clients unprotected."
      },
      {
        "id": "D",
        "text": "Tell her supervisor, seek support, and adjust or pause duties as needed so clients are not put at risk",
        "isCorrect": true,
        "explanation": "Recognizing impairment, seeking help, and modifying duties protects clients."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts monitor how personal problems affect their work and take steps before clients are harmed. That includes informing the supervisor, getting support, and adjusting responsibilities. Quietly depending on others to catch errors is neither safe nor honest.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Personal problems and impairment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Personal problems and impairment",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Personal problems and impairment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Personal problems and impairment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-025",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about appearing in an advertisement that guarantees speech within six months?",
    "scenarioText": "An agency asks a BCaBA to appear in an advertisement promising that every child in its program will speak within six months.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Appear, since optimism helps families seek services",
        "isCorrect": false,
        "explanation": "Optimism does not make a false guarantee ethical."
      },
      {
        "id": "B",
        "text": "Appear if the promise is in small print",
        "isCorrect": false,
        "explanation": "Small print does not cure a misleading promise."
      },
      {
        "id": "C",
        "text": "Appear but add a personal testimonial to balance it",
        "isCorrect": false,
        "explanation": "A testimonial cannot make an untrue guarantee accurate."
      },
      {
        "id": "D",
        "text": "Refuse the misleading claim and support accurate statements that outcomes vary and cannot be guaranteed",
        "isCorrect": true,
        "explanation": "Public statements must be truthful and must not guarantee outcomes."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts make accurate public statements and do not guarantee results or create unjustified expectations. Outcomes depend on the client, goals, and many other variables. The BCaBA should not lend her credential to advertising she knows is misleading.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Public statements and advertising. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Public statements and advertising",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Public statements and advertising",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Public statements and advertising"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-026",
    "certification": "BCaBA",
    "question": "What should happen?",
    "scenarioText": "A parent with legal authority asks for copies of her child's behavior plan and progress reports. A coworker suggests refusing because the parent has been critical of the agency.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Provide only records that make the agency look good",
        "isCorrect": false,
        "explanation": "Selective disclosure is dishonest."
      },
      {
        "id": "B",
        "text": "Charge an extra fee to discourage future requests",
        "isCorrect": false,
        "explanation": "Punitive fees obstruct a legitimate right."
      },
      {
        "id": "C",
        "text": "Refuse until the parent stops criticizing the agency",
        "isCorrect": false,
        "explanation": "Access rights do not depend on being agreeable."
      },
      {
        "id": "D",
        "text": "Provide access to the records as law and policy allow, through the proper process and supervisor guidance",
        "isCorrect": true,
        "explanation": "Clients and authorized guardians generally have rights to their records under law and policy."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Behavior analysts respect clients' rights regarding their records and follow legal and organizational processes for access. Criticism of the agency does not forfeit those rights. The BCaBA should route the request properly rather than refuse, filter, or penalize it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Records access. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Records access",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Records access",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Records access"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-027",
    "certification": "BCaBA",
    "question": "What is the appropriate course?",
    "scenarioText": "A BCaBA learns that a certificant is falsifying supervision records and billing insurers for sessions that never occurred. The certificant asks her to keep it between them and promises to stop.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Report only if a client complains",
        "isCorrect": false,
        "explanation": "The duty does not depend on a client discovering the fraud."
      },
      {
        "id": "B",
        "text": "Confront him again in a few months to check progress",
        "isCorrect": false,
        "explanation": "Delay permits further fraud and harm."
      },
      {
        "id": "C",
        "text": "Report through the appropriate channels, including the BACB, because fraud and falsified records are not suitable for informal resolution alone",
        "isCorrect": true,
        "explanation": "Conduct involving fraud and falsification requires formal reporting to protect clients and the public."
      },
      {
        "id": "D",
        "text": "Resolve it informally and monitor whether he stops",
        "isCorrect": false,
        "explanation": "Serious fraud is beyond informal handling, especially with a request for secrecy."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Informal resolution fits minor, remediable concerns, not fraud, falsified records, or conduct that endangers clients and public trust. Such violations should be reported to the BACB and other appropriate authorities with accurate documentation. A private promise to stop provides no protection or accountability.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Reporting to the BACB. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Reporting to the BACB",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Reporting to the BACB",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Reporting to the BACB"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-028",
    "certification": "BCaBA",
    "question": "What must the BCaBA do?",
    "scenarioText": "An agency website lists a BCaBA as a 'BCBA and clinical director' because the owner thinks the title sounds better to families.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Leave it, since the agency wrote the website",
        "isCorrect": false,
        "explanation": "She remains responsible for how her credentials are represented."
      },
      {
        "id": "B",
        "text": "Change it only when her certification renews",
        "isCorrect": false,
        "explanation": "Delay allows families to rely on false information."
      },
      {
        "id": "C",
        "text": "Ask for immediate correction to her actual credential and role, and escalate if it is not fixed",
        "isCorrect": true,
        "explanation": "Credentials and roles must be stated accurately, and known misrepresentation must be corrected."
      },
      {
        "id": "D",
        "text": "Keep the title but tell families verbally if they ask",
        "isCorrect": false,
        "explanation": "Verbal corrections on request do not fix a misleading public claim."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Behavior analysts represent their credentials, training, and roles accurately and correct misrepresentation by others when they become aware of it. The agency's authorship of the page does not relieve the BCaBA of responsibility. Prompt correction, with escalation if needed, protects families from making decisions based on a false credential.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Representing credentials. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Representing credentials",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Representing credentials",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Representing credentials"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-029",
    "certification": "BCaBA",
    "question": "What must happen first?",
    "scenarioText": "A BCaBA wants to turn an interesting client's data into a conference presentation, including video clips. The family consented to treatment but was never asked about presentations or research.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Treatment consent automatically includes conference use",
        "isCorrect": false,
        "explanation": "Consent to treatment is not consent to research or presentation."
      },
      {
        "id": "B",
        "text": "She may present if she changes the child's name",
        "isCorrect": false,
        "explanation": "Video identifies the child regardless of name changes."
      },
      {
        "id": "C",
        "text": "She needs appropriate informed consent for this use, BCBA and organizational review, and any required research ethics approval",
        "isCorrect": true,
        "explanation": "Secondary uses of client material require specific consent and appropriate review."
      },
      {
        "id": "D",
        "text": "She may present the video if the audience is only professionals",
        "isCorrect": false,
        "explanation": "A professional audience does not waive confidentiality."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Using client data or video beyond treatment requires specific informed consent and, for research, appropriate ethics review and oversight. Changing a name does not de-identify video. The BCaBA should work through her BCBA and organization rather than treating treatment consent as blanket permission.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Research and client data. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Research and client data",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Research and client data",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Research and client data"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-030",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the adult brain-injury case that falls outside her training?",
    "scenarioText": "A BCaBA whose training and supervised experience are entirely with young children with autism is asked by her agency to lead services for an adult with a traumatic brain injury and severe aggression.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Accept because behavior-analytic principles apply to every population in the same way",
        "isCorrect": false,
        "explanation": "General principles do not by themselves establish competence with a new population."
      },
      {
        "id": "B",
        "text": "Accept if she first reads several articles about brain injury",
        "isCorrect": false,
        "explanation": "Independent reading alone does not establish competence without appropriate training and supervision."
      },
      {
        "id": "C",
        "text": "Decline to lead the case and discuss referral or appropriately supervised training with her BCBA supervisor",
        "isCorrect": true,
        "explanation": "She lacks demonstrated competence with this population and problem, so referral or supervised competence-building must come first."
      },
      {
        "id": "D",
        "text": "Accept but only use procedures she already uses with children",
        "isCorrect": false,
        "explanation": "Restricting herself to familiar procedures still places her outside her competence and may not meet the client's needs."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Behavior analysts practice only within areas where they have demonstrated competence through education, training, and supervised experience. Reading or relying on general principles is not enough for a substantially different population and risk profile. The ethical course is to involve the supervising BCBA and arrange referral or supervised training before taking responsibility.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Scope of competence. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Scope of competence",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Scope of competence",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Scope of competence"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-031",
    "certification": "BCaBA",
    "question": "What should she do about signing the treatment plan before her BCBA supervisor reviews it?",
    "scenarioText": "A funder will release payment faster if the BCaBA signs a treatment plan as the approving clinician, even though her BCBA supervisor has not reviewed it.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Sign the BCBA's name with verbal permission",
        "isCorrect": false,
        "explanation": "Signing another person's name is falsification."
      },
      {
        "id": "B",
        "text": "Sign it and have the BCBA review it later",
        "isCorrect": false,
        "explanation": "Later review does not make the earlier approval within scope."
      },
      {
        "id": "C",
        "text": "Decline to approve the plan independently and route it for BCBA review and approval",
        "isCorrect": true,
        "explanation": "A BCaBA contributes to plans but final clinical approval rests with the supervising BCBA."
      },
      {
        "id": "D",
        "text": "Sign it because she wrote most of the plan",
        "isCorrect": false,
        "explanation": "Drafting a plan is different from having authority to approve it."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "BCaBAs may assess, draft, and implement under supervision, but they do not independently approve treatment plans or make final clinical decisions. Payment speed does not expand scope of practice. The plan needs genuine BCBA review before approval.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Scope of practice — plan approval. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Scope of practice — plan approval",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Scope of practice — plan approval",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Scope of practice — plan approval"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-032",
    "certification": "BCaBA",
    "question": "What should she do about the disciplinary action from the other licensing body?",
    "scenarioText": "A BCaBA receives a formal disciplinary action from another licensing body that is relevant to her professional practice. She is embarrassed and hopes it will not come up at renewal.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Say nothing unless someone asks directly",
        "isCorrect": false,
        "explanation": "Silence can itself violate self-reporting requirements."
      },
      {
        "id": "B",
        "text": "Wait to see whether the other body shares the information",
        "isCorrect": false,
        "explanation": "The duty is hers and does not depend on another body's actions."
      },
      {
        "id": "C",
        "text": "Report it only to coworkers she trusts",
        "isCorrect": false,
        "explanation": "Coworkers are not the required reporting channel."
      },
      {
        "id": "D",
        "text": "Self-report to the BACB as its requirements direct and be truthful in all certification matters",
        "isCorrect": true,
        "explanation": "Certificants must report specified matters and remain truthful with the BACB."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "BACB certificants have affirmative self-reporting obligations for specified legal, disciplinary, and related matters, and must be truthful in certification processes. Embarrassment or hope that no one will notice does not suspend those duties. The BCaBA should follow the BACB's reporting requirements directly.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Self-reporting. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Self-reporting",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Self-reporting",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Self-reporting"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-033",
    "certification": "BCaBA",
    "question": "What should she do about posting the client's identifiable breakthrough video?",
    "scenarioText": "A BCaBA wants to post a short video of a client's breakthrough moment on her personal social media account. The child's face is visible, and she believes the post would inspire other families.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Post it if she does not use the child's name",
        "isCorrect": false,
        "explanation": "A visible face identifies the child even without a name."
      },
      {
        "id": "B",
        "text": "Post it to a private account with only friends",
        "isCorrect": false,
        "explanation": "Private accounts still disclose confidential information and content can be copied."
      },
      {
        "id": "C",
        "text": "Not post identifiable client information on personal social media, and raise any educational use through proper consent and supervisor channels",
        "isCorrect": true,
        "explanation": "Personal social media is not an appropriate place for identifiable client material."
      },
      {
        "id": "D",
        "text": "Post it and remove it if the family objects",
        "isCorrect": false,
        "explanation": "Removing a post later does not undo the disclosure."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Confidentiality applies fully on social media, and a face is identifying whether or not a name appears. Good intentions and privacy settings do not authorize disclosure. Any legitimate educational use requires appropriate informed consent and organizational and supervisory review first.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Social media. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Social media",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Social media",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Social media"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-034",
    "certification": "BCaBA",
    "question": "What should she do about the RBT who leaves sessions early while recording full times?",
    "scenarioText": "A BCaBA discovers that an RBT she oversees has been leaving sessions early while recording full session times.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ignore it because supervision of billing is not her job",
        "isCorrect": false,
        "explanation": "Oversight includes acting on supervisee misconduct she discovers."
      },
      {
        "id": "B",
        "text": "Ask the RBT to work unpaid extra time to make up for it",
        "isCorrect": false,
        "explanation": "Unpaid make-up time does not correct fraud or records."
      },
      {
        "id": "C",
        "text": "Document the findings, promptly inform the BCBA and organization, and support correction of records and billing plus appropriate consequences",
        "isCorrect": true,
        "explanation": "Falsified time requires documentation, escalation, record and billing correction, and accountability."
      },
      {
        "id": "D",
        "text": "Warn the RBT privately and correct future times only",
        "isCorrect": false,
        "explanation": "A private warning leaves false records and claims in place."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Supervisors are responsible for acting on supervisee misconduct, not quietly absorbing it. False session times affect client care, records, and billing, so the BCaBA must document and escalate promptly. Informal payback arrangements leave the underlying falsification uncorrected.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Supervisee misconduct. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Supervisee misconduct",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Supervisee misconduct",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Supervisee misconduct"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-035",
    "certification": "BCaBA",
    "question": "What does the BCaBA's responsibility require?",
    "scenarioText": "A BCaBA provides day-to-day oversight of RBTs on cases directed by her BCBA supervisor. One RBT repeatedly implements a safety procedure incorrectly despite feedback.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Provide further training and observation, restrict duties as needed for safety, document concerns, and promptly involve the BCBA",
        "isCorrect": true,
        "explanation": "Supervision includes training, monitoring, feedback, and escalation within BCBA oversight."
      },
      {
        "id": "B",
        "text": "Leave it to the RBT to improve with practice",
        "isCorrect": false,
        "explanation": "Safety errors cannot be left to chance."
      },
      {
        "id": "C",
        "text": "Remove the RBT from all cases permanently on her own authority",
        "isCorrect": false,
        "explanation": "Major personnel and clinical decisions belong with the BCBA and organization, though immediate safety limits are appropriate."
      },
      {
        "id": "D",
        "text": "Sign off on competency because the RBT attended training",
        "isCorrect": false,
        "explanation": "Attendance is not demonstrated competence."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A BCaBA who supervises RBTs must train, observe, and give feedback, and must ensure supervisees work only within demonstrated competence. Repeated safety errors require closer oversight, possible duty limits, documentation, and prompt BCBA involvement. Signing off based on attendance would misrepresent competence.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Supervising RBTs. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Supervising RBTs",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Supervising RBTs",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Supervising RBTs"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-e-036",
    "certification": "BCaBA",
    "question": "What should the transition include?",
    "scenarioText": "A client is moving to a new provider, and the family has consented to sharing records. The BCaBA is asked to prepare the handoff.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Only the most recent graph, to keep things simple",
        "isCorrect": false,
        "explanation": "A single graph omits information needed for safe continuity."
      },
      {
        "id": "B",
        "text": "Relevant assessment results, current plans, progress data, and safety information shared securely with consent and BCBA oversight",
        "isCorrect": true,
        "explanation": "A complete, consented, secure handoff supports continuity of care."
      },
      {
        "id": "C",
        "text": "Nothing until the new provider proves it needs the information",
        "isCorrect": false,
        "explanation": "With consent in place, delay undermines continuity."
      },
      {
        "id": "D",
        "text": "Her personal opinions about the family's character",
        "isCorrect": false,
        "explanation": "Personal character judgments do not belong in a professional handoff."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Good transitions protect continuity by sharing relevant clinical and safety information securely, with consent and supervisory oversight. The receiving team needs more than a recent graph to avoid repeating assessments or missing risks. Subjective personal judgments should stay out of professional records.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues: Transitioning services. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain E — Ethical and Professional Issues",
    "category": "E — Ethical and Professional Issues",
    "subCategory": "Transitioning services",
    "keywords": [
      "E — Ethical and Professional Issues",
      "Transitioning services",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain E",
      "Transitioning services"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-001",
    "certification": "BCaBA",
    "question": "What kind of assessment is this?",
    "scenarioText": "Staff record each episode of hitting, noting the demand or event just before it and what adults did immediately after.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Functional analysis",
        "isCorrect": false,
        "explanation": "No variables are being systematically manipulated."
      },
      {
        "id": "B",
        "text": "Descriptive assessment using ABC recording",
        "isCorrect": true,
        "explanation": "Observers are directly recording antecedents, behavior, and consequences as they naturally occur."
      },
      {
        "id": "C",
        "text": "Reinforcer assessment",
        "isCorrect": false,
        "explanation": "No stimulus is being tested for its effect on responding."
      },
      {
        "id": "D",
        "text": "Indirect assessment",
        "isCorrect": false,
        "explanation": "The data come from direct observation, not recall."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "ABC recording is descriptive assessment: direct observation of behavior and its surrounding events under natural conditions. Because nothing is manipulated, it can suggest correlations but cannot by itself demonstrate functional relations. Those hypotheses may later be tested under BCBA direction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: ABC recording. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "ABC recording",
    "keywords": [
      "F — Behavior Assessment",
      "ABC recording",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "ABC recording"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-002",
    "certification": "BCaBA",
    "question": "What should she do about the school's request that she design and conduct the functional analysis alone?",
    "scenarioText": "A BCaBA has helped run functional analyses before. A school asks her to design and conduct one on her own for a student with dangerous aggression because the BCBA is booked for weeks.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Explain that she can gather indirect and descriptive data and assist with the analysis, but design and oversight must come from the supervising BCBA",
        "isCorrect": true,
        "explanation": "This keeps useful work moving while final design, safety, and interpretation stay with the BCBA."
      },
      {
        "id": "B",
        "text": "Refuse to collect any assessment data until the BCBA is free",
        "isCorrect": false,
        "explanation": "She can contribute a great deal within scope while waiting for BCBA direction."
      },
      {
        "id": "C",
        "text": "Run it independently, since she has assisted before",
        "isCorrect": false,
        "explanation": "Assisting previously does not authorize independent experimental assessment of dangerous behavior."
      },
      {
        "id": "D",
        "text": "Run only the conditions she considers safe and decide function herself",
        "isCorrect": false,
        "explanation": "Selecting conditions and deciding function alone is still independent clinical authority."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A BCaBA can interview, observe, graph, prepare materials, and implement sessions within a BCBA-designed and supervised analysis. Independently designing an analysis for dangerous behavior and deciding function exceeds assistant scope. Gathering descriptive data in the meantime is both useful and appropriate.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: BCaBA role in functional analysis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "BCaBA role in functional analysis",
    "keywords": [
      "F — Behavior Assessment",
      "BCaBA role in functional analysis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "BCaBA role in functional analysis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-003",
    "certification": "BCaBA",
    "question": "Which method best fits these conditions?",
    "scenarioText": "A client scans arrays well, tolerates item removal, and the team needs a ranking of eight leisure items in limited time.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Free-operant observation only",
        "isCorrect": false,
        "explanation": "Free-operant observation shows engagement but usually gives a less precise ranking."
      },
      {
        "id": "B",
        "text": "Single-stimulus assessment",
        "isCorrect": false,
        "explanation": "Single-stimulus testing is slower and ranks poorly when many items are accepted."
      },
      {
        "id": "C",
        "text": "An interview with staff",
        "isCorrect": false,
        "explanation": "Staff opinion is indirect and should not replace direct assessment here."
      },
      {
        "id": "D",
        "text": "Multiple-stimulus without replacement",
        "isCorrect": true,
        "explanation": "MSWO efficiently ranks an array when scanning and removal tolerance are present."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Method choice follows the client's repertoire and the question asked. With good scanning, tolerance of removal, and a need for an efficient ranking, MSWO fits well. The same method would be a poor choice for a client who cannot scan or who becomes distressed when items disappear.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Choosing preference methods. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Choosing preference methods",
    "keywords": [
      "F — Behavior Assessment",
      "Choosing preference methods",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Choosing preference methods"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-004",
    "certification": "BCaBA",
    "question": "Why does this not prove attention maintains the crying?",
    "scenarioText": "ABC data show adults almost always talk to a student after she cries, because staff are trained to check on any distressed child.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Attention can never maintain crying",
        "isCorrect": false,
        "explanation": "Attention certainly can maintain crying for some clients."
      },
      {
        "id": "B",
        "text": "Crying is respondent behavior, so consequences are irrelevant",
        "isCorrect": false,
        "explanation": "Crying can have operant functions."
      },
      {
        "id": "C",
        "text": "Descriptive data show correlation, and a consequence that follows behavior for other reasons may not be its maintaining variable",
        "isCorrect": true,
        "explanation": "Staff policy guarantees attention after distress, so its presence does not show a functional relation."
      },
      {
        "id": "D",
        "text": "ABC data are always inaccurate",
        "isCorrect": false,
        "explanation": "Well-collected ABC data can be accurate and still be correlational."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Descriptive assessment identifies events that occur together, but frequent consequences may reflect staff routines rather than reinforcement. That is the classic reason hypotheses from ABC data sometimes need experimental testing. Accuracy of recording and strength of causal inference are different questions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Descriptive data — correlation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Descriptive data — correlation",
    "keywords": [
      "F — Behavior Assessment",
      "Descriptive data — correlation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Descriptive data — correlation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-005",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with this finding?",
    "scenarioText": "Descriptive data suggest a client's elopement occurs mainly when a particular exit is unsupervised, and twice he reached a busy road.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Escalate to the BCBA and responsible staff immediately so safety measures change while assessment continues",
        "isCorrect": true,
        "explanation": "Imminent safety findings require immediate escalation and protective action."
      },
      {
        "id": "B",
        "text": "Wait for the monthly report to mention it",
        "isCorrect": false,
        "explanation": "A known route to traffic cannot wait for routine reporting."
      },
      {
        "id": "C",
        "text": "Test the hypothesis by leaving the exit unsupervised again",
        "isCorrect": false,
        "explanation": "Deliberately recreating a dangerous condition is unethical."
      },
      {
        "id": "D",
        "text": "Record it in her personal notes only",
        "isCorrect": false,
        "explanation": "Safety information belongs with the team, not in private notes."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Assessment findings that reveal serious, immediate risk must be escalated at once, even before function is fully understood. Supervision and environmental safeguards should change while the BCBA directs further assessment. No hypothesis is worth testing by exposing a client to traffic.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Escalating assessment findings. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Escalating assessment findings",
    "keywords": [
      "F — Behavior Assessment",
      "Escalating assessment findings",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Escalating assessment findings"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-006",
    "certification": "BCaBA",
    "question": "What does this undifferentiated, persistent pattern most suggest?",
    "scenarioText": "A client's skin picking occurs at similar rates when she is alone, during play with attention freely available, and in every other functional analysis condition.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Automatic reinforcement is a leading hypothesis that the BCBA should evaluate further",
        "isCorrect": true,
        "explanation": "Persistence across conditions, including alone, is consistent with automatic reinforcement, though other explanations need ruling out."
      },
      {
        "id": "B",
        "text": "Escape is proven because demands sometimes occur",
        "isCorrect": false,
        "explanation": "Escape requires differentiation in demand conditions."
      },
      {
        "id": "C",
        "text": "The behavior has no cause",
        "isCorrect": false,
        "explanation": "Undifferentiated results do not mean behavior is causeless."
      },
      {
        "id": "D",
        "text": "The behavior is maintained by teacher attention",
        "isCorrect": false,
        "explanation": "Responding without anyone present argues against attention alone."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Behavior that persists when the client is alone and across social conditions often suggests automatic reinforcement, where the behavior itself produces the reinforcing consequence. Poor condition design or multiple functions can also flatten results, so the BCBA should examine the assessment before concluding. Medical contributors may also need review for skin picking.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA condition — alone. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA condition — alone",
    "keywords": [
      "F — Behavior Assessment",
      "FA condition — alone",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA condition — alone"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-007",
    "certification": "BCaBA",
    "question": "Which hypothesis does this condition test?",
    "scenarioText": "In a BCBA-designed functional analysis, the therapist appears busy with paperwork and provides brief attention only when the target behavior occurs.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Access to a tangible item",
        "isCorrect": false,
        "explanation": "No item is delivered contingent on behavior."
      },
      {
        "id": "B",
        "text": "Automatic reinforcement",
        "isCorrect": false,
        "explanation": "Another person is present and delivering social consequences."
      },
      {
        "id": "C",
        "text": "Escape from demands",
        "isCorrect": false,
        "explanation": "No demands are being presented or removed."
      },
      {
        "id": "D",
        "text": "Access to social attention",
        "isCorrect": true,
        "explanation": "Attention is withheld and then delivered contingent on the behavior."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "The attention condition creates a state of low attention and makes attention contingent on the target behavior. Elevated responding there, relative to control, supports an attention hypothesis. Interpretation still requires the full pattern across conditions and BCBA oversight.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA condition — attention. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA condition — attention",
    "keywords": [
      "F — Behavior Assessment",
      "FA condition — attention",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA condition — attention"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-008",
    "certification": "BCaBA",
    "question": "Why does a functional analysis include a play or control condition with free attention, preferred items, and no demands?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "To give staff a break between sessions",
        "isCorrect": false,
        "explanation": "Its purpose is experimental comparison, not scheduling."
      },
      {
        "id": "B",
        "text": "To teach new skills during assessment",
        "isCorrect": false,
        "explanation": "Skill teaching is not the function of the control condition."
      },
      {
        "id": "C",
        "text": "To ensure problem behavior occurs at its highest rate",
        "isCorrect": false,
        "explanation": "Problem behavior is generally expected to be low there."
      },
      {
        "id": "D",
        "text": "To provide a comparison condition where the tested reinforcers are freely available and problem behavior should be low",
        "isCorrect": true,
        "explanation": "Differentiation is judged against a condition that removes the relevant motivating operations."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "The control condition arranges free access to attention and items with no demands, so the motivating operations in test conditions are largely absent. Higher responding in a test condition than in control is what supports a hypothesis. Without that comparison, raw rates are hard to interpret.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA condition — control. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA condition — control",
    "keywords": [
      "F — Behavior Assessment",
      "FA condition — control",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA condition — control"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-009",
    "certification": "BCaBA",
    "question": "What pattern would support the hypothesis this condition tests?",
    "scenarioText": "During one functional analysis condition, the therapist presents academic demands and removes them briefly whenever the student screams.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "No screaming in any condition",
        "isCorrect": false,
        "explanation": "No responding leaves the hypothesis untested."
      },
      {
        "id": "B",
        "text": "High screaming in the play condition only",
        "isCorrect": false,
        "explanation": "High rates in play would not support escape."
      },
      {
        "id": "C",
        "text": "Equal screaming when alone and during play",
        "isCorrect": false,
        "explanation": "That pattern points away from a clear escape function."
      },
      {
        "id": "D",
        "text": "Higher screaming in this demand condition than in the control condition",
        "isCorrect": true,
        "explanation": "If removing demands maintains screaming, responding should be elevated where demands and escape are arranged."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "The escape or demand condition tests negative reinforcement by making brief removal of demands contingent on the behavior. Differentiation, with higher rates there than in control, supports the hypothesis. A flat or absent pattern requires the BCBA to reconsider conditions, precursors, or assessment design.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA condition — escape. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA condition — escape",
    "keywords": [
      "F — Behavior Assessment",
      "FA condition — escape",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA condition — escape"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-010",
    "certification": "BCaBA",
    "question": "Which function is this condition designed to test?",
    "scenarioText": "A child plays with a preferred tablet, the therapist removes it at the start of the session, and brief access follows each occurrence of grabbing and yelling.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Automatic reinforcement",
        "isCorrect": false,
        "explanation": "A social partner controls the consequence."
      },
      {
        "id": "B",
        "text": "Access to a tangible item or activity",
        "isCorrect": true,
        "explanation": "Access to the removed tablet is the contingent consequence."
      },
      {
        "id": "C",
        "text": "Sensory extinction",
        "isCorrect": false,
        "explanation": "Extinction is a treatment procedure, not this test condition."
      },
      {
        "id": "D",
        "text": "Escape from attention",
        "isCorrect": false,
        "explanation": "Attention is not the variable being removed contingent on behavior."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Tangible conditions restrict a preferred item and return brief access contingent on the target behavior. Elevated responding relative to control suggests the behavior is maintained by access to items or activities. Care is needed because the condition can evoke behavior that rarely occurs naturally.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA condition — tangible. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA condition — tangible",
    "keywords": [
      "F — Behavior Assessment",
      "FA condition — tangible",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA condition — tangible"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-011",
    "certification": "BCaBA",
    "question": "What should the BCaBA do when behavior in the session escalates beyond what the safety plan anticipated?",
    "scenarioText": "During a BCBA-supervised functional analysis session, a client's behavior escalates beyond the level the safety plan anticipated, and protective procedures are not containing the risk.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Switch to a different condition to see whether behavior decreases",
        "isCorrect": false,
        "explanation": "Improvising conditions mid-crisis is unsafe and uninterpretable."
      },
      {
        "id": "B",
        "text": "Add restraint that was not in the approved plan",
        "isCorrect": false,
        "explanation": "Unapproved restrictive procedures must not be introduced on the spot."
      },
      {
        "id": "C",
        "text": "Stop the session, follow the safety plan, and contact the BCBA before any further sessions",
        "isCorrect": true,
        "explanation": "Stopping and escalating protects everyone and lets the BCBA redesign the assessment."
      },
      {
        "id": "D",
        "text": "Finish the session so the data series stays complete",
        "isCorrect": false,
        "explanation": "Complete data never outrank client and staff safety."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Functional analyses deliberately evoke problem behavior, so they require consent, protective equipment where needed, trained staff, and clear stopping criteria. When risk exceeds the plan, the session ends and the BCBA decides how assessment changes. Options may include precursor analysis, shorter sessions, or different methods.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: FA safety. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "FA safety",
    "keywords": [
      "F — Behavior Assessment",
      "FA safety",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "FA safety"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-012",
    "certification": "BCaBA",
    "question": "Which method fits best?",
    "scenarioText": "A child becomes distressed when items are removed, so the team wants an initial preference assessment that does not require taking things away.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Multiple-stimulus without replacement",
        "isCorrect": false,
        "explanation": "MSWO removes each chosen item, which is the trigger here."
      },
      {
        "id": "B",
        "text": "Free-operant observation of how long the child engages with available items",
        "isCorrect": true,
        "explanation": "Free-operant assessment measures engagement while items remain available."
      },
      {
        "id": "C",
        "text": "Single-stimulus assessment with rapid item removal",
        "isCorrect": false,
        "explanation": "Rapid removal is likely to evoke the same distress."
      },
      {
        "id": "D",
        "text": "Paired-stimulus assessment with many trials",
        "isCorrect": false,
        "explanation": "Paired trials repeatedly present and remove items."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Free-operant preference assessment lets the client move among available items while observers record engagement, avoiding repeated removal. It is a humane starting point when removal evokes problem behavior, though it may not produce a precise ranking. Assessment choice should fit the client, not just the team's habit.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Free-operant preference assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Free-operant preference assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Free-operant preference assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Free-operant preference assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-013",
    "certification": "BCaBA",
    "question": "What is the most defensible next step for the BCaBA?",
    "scenarioText": "Interviews, ABC data, and a scatterplot all point the same way: a student's work refusal occurs during long writing tasks and ends when the task is withdrawn.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Declare escape proven and rewrite the plan herself",
        "isCorrect": false,
        "explanation": "Converging descriptive evidence is strong but not experimental proof, and plan approval is the BCBA's role."
      },
      {
        "id": "B",
        "text": "Present the converging hypothesis to the BCBA, who decides whether it is sufficient for treatment or needs further testing",
        "isCorrect": true,
        "explanation": "The BCaBA synthesizes findings; the BCBA judges sufficiency, risk, and next steps."
      },
      {
        "id": "C",
        "text": "Recommend longer writing tasks to build tolerance immediately",
        "isCorrect": false,
        "explanation": "Increasing the aversive task without a plan risks escalation."
      },
      {
        "id": "D",
        "text": "Ignore the pattern because only a functional analysis counts",
        "isCorrect": false,
        "explanation": "Descriptive and indirect evidence often guides safe, effective treatment."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "When independent methods converge and risk is manageable, a BCBA may reasonably proceed to function-based treatment and monitor the data, reserving experimental analysis for unclear or higher-risk cases. The BCaBA's job is to present the evidence and hypothesis clearly. Claiming proof or dismissing the pattern both misstate what the data show.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Function-based hypothesis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Function-based hypothesis",
    "keywords": [
      "F — Behavior Assessment",
      "Function-based hypothesis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Function-based hypothesis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-014",
    "certification": "BCaBA",
    "question": "What distinguishes a functional analysis from the broader process of functional behavior assessment?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Functional analysis is the only acceptable first step",
        "isCorrect": false,
        "explanation": "Assessment usually begins with indirect and descriptive methods."
      },
      {
        "id": "B",
        "text": "Functional analysis systematically manipulates antecedents and consequences to test hypotheses about function",
        "isCorrect": true,
        "explanation": "Experimental manipulation of variables is the defining feature."
      },
      {
        "id": "C",
        "text": "Functional analysis uses only interviews",
        "isCorrect": false,
        "explanation": "Interviews are indirect methods within the broader assessment."
      },
      {
        "id": "D",
        "text": "Functional behavior assessment never includes observation",
        "isCorrect": false,
        "explanation": "Direct observation is central to functional behavior assessment."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Functional behavior assessment is the umbrella process of indirect, descriptive, and sometimes experimental methods. A functional analysis is the experimental part, arranging conditions to test whether specific consequences maintain behavior. It is not automatically the first or only step.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Functional assessment vs analysis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Functional assessment vs analysis",
    "keywords": [
      "F — Behavior Assessment",
      "Functional assessment vs analysis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Functional assessment vs analysis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-015",
    "certification": "BCaBA",
    "question": "What is a key limitation of interviews and rating scales in functional assessment?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "They cannot be completed quickly",
        "isCorrect": false,
        "explanation": "They are often efficient to complete."
      },
      {
        "id": "B",
        "text": "They rely on recall and perception, so they generate hypotheses that need checking against direct observation",
        "isCorrect": true,
        "explanation": "Memory, bias, and differing perceptions limit indirect methods."
      },
      {
        "id": "C",
        "text": "They directly manipulate antecedents and consequences",
        "isCorrect": false,
        "explanation": "Manipulation of variables describes functional analysis, not indirect assessment."
      },
      {
        "id": "D",
        "text": "They are never useful for planning assessment",
        "isCorrect": false,
        "explanation": "They are useful for history, context, and hypotheses."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Indirect methods efficiently gather history and hypotheses, but informants may misremember, interpret behavior differently, or rarely see the relevant contexts. Their results should guide, not replace, direct observation. That is why assessment plans usually combine methods.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Indirect assessment — limits. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Indirect assessment — limits",
    "keywords": [
      "F — Behavior Assessment",
      "Indirect assessment — limits",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Indirect assessment — limits"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-016",
    "certification": "BCaBA",
    "question": "What should the BCaBA ask next?",
    "scenarioText": "During an open-ended interview, a parent says tantrums happen 'whenever he wants attention.'",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "For the parent's rating of the child on a one-to-ten scale",
        "isCorrect": false,
        "explanation": "A global rating adds little functional information."
      },
      {
        "id": "B",
        "text": "For recent, specific examples: what happened just before, exactly what the child did, and what happened afterward",
        "isCorrect": true,
        "explanation": "Concrete recent examples reveal observable antecedents, behavior, and consequences."
      },
      {
        "id": "C",
        "text": "Whether the parent is sure attention is the function",
        "isCorrect": false,
        "explanation": "Asking for certainty invites the same interpretation again."
      },
      {
        "id": "D",
        "text": "Whether tantrums also happened in infancy",
        "isCorrect": false,
        "explanation": "Distant history rarely clarifies current controlling variables."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Good interviews move from interpretations to observable events. Recent specific examples let the team see conditions that precede and follow behavior and form testable hypotheses. Global labels such as 'wants attention' are starting points, not conclusions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Interviewing. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Interviewing",
    "keywords": [
      "F — Behavior Assessment",
      "Interviewing",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Interviewing"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-017",
    "certification": "BCaBA",
    "question": "What does this result tell the team?",
    "scenarioText": "During a multiple-stimulus with replacement assessment, a child chooses the same tablet on nearly every trial.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The tablet is highly preferred, but the method gives little information about ranking among the other items",
        "isCorrect": true,
        "explanation": "Because chosen items return, one strong preference can dominate and leave the rest unranked."
      },
      {
        "id": "B",
        "text": "The assessment was necessarily implemented incorrectly",
        "isCorrect": false,
        "explanation": "This pattern is a known outcome of the method."
      },
      {
        "id": "C",
        "text": "The tablet is proven to be a reinforcer for any behavior",
        "isCorrect": false,
        "explanation": "Preference does not prove reinforcing effects."
      },
      {
        "id": "D",
        "text": "All other items are aversive",
        "isCorrect": false,
        "explanation": "Unchosen does not mean aversive when a favorite is always present."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "With-replacement procedures let a single favorite win repeatedly, which identifies a top item but says little about the remaining hierarchy. If the team needs a broader ranking, an MSWO or paired-stimulus method may fit better, assuming the client tolerates it. No preference result alone proves reinforcement.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: MSW vs MSWO. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "MSW vs MSWO",
    "keywords": [
      "F — Behavior Assessment",
      "MSW vs MSWO",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "MSW vs MSWO"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-018",
    "certification": "BCaBA",
    "question": "What happens to a chosen item in a multiple-stimulus without replacement assessment?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It stays available only if the client asks again",
        "isCorrect": false,
        "explanation": "Availability follows the procedure, not requests."
      },
      {
        "id": "B",
        "text": "It is replaced with a duplicate",
        "isCorrect": false,
        "explanation": "Duplicates are not part of the standard procedure."
      },
      {
        "id": "C",
        "text": "It is removed from the array, so later choices rank the remaining items",
        "isCorrect": true,
        "explanation": "Removing chosen items produces a ranking across trials."
      },
      {
        "id": "D",
        "text": "It returns to the array for the next trial",
        "isCorrect": false,
        "explanation": "Returning chosen items describes the with-replacement version."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "In an MSWO, the client chooses from an array and the chosen item is removed before the next trial, which efficiently produces a preference ranking. The method requires scanning an array and tolerating removal of preferred items. Those prerequisites matter when selecting it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: MSWO procedure. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "MSWO procedure",
    "keywords": [
      "F — Behavior Assessment",
      "MSWO procedure",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "MSWO procedure"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-019",
    "certification": "BCaBA",
    "question": "What is the best interpretation of aggression elevated in both attention and escape conditions?",
    "scenarioText": "Functional analysis data show a student's aggression clearly elevated in both the attention and escape conditions, with low rates in play and alone conditions.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Attention is the function because it was tested first",
        "isCorrect": false,
        "explanation": "Order of testing does not decide function."
      },
      {
        "id": "B",
        "text": "The assessment failed because behavior can have only one function",
        "isCorrect": false,
        "explanation": "A single topography can serve several functions."
      },
      {
        "id": "C",
        "text": "Aggression may be maintained by both attention and escape, and treatment must address both",
        "isCorrect": true,
        "explanation": "Differentiation in two test conditions supports multiple control."
      },
      {
        "id": "D",
        "text": "The low play rate means the student needs no intervention",
        "isCorrect": false,
        "explanation": "Low rates under enriched control conditions are expected and informative."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "One behavior can be maintained by more than one consequence, and clear elevation in two conditions is evidence for multiple functions. A plan that addresses only escape would leave the attention contingency intact. The BCBA should design function-based treatment for each identified relation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Multiple functions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Multiple functions",
    "keywords": [
      "F — Behavior Assessment",
      "Multiple functions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Multiple functions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-020",
    "certification": "BCaBA",
    "question": "What assessment step most likely needs fixing first?",
    "scenarioText": "Two observers disagree sharply on how often 'disrespect' occurred during a class observation.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "The graph's color scheme",
        "isCorrect": false,
        "explanation": "Display choices do not cause observer disagreement."
      },
      {
        "id": "B",
        "text": "The operational definition, which should describe observable behavior clearly enough for independent observers to agree",
        "isCorrect": true,
        "explanation": "Labels such as 'disrespect' invite interpretation; observable definitions support reliable measurement."
      },
      {
        "id": "C",
        "text": "The choice of reinforcers",
        "isCorrect": false,
        "explanation": "Reinforcers come after reliable assessment."
      },
      {
        "id": "D",
        "text": "The length of the school day",
        "isCorrect": false,
        "explanation": "Schedule length is not the source of disagreement."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Reliable assessment starts with operational definitions that specify observable, measurable behavior, with examples and nonexamples where helpful. Interpretive labels let each observer apply private criteria. Agreement should be checked before the team trusts rates or patterns.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Operational definitions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Operational definitions",
    "keywords": [
      "F — Behavior Assessment",
      "Operational definitions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Operational definitions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-021",
    "certification": "BCaBA",
    "question": "Why counterbalance position in this forced-choice assessment?",
    "scenarioText": "A BCaBA presents two items at a time, counterbalances left-right position, and pairs each item with every other item across trials.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "To eliminate the need to record selections",
        "isCorrect": false,
        "explanation": "Recording selections is the core data."
      },
      {
        "id": "B",
        "text": "To ensure every item is chosen equally often",
        "isCorrect": false,
        "explanation": "Equal selection is not expected or desired."
      },
      {
        "id": "C",
        "text": "To prevent a side or position bias from being mistaken for item preference",
        "isCorrect": true,
        "explanation": "If a favored item always sat on one side, position and preference would be confounded."
      },
      {
        "id": "D",
        "text": "To make the assessment last longer",
        "isCorrect": false,
        "explanation": "Duration is not the purpose."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Paired-stimulus assessment can yield a clear ranking, but only if procedural biases are controlled. Counterbalancing position helps ensure choices reflect the items rather than a habit of reaching left or right. Each selection still needs accurate recording.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Paired-stimulus assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Paired-stimulus assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Paired-stimulus assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Paired-stimulus assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-022",
    "certification": "BCaBA",
    "question": "Why might the team analyze the precursors instead?",
    "scenarioText": "A client's severe aggression is almost always preceded by pacing and loud vocalizations. The BCBA is concerned about repeatedly evoking full aggression during assessment.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "If precursors reliably precede aggression and belong to the same response class, assessing them can reveal function with far less risk",
        "isCorrect": true,
        "explanation": "A reliable precursor relation lets the team test hypotheses before dangerous behavior occurs."
      },
      {
        "id": "B",
        "text": "Precursors are easier to ignore",
        "isCorrect": false,
        "explanation": "The point is safety with valid information, not ignoring behavior."
      },
      {
        "id": "C",
        "text": "Precursors prove function without any data",
        "isCorrect": false,
        "explanation": "The precursor relation itself must be verified with data."
      },
      {
        "id": "D",
        "text": "Severe behavior should never be assessed in any form",
        "isCorrect": false,
        "explanation": "Dangerous behavior still needs assessment, designed safely."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Precursor functional analysis can be a safer route when data show precursors reliably precede the dangerous behavior. Delivering the tested consequence for the precursor may reveal the maintaining variables without repeated severe episodes. The BCBA must verify the precursor relation rather than assume it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Precursor assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Precursor assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Precursor assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Precursor assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-023",
    "certification": "BCaBA",
    "question": "What is the most likely explanation and response?",
    "scenarioText": "A toy that ranked first in a preference assessment last month is now pushed away after the child received the same toy at home and uses it daily.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Preferences shift with satiation and experience, so the team should reassess briefly and rotate items",
        "isCorrect": true,
        "explanation": "Satiation and free access commonly reduce an item's value, which is why brief reassessment matters."
      },
      {
        "id": "B",
        "text": "The original ranking should be used all year for consistency",
        "isCorrect": false,
        "explanation": "Stale rankings lead to ineffective consequences."
      },
      {
        "id": "C",
        "text": "The child is being manipulative",
        "isCorrect": false,
        "explanation": "Changing preference is ordinary behavior, not manipulation."
      },
      {
        "id": "D",
        "text": "Preference assessments are useless",
        "isCorrect": false,
        "explanation": "The assessment described preference at that time; conditions changed."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Preference is not a fixed trait; satiation, deprivation, novelty, and context all shift what a client chooses. Brief, frequent preference checks and item rotation keep consequences effective. Treating an old ranking as permanent ignores the variables that produced it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Preference shifts. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Preference shifts",
    "keywords": [
      "F — Behavior Assessment",
      "Preference shifts",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Preference shifts"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-024",
    "certification": "BCaBA",
    "question": "What is the correct conclusion?",
    "scenarioText": "A student reliably chooses stickers in preference assessments, but when stickers follow completed worksheets, completion does not increase.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Preference and reinforcement are the same, so completion should be recorded as increased",
        "isCorrect": false,
        "explanation": "Data must reflect what actually happened."
      },
      {
        "id": "B",
        "text": "Stickers will reinforce behavior if delivered with praise alone",
        "isCorrect": false,
        "explanation": "Adding praise changes the consequence and still requires testing."
      },
      {
        "id": "C",
        "text": "The preference assessment must have been faked",
        "isCorrect": false,
        "explanation": "The two assessments measure different things, so results can differ honestly."
      },
      {
        "id": "D",
        "text": "Stickers are preferred in a choice context but have not been shown to function as reinforcers for worksheet completion",
        "isCorrect": true,
        "explanation": "Only an increase in behavior when a consequence follows it demonstrates reinforcement."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Preference assessments identify what a client chooses or approaches; reinforcer assessments test whether contingent delivery increases behavior. Effort, timing, satiation, and competing contingencies can all separate the two. The team should test other consequences or conditions rather than assume the sticker must work.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Preference vs reinforcer assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Preference vs reinforcer assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Preference vs reinforcer assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Preference vs reinforcer assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-025",
    "certification": "BCaBA",
    "question": "Why is this a problem?",
    "scenarioText": "While probing untaught skills, an RBT begins prompting correct answers and praising each prompted response, then records the skills as present.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Praise is never allowed during assessment",
        "isCorrect": false,
        "explanation": "General encouragement for participation can be appropriate; prompting the answer is the issue."
      },
      {
        "id": "B",
        "text": "Probes must always occur without an adult present",
        "isCorrect": false,
        "explanation": "An adult typically presents probe opportunities."
      },
      {
        "id": "C",
        "text": "Untaught skills should never be assessed",
        "isCorrect": false,
        "explanation": "Assessing untaught skills is how teams find starting points."
      },
      {
        "id": "D",
        "text": "Prompted performance during a probe overstates independent skills and distorts baseline",
        "isCorrect": true,
        "explanation": "Assessment should show what the client does independently under defined conditions."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A probe measures independent performance, so prompts that supply the answer contaminate the result. The team would start teaching from an inflated baseline and may skip needed prerequisites. Participation can still be supported without cueing correct responses.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Probing vs teaching. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Probing vs teaching",
    "keywords": [
      "F — Behavior Assessment",
      "Probing vs teaching",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Probing vs teaching"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-026",
    "certification": "BCaBA",
    "question": "What is the best interpretation of the conflicting teacher and parent rating scales?",
    "scenarioText": "A teacher's rating scale scores escape highest, while a parent's scale for the same child scores attention highest.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The teacher's score wins because school data matter more",
        "isCorrect": false,
        "explanation": "No informant automatically outranks another."
      },
      {
        "id": "B",
        "text": "One informant must be lying",
        "isCorrect": false,
        "explanation": "Different settings can honestly produce different patterns."
      },
      {
        "id": "C",
        "text": "The behavior has no function",
        "isCorrect": false,
        "explanation": "Conflicting indirect results do not mean behavior is functionless."
      },
      {
        "id": "D",
        "text": "Function may differ across settings, so the team should observe in both contexts before concluding",
        "isCorrect": true,
        "explanation": "Behavior can serve different functions under different conditions."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Function is a relation between behavior and environment, so it can differ between school and home. Conflicting rating scales are a reason to observe each context directly rather than declare a winner. The BCaBA should bring the pattern to the BCBA for assessment planning.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Rating scales. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Rating scales",
    "keywords": [
      "F — Behavior Assessment",
      "Rating scales",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Rating scales"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-027",
    "certification": "BCaBA",
    "question": "What is the main value of this records review?",
    "scenarioText": "Before meeting a new client, a BCaBA reviews prior plans, medical information, and school reports with appropriate consent.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It allows the team to copy the old plan unchanged",
        "isCorrect": false,
        "explanation": "Plans must fit current assessment, not be copied by default."
      },
      {
        "id": "B",
        "text": "It proves the current function of behavior",
        "isCorrect": false,
        "explanation": "Old records do not establish current function."
      },
      {
        "id": "C",
        "text": "It provides history, prior interventions, and health or setting factors that shape safe, efficient assessment",
        "isCorrect": true,
        "explanation": "History helps the team avoid repeating failures and notice relevant medical or contextual variables."
      },
      {
        "id": "D",
        "text": "It replaces the need to observe the client",
        "isCorrect": false,
        "explanation": "Records cannot substitute for current direct assessment."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Records review gives context: what has been tried, what changed, and which health or setting events may matter. It makes direct assessment safer and more focused. It does not establish current function or justify reusing an old plan without evaluation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Records review. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Records review",
    "keywords": [
      "F — Behavior Assessment",
      "Records review",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Records review"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-028",
    "certification": "BCaBA",
    "question": "What makes this a reinforcer assessment rather than a preference assessment?",
    "scenarioText": "To test two candidate items, a team arranges brief sessions in which completing a simple response produces one item, then compares response rates across items and a no-consequence condition.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "It measures whether contingent access changes the rate of a response",
        "isCorrect": true,
        "explanation": "The defining feature is testing the effect of contingent consequences on behavior."
      },
      {
        "id": "B",
        "text": "More than one item is involved",
        "isCorrect": false,
        "explanation": "Preference assessments also use multiple items."
      },
      {
        "id": "C",
        "text": "The items were chosen by staff",
        "isCorrect": false,
        "explanation": "Staff selection does not define the method."
      },
      {
        "id": "D",
        "text": "Sessions are brief",
        "isCorrect": false,
        "explanation": "Brief sessions occur in many assessments."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Reinforcer assessment is defined by its dependent variable: behavior under contingent access to a stimulus. Comparing response rates across consequences and a control condition shows which stimuli actually strengthen responding. Choice alone cannot answer that question.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Reinforcer assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Reinforcer assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Reinforcer assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Reinforcer assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-029",
    "certification": "BCaBA",
    "question": "What should the team do with this pattern?",
    "scenarioText": "A scatterplot shows a student's outbursts clustered almost entirely during the hour before lunch, across many days.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Conclude hunger is proven to be the function",
        "isCorrect": false,
        "explanation": "A time pattern suggests variables to examine; it does not prove function."
      },
      {
        "id": "B",
        "text": "Investigate what happens in that period, including activities, demands, staffing, and possible setting events such as hunger or fatigue",
        "isCorrect": true,
        "explanation": "Clustering points assessment toward the activities and conditions in that window."
      },
      {
        "id": "C",
        "text": "Ignore it because scatterplots only show time",
        "isCorrect": false,
        "explanation": "Time patterns are valuable clues for focused observation."
      },
      {
        "id": "D",
        "text": "Move lunch earlier without further assessment",
        "isCorrect": false,
        "explanation": "Changing schedules blindly may miss the actual variables."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Scatterplots reveal when behavior occurs, which helps the team target observation on the activities, people, and setting events in that period. Hunger is one hypothesis among several, including difficult instruction or transitions. Correlation with time is not proof of cause.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Scatterplots. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Scatterplots",
    "keywords": [
      "F — Behavior Assessment",
      "Scatterplots",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Scatterplots"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-030",
    "certification": "BCaBA",
    "question": "What should the BCaBA do before the team treats this as a purely behavioral change?",
    "scenarioText": "A previously calm client suddenly begins hitting during meals, and staff note he has been holding his jaw and sleeping poorly.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Promptly alert the BCBA and family so medical causes, such as dental pain, can be evaluated",
        "isCorrect": true,
        "explanation": "Sudden change plus signs of pain requires medical evaluation alongside behavioral assessment."
      },
      {
        "id": "B",
        "text": "Start an extinction procedure for hitting",
        "isCorrect": false,
        "explanation": "Extinction without assessment could punish pain-related behavior."
      },
      {
        "id": "C",
        "text": "Remove preferred foods until hitting stops",
        "isCorrect": false,
        "explanation": "Withholding food is inappropriate and uninformed."
      },
      {
        "id": "D",
        "text": "Assume the function is escape from meals",
        "isCorrect": false,
        "explanation": "Escape is possible, but pain must be ruled out and hypotheses tested."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Sudden behavior change is a red flag for medical or setting-event variables, and jaw-holding with poor sleep points toward pain. Behavior analysts consider biological factors and refer for medical evaluation rather than assuming a social function. Behavioral assessment can proceed safely in parallel under BCBA direction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Setting events and medical factors. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Setting events and medical factors",
    "keywords": [
      "F — Behavior Assessment",
      "Setting events and medical factors",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Setting events and medical factors"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-031",
    "certification": "BCaBA",
    "question": "For which client is a single-stimulus preference assessment often most appropriate?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A client who scans arrays well and needs a fine-grained ranking",
        "isCorrect": false,
        "explanation": "Array methods would rank items more precisely for this client."
      },
      {
        "id": "B",
        "text": "A client whose preferences are already well established",
        "isCorrect": false,
        "explanation": "Established preferences may need only brief checks."
      },
      {
        "id": "C",
        "text": "A client who requires assessment of twenty items in five minutes",
        "isCorrect": false,
        "explanation": "Single-stimulus methods are relatively time-consuming."
      },
      {
        "id": "D",
        "text": "A client who has difficulty choosing between items or tends to grab whatever is closest",
        "isCorrect": true,
        "explanation": "Presenting one item at a time removes choice and position-bias demands."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Single-stimulus assessment presents one item at a time and records approach or engagement, which suits clients who cannot yet scan or choose reliably. Its trade-off is weaker discrimination among items, since many may be accepted. Method selection depends on the client's repertoire and the question being asked.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Single-stimulus assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Single-stimulus assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Single-stimulus assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Single-stimulus assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-032",
    "certification": "BCaBA",
    "question": "What is her appropriate role with the results?",
    "scenarioText": "A BCaBA administers sections of a curriculum-based skills assessment, probing whether a child can match, imitate, and follow simple instructions.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Discard items the child refused and score them as mastered",
        "isCorrect": false,
        "explanation": "Refusal is not mastery and should be recorded honestly."
      },
      {
        "id": "B",
        "text": "Teach every unmastered item in the order printed",
        "isCorrect": false,
        "explanation": "A curriculum sequence does not replace individualized, socially valid goal selection."
      },
      {
        "id": "C",
        "text": "Score and summarize accurately, note conditions that affected performance, and review goal selection with the supervising BCBA",
        "isCorrect": true,
        "explanation": "Accurate administration, scoring, and contextual notes are core assistant-level contributions."
      },
      {
        "id": "D",
        "text": "Independently write and approve the full treatment plan from the scores",
        "isCorrect": false,
        "explanation": "Final clinical planning and approval rest with the BCBA."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "BCaBAs commonly administer and score skills assessments and summarize strengths, gaps, and conditions that influenced performance. Goal selection and plan approval happen with the BCBA, weighing family priorities and social validity alongside scores. A printed sequence is a guide, not an individualized plan.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Skills assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Skills assessment",
    "keywords": [
      "F — Behavior Assessment",
      "Skills assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Skills assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-033",
    "certification": "BCaBA",
    "question": "What does this feedback indicate?",
    "scenarioText": "A plan reduces a child's calling out, but the family says the procedures feel harsh and the goal matters far less to them than independent dressing.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The team should hide the procedures from the family",
        "isCorrect": false,
        "explanation": "Concealment violates honesty and consent."
      },
      {
        "id": "B",
        "text": "Families should not judge treatment goals",
        "isCorrect": false,
        "explanation": "Family priorities are central to goal selection."
      },
      {
        "id": "C",
        "text": "Social validity is poor, so goals and procedures need review with the family and BCBA",
        "isCorrect": true,
        "explanation": "Social validity covers whether goals, procedures, and outcomes matter to and are accepted by those affected."
      },
      {
        "id": "D",
        "text": "The plan is successful because the graph improved",
        "isCorrect": false,
        "explanation": "Behavior change alone does not make a plan acceptable or important."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Social validity asks whether the goals are important, the procedures acceptable, and the outcomes meaningful to the client and family. A tidy graph for a goal the family does not value, achieved through procedures they find harsh, is not a success. Their feedback should drive revision under BCBA direction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Social validity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Social validity",
    "keywords": [
      "F — Behavior Assessment",
      "Social validity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Social validity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-f-034",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with this result?",
    "scenarioText": "A behavior reported as frequent at school barely occurs in any functional analysis condition conducted in a clinic room.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Report that the analysis was inconclusive and work with the BCBA to consider missing variables, such as specific tasks, people, or setting events",
        "isCorrect": true,
        "explanation": "Low, undifferentiated data are inconclusive and point to variables the conditions did not capture."
      },
      {
        "id": "B",
        "text": "Conclude the school reports were false",
        "isCorrect": false,
        "explanation": "Behavior can be setting-specific without anyone misreporting."
      },
      {
        "id": "C",
        "text": "Pick the condition with the single occurrence as the function",
        "isCorrect": false,
        "explanation": "One occurrence cannot support a functional conclusion."
      },
      {
        "id": "D",
        "text": "Repeat the same conditions until the behavior eventually appears",
        "isCorrect": false,
        "explanation": "Repetition without redesign wastes time and may still miss the relevant context."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "When behavior does not occur, a functional analysis has not tested its hypotheses, whatever the reason. The relevant demands, people, materials, or setting events may be absent in the clinic. The BCaBA should present the inconclusive result honestly and help the BCBA redesign assessment, perhaps in the natural setting.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment: Undifferentiated FA — low rates. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain F — Behavior Assessment",
    "category": "F — Behavior Assessment",
    "subCategory": "Undifferentiated FA — low rates",
    "keywords": [
      "F — Behavior Assessment",
      "Undifferentiated FA — low rates",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain F",
      "Undifferentiated FA — low rates"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-001",
    "certification": "BCaBA",
    "question": "Why should the check-ins reduce calling out?",
    "scenarioText": "Assessment shows a student calls out mainly for teacher attention, roughly every 5 minutes. The BCBA approves noncontingent attention: the teacher checks in with brief friendly attention every 3 minutes regardless of what the student is doing, while a hand-raising program runs alongside it.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "They function as an abolishing operation, lowering the current value of attention so calling out is less worth doing",
        "isCorrect": true,
        "explanation": "Correct: free access to the functional reinforcer reduces the motivation to earn it through problem behavior."
      },
      {
        "id": "B",
        "text": "They teach the student that calling out produces faster attention",
        "isCorrect": false,
        "explanation": "Check-ins arrive on a timer, not as a result of calling out."
      },
      {
        "id": "C",
        "text": "They work only because the student finds check-ins aversive",
        "isCorrect": false,
        "explanation": "Preferred attention is not aversive; that is the point of delivering it."
      },
      {
        "id": "D",
        "text": "They punish calling out by interrupting it",
        "isCorrect": false,
        "explanation": "Attention is the reinforcer here, not a punisher."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "NCR with the functional reinforcer works largely through an abolishing operation: attention delivered often and for free is worth less, so the behavior that used to buy it declines. Pairing NCR with teaching an appropriate request matters, because NCR alone does not build a replacement skill.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Antecedent interventions — NCR. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Antecedent interventions — NCR",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Antecedent interventions — NCR",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Antecedent interventions — NCR"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-002",
    "certification": "BCaBA",
    "question": "What makes this an antecedent intervention rather than a consequence strategy?",
    "scenarioText": "A learner refuses writing tasks most mornings. Within the approved plan, the BCaBA begins offering a choice before work starts: write about trains or about dogs, with a pencil or a pen, at the desk or the table. Refusals drop sharply.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Antecedent interventions never involve preferred items",
        "isCorrect": false,
        "explanation": "Preferred options are commonly part of antecedent arrangements."
      },
      {
        "id": "B",
        "text": "Choice is a form of reinforcement for completed work",
        "isCorrect": false,
        "explanation": "Here choice precedes the work instead of following it."
      },
      {
        "id": "C",
        "text": "The choices are delivered only after the learner refuses",
        "isCorrect": false,
        "explanation": "Offering choices after refusal could actually reinforce refusing."
      },
      {
        "id": "D",
        "text": "The choices are arranged before the task begins, changing the conditions that used to set the occasion for refusal",
        "isCorrect": true,
        "explanation": "Correct: the change happens before the behavior, in the conditions surrounding the task."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Antecedent interventions modify what comes before behavior, and offering genuine choices up front can reduce the aversiveness of a task and prevent escape behavior. Timing is critical, since the same choices offered only after refusal could end up reinforcing the refusal.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Antecedent interventions — choice. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Antecedent interventions — choice",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Antecedent interventions — choice",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Antecedent interventions — choice"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-003",
    "certification": "BCaBA",
    "question": "What do these changes have in common?",
    "scenarioText": "A preschooler bolts from the classroom during noisy transitions. Within the BCBA-approved plan, the team moves her cubby away from the door, puts a visual schedule at her eye level, defines a clear waiting spot with floor markers, and staggers her transition a minute ahead of the crowd.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "They restrict her movement as a punishment",
        "isCorrect": false,
        "explanation": "Nothing here removes reinforcement or adds an aversive after behavior."
      },
      {
        "id": "B",
        "text": "They rely on her understanding verbal rules",
        "isCorrect": false,
        "explanation": "The supports are physical and visual, not rule-based."
      },
      {
        "id": "C",
        "text": "They rearrange the environment and routine in advance so the safe behavior is easier and bolting is less likely",
        "isCorrect": true,
        "explanation": "Correct: environmental arrangement is preventive design of space, cues, and timing."
      },
      {
        "id": "D",
        "text": "They are consequences delivered after bolting",
        "isCorrect": false,
        "explanation": "All changes happen before any bolting."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Environmental arrangement changes the setting itself, including layout, materials, cues, and timing, so appropriate behavior is the path of least resistance. It pairs well with teaching the replacement skill directly, since prevention alone does not build new behavior for settings the team cannot redesign.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Antecedent interventions — environmental arrangement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Antecedent interventions — environmental arrangement",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Antecedent interventions — environmental arrangement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Antecedent interventions — environmental arrangement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-004",
    "certification": "BCaBA",
    "question": "What is the intended mechanism of this procedure?",
    "scenarioText": "A student rarely complies with 'open your workbook,' but almost always complies with quick requests like 'give me five,' 'touch your nose,' and 'clap once.' The BCBA approves a sequence of three or four easy requests with praise, immediately followed by the workbook request.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Placing noncompliance on extinction",
        "isCorrect": false,
        "explanation": "Extinction is not the active ingredient described."
      },
      {
        "id": "B",
        "text": "Teaching the student that hard requests can be avoided by doing easy ones",
        "isCorrect": false,
        "explanation": "The hard request still arrives; it is not avoided."
      },
      {
        "id": "C",
        "text": "Building behavioral momentum, so a run of reinforced compliance carries into the harder request",
        "isCorrect": true,
        "explanation": "Correct: momentum from recent reinforced compliance makes the next compliance more likely."
      },
      {
        "id": "D",
        "text": "Satiating the student on praise so praise stops mattering",
        "isCorrect": false,
        "explanation": "The praise is meant to strengthen complying, not to lose its value."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "A high-probability request sequence uses behavioral momentum: several easy, reinforced compliances make compliance with the following low-probability request more likely. The easy requests must be genuinely high-probability and delivered quickly, or the momentum effect disappears.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Antecedent interventions — high-probability request sequence. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Antecedent interventions — high-probability request sequence",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Antecedent interventions — high-probability request sequence",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Antecedent interventions — high-probability request sequence"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-005",
    "certification": "BCaBA",
    "question": "This previewing strategy is best known as what?",
    "scenarioText": "A child becomes distressed at unexpected transitions, especially fire drills and assembly days. The team starts reviewing a simple visual schedule each morning and giving a brief, calm preview a few minutes before any change in routine.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Contingency contracting",
        "isCorrect": false,
        "explanation": "Contracting involves a written agreement about behavior and consequences."
      },
      {
        "id": "B",
        "text": "Priming",
        "isCorrect": true,
        "explanation": "Correct: priming prepares the learner for upcoming events or expectations before they occur."
      },
      {
        "id": "C",
        "text": "Response interruption",
        "isCorrect": false,
        "explanation": "Response interruption acts on behavior already in progress."
      },
      {
        "id": "D",
        "text": "Stimulus fading",
        "isCorrect": false,
        "explanation": "Stimulus fading gradually changes a teaching stimulus."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Priming gives the learner advance information about what is coming, which reduces the surprise and uncertainty that often trigger problem behavior at transitions. It is a preventive, antecedent move rather than something done to behavior already underway.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Antecedent interventions — priming. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Antecedent interventions — priming",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Antecedent interventions — priming",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Antecedent interventions — priming"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-006",
    "certification": "BCaBA",
    "question": "What is the main advantage of this arrangement for this learner?",
    "scenarioText": "A learner loses interest during long routines and rarely contacts the payoff at the end. For making a sandwich, staff complete every step except the last one, which the learner does herself before eating the sandwich; earlier steps are added one at a time.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "She never needs prompts",
        "isCorrect": false,
        "explanation": "Prompts are still used and faded within each step."
      },
      {
        "id": "B",
        "text": "The task analysis becomes unnecessary",
        "isCorrect": false,
        "explanation": "Chaining of any kind depends on a task analysis."
      },
      {
        "id": "C",
        "text": "She practices every step in every session",
        "isCorrect": false,
        "explanation": "That describes total task presentation."
      },
      {
        "id": "D",
        "text": "She finishes the routine and contacts the natural reinforcer on every trial from the very start",
        "isCorrect": true,
        "explanation": "Correct: backward chaining always ends with the learner completing the chain and reaching its payoff."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Backward chaining teaches the last step first, so the learner completes the routine and earns its natural reinforcer on every trial, which can keep motivation high. Each earlier step is then added in front of a sequence she can already finish.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Chaining — backward. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Chaining — backward",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Chaining — backward",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Chaining — backward"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-007",
    "certification": "BCaBA",
    "question": "Which chaining method is this?",
    "scenarioText": "A toothbrushing task analysis has eight steps. The learner is taught step one to independence while staff complete the rest, then steps one and two, and so on through the routine.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Forward chaining",
        "isCorrect": true,
        "explanation": "Correct: training starts at the beginning and adds steps in order."
      },
      {
        "id": "B",
        "text": "Backward chaining",
        "isCorrect": false,
        "explanation": "Backward chaining teaches the last step first."
      },
      {
        "id": "C",
        "text": "Total task presentation",
        "isCorrect": false,
        "explanation": "Total task would practice every step each session."
      },
      {
        "id": "D",
        "text": "Shaping",
        "isCorrect": false,
        "explanation": "Shaping builds one new topography, not a sequence of steps."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Forward chaining teaches the first step of a task analysis, then the first two, adding steps in their natural order while the trainer completes the remainder. Its main cost is that the learner reaches the natural payoff of the finished routine only through the trainer's help for a long while.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Chaining — forward. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Chaining — forward",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Chaining — forward",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Chaining — forward"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-008",
    "certification": "BCaBA",
    "question": "Which approach is this, and why does it fit him?",
    "scenarioText": "A teenager can already do most steps of doing laundry with light prompts, and errors do not upset him. Each session he goes through the whole routine from start to finish, with staff prompting only the steps where he gets stuck.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Total task presentation, because he has most steps and benefits from practicing the full sequence each time",
        "isCorrect": true,
        "explanation": "Correct: the entire chain is practiced each session, with help only where needed."
      },
      {
        "id": "B",
        "text": "Forward chaining, because training begins with sorting clothes",
        "isCorrect": false,
        "explanation": "Forward chaining would limit training to the early steps first."
      },
      {
        "id": "C",
        "text": "Backward chaining, because he folds clothes last",
        "isCorrect": false,
        "explanation": "Backward chaining would start training at the final step."
      },
      {
        "id": "D",
        "text": "Shaping, because approximations of laundry are reinforced",
        "isCorrect": false,
        "explanation": "The steps already exist; nothing new is being shaped."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Total task presentation runs the whole chain every session and prompts where needed, which is efficient when the learner already has most steps and tolerates correction. It also keeps each step in its natural context, since the finished previous step becomes the cue for the next one.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Chaining — total task. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Chaining — total task",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Chaining — total task",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Chaining — total task"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-009",
    "certification": "BCaBA",
    "question": "Which element is most essential for this contract to work as a behavior-change tool?",
    "scenarioText": "A BCaBA helps draft a contract for a teenager: if she is in bed with her phone charging in the kitchen by 10:30 on five school nights, she chooses Saturday's family activity. The contract states who checks, when, and what happens if the week falls short, and everyone signs it.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Legalistic language that makes it feel binding",
        "isCorrect": false,
        "explanation": "Tone matters far less than clarity and agreement."
      },
      {
        "id": "B",
        "text": "A clearly specified, observable behavior linked to a specified consequence that all parties agreed to in advance",
        "isCorrect": true,
        "explanation": "Correct: contracts work through explicit if-then terms that everyone understands and accepted."
      },
      {
        "id": "C",
        "text": "Keeping the terms vague so they can be adjusted daily",
        "isCorrect": false,
        "explanation": "Vagueness invites arguments about whether the terms were met."
      },
      {
        "id": "D",
        "text": "A penalty severe enough to guarantee compliance",
        "isCorrect": false,
        "explanation": "Harsh penalties undermine buy-in and are not the mechanism."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "A contingency contract spells out the behavior, the consequence, and how completion will be verified, and it works best when the learner helped negotiate terms they can actually meet. Fairness and clarity matter more than severity, since a contract the teenager sees as rigged will simply be ignored.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Contingency contracting. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Contingency contracting",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Contingency contracting",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Contingency contracting"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-010",
    "certification": "BCaBA",
    "question": "Which procedure best fits this function and goal?",
    "scenarioText": "Assessment shows a boy taps his teacher's arm repeatedly and calls out during independent work, and the behavior reliably produces teacher attention. He can raise his hand, but rarely does. The BCBA asks the BCaBA to help draft a differential reinforcement procedure.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "DRL: reinforce calling out only when it happens fewer than three times per hour",
        "isCorrect": false,
        "explanation": "DRL would still reinforce the problem behavior at a low rate, which is not the goal here."
      },
      {
        "id": "B",
        "text": "DRH: reinforce increasingly higher rates of calling out",
        "isCorrect": false,
        "explanation": "DRH increases a behavior's rate, the opposite of what is wanted."
      },
      {
        "id": "C",
        "text": "DRA: give prompt teacher attention for hand-raising and withhold attention for calling out",
        "isCorrect": true,
        "explanation": "Correct: DRA reinforces an alternative response that produces the same reinforcer."
      },
      {
        "id": "D",
        "text": "DRO: deliver attention if no calling out occurs for a set interval",
        "isCorrect": false,
        "explanation": "DRO can reduce calling out but teaches no appropriate way to get attention."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "When assessment identifies the reinforcer and a suitable replacement exists, DRA is strongest because hand-raising earns the same attention that maintained calling out. DRO reinforces mere absence without building a replacement, DRL keeps paying off the problem behavior, and DRH is for behaviors you want more of.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Differential reinforcement — DRA by function. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Differential reinforcement — DRA by function",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Differential reinforcement — DRA by function",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Differential reinforcement — DRA by function"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-011",
    "certification": "BCaBA",
    "question": "Differential reinforcement of high rates (DRH) is the right choice when the goal is to do what?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Reduce a behavior that is acceptable only in small amounts",
        "isCorrect": false,
        "explanation": "That describes DRL."
      },
      {
        "id": "B",
        "text": "Eliminate a dangerous behavior as quickly as possible",
        "isCorrect": false,
        "explanation": "DRH increases responding, so it cannot eliminate a behavior."
      },
      {
        "id": "C",
        "text": "Reinforce any behavior other than a specified problem behavior",
        "isCorrect": false,
        "explanation": "That describes DRO."
      },
      {
        "id": "D",
        "text": "Increase how often an appropriate behavior occurs, such as peer initiations during play",
        "isCorrect": true,
        "explanation": "Correct: DRH pays off when the rate of a desired behavior meets or exceeds a criterion."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "DRH delivers reinforcement when a desired behavior occurs at or above a specified rate, making it useful for skills like social initiations that the learner already has but uses too rarely. Absence-based and low-rate arrangements belong to DRO and DRL, and DRH never serves to eliminate behavior.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Differential reinforcement — DRH. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Differential reinforcement — DRH",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Differential reinforcement — DRH",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Differential reinforcement — DRH"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-012",
    "certification": "BCaBA",
    "question": "Why is this best described as DRI rather than a general DRA?",
    "scenarioText": "During circle time a child repeatedly puts her fingers in her mouth. The BCBA-approved plan reinforces her for holding a fidget with both hands during circle, and staff do not provide the usual verbal reminders when fingers go to her mouth.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Because fidgets are always incompatible behaviors in any plan",
        "isCorrect": false,
        "explanation": "Incompatibility depends on the specific responses, not on the object itself."
      },
      {
        "id": "B",
        "text": "Because reinforcement is delivered on a time-based schedule",
        "isCorrect": false,
        "explanation": "Timing of delivery does not define DRI."
      },
      {
        "id": "C",
        "text": "Because holding the fidget with both hands physically cannot occur at the same time as fingers in the mouth",
        "isCorrect": true,
        "explanation": "Correct: the reinforced response is topographically incompatible with the problem behavior."
      },
      {
        "id": "D",
        "text": "Because the plan reinforces the absence of mouthing",
        "isCorrect": false,
        "explanation": "Absence-based reinforcement would be DRO."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "DRI is the special case of alternative reinforcement where the two responses cannot happen simultaneously, and both hands occupied with a fidget rules out fingers in the mouth. The plan is not paying for absence alone, and whether responses are incompatible always depends on their actual topographies.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Differential reinforcement — DRI. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Differential reinforcement — DRI",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Differential reinforcement — DRI",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Differential reinforcement — DRI"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-013",
    "certification": "BCaBA",
    "question": "Which differential reinforcement procedure matches this goal?",
    "scenarioText": "A student asks to use the bathroom about eight times per class period. Medical causes have been ruled out, and the team agrees some requests are appropriate, so they do not want to eliminate requesting altogether.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "DRL, reinforcing the student when requests stay at or below a set low number per period",
        "isCorrect": true,
        "explanation": "Correct: DRL is designed for behaviors that are acceptable at low rates but problematic when frequent."
      },
      {
        "id": "B",
        "text": "DRO, reinforcing periods with zero bathroom requests",
        "isCorrect": false,
        "explanation": "DRO targets total absence, but the team wants requesting to continue at a reasonable rate."
      },
      {
        "id": "C",
        "text": "DRI, reinforcing a behavior that cannot occur at the same time as requesting",
        "isCorrect": false,
        "explanation": "Incompatibility is not the issue; rate is."
      },
      {
        "id": "D",
        "text": "Extinction, ignoring every bathroom request",
        "isCorrect": false,
        "explanation": "Ignoring all requests is unsafe and ignores the agreed goal."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "DRL fits when a behavior is fine occasionally but happens too often, because reinforcement depends on the rate staying low rather than on the behavior disappearing. DRO and extinction both push toward zero, which the team explicitly does not want, and DRI addresses incompatibility rather than frequency.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Differential reinforcement — DRL. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Differential reinforcement — DRL",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Differential reinforcement — DRL",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Differential reinforcement — DRL"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-014",
    "certification": "BCaBA",
    "question": "What initial DRO interval is best supported by these baseline data?",
    "scenarioText": "Baseline data show a learner hums loudly about every 4 minutes on average, with gaps between episodes ranging from 1 to 7 minutes. The BCBA approves a fixed-interval DRO as a short-term measure while a replacement skill is taught separately.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "About 2 to 3 minutes, shorter than the average gap between episodes",
        "isCorrect": true,
        "explanation": "Correct: an interval below the mean interresponse time lets the learner succeed often at first."
      },
      {
        "id": "B",
        "text": "10 minutes, because a challenging interval produces faster change",
        "isCorrect": false,
        "explanation": "An interval well beyond baseline gaps means the learner almost never earns reinforcement."
      },
      {
        "id": "C",
        "text": "30 seconds, so reinforcement is delivered almost continuously",
        "isCorrect": false,
        "explanation": "This is so short it barely requires any change and wastes teaching opportunities."
      },
      {
        "id": "D",
        "text": "7 minutes, matching the longest gap seen in baseline",
        "isCorrect": false,
        "explanation": "Matching the best baseline gap means success would be rare."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Initial DRO intervals are usually set below the average interresponse time so the learner contacts reinforcement for absence of the behavior right away, then the interval grows as data allow. Intervals at or above the longest baseline gap produce mostly failure, while a near-continuous interval demands almost nothing.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Differential reinforcement — DRO interval setting. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Differential reinforcement — DRO interval setting",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Differential reinforcement — DRO interval setting",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Differential reinforcement — DRO interval setting"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-015",
    "certification": "BCaBA",
    "question": "What does this pattern show, and what should teaching do next?",
    "scenarioText": "A student touches the red card correctly when asked, but data show the red card was almost always placed on the left. When staff randomize positions, he keeps touching the left card whatever its color.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "He has mastered colors and is simply bored; move to harder colors",
        "isCorrect": false,
        "explanation": "Performance collapsed when position changed, so colors were never in control."
      },
      {
        "id": "B",
        "text": "Position, not color, controls his responding; teaching should randomize placement and reinforce only color-based choices, with prompts faded carefully",
        "isCorrect": true,
        "explanation": "Correct: this is faulty stimulus control, fixed by varying irrelevant features and reinforcing the relevant one."
      },
      {
        "id": "C",
        "text": "Reinforcement is too frequent; thin the schedule",
        "isCorrect": false,
        "explanation": "Schedule density is not the problem revealed by the data."
      },
      {
        "id": "D",
        "text": "He cannot learn discriminations; drop the goal",
        "isCorrect": false,
        "explanation": "One flawed arrangement says nothing about his capacity to learn."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Learners respond to whatever stimulus feature reliably predicts reinforcement, and here position did that job better than color. Discrimination training has to vary irrelevant features like position and materials from the start, or the team ends up teaching a habit that looks like a skill until conditions change.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Discrimination training — stimulus control. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Discrimination training — stimulus control",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Discrimination training — stimulus control",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Discrimination training — stimulus control"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-016",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond?",
    "scenarioText": "A BCBA-designed plan places attention-maintained screaming on extinction while teaching a request card. On day two the screaming is louder and longer than baseline, and a staff member suggests comforting the learner 'just this once' because the plan clearly is not working.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Explain that a temporary burst is expected, keep the learner and others safe without delivering attention for screaming, and report the data to the BCBA",
        "isCorrect": true,
        "explanation": "Correct: safety plus procedural fidelity, with data going to the supervising BCBA."
      },
      {
        "id": "B",
        "text": "Switch to reinforcing screaming at a low rate for the rest of the week",
        "isCorrect": false,
        "explanation": "Reinforcing the burst teaches that louder screaming eventually pays off."
      },
      {
        "id": "C",
        "text": "Add a time-out procedure on the spot to stop the burst",
        "isCorrect": false,
        "explanation": "The BCaBA cannot add a restrictive procedure that the BCBA has not approved."
      },
      {
        "id": "D",
        "text": "Agree, because an increase in behavior proves extinction has failed",
        "isCorrect": false,
        "explanation": "An early increase is a well-known extinction effect, not proof of failure."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Extinction commonly produces a temporary burst in frequency, duration, or intensity before behavior declines, and giving in during the burst reinforces the escalated form. The BCaBA's job is to maintain safety and fidelity and bring the data to the BCBA, not to invent restrictive procedures or rewrite the plan alone.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Extinction — burst and safety. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Extinction — burst and safety",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Extinction — burst and safety",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Extinction — burst and safety"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-017",
    "certification": "BCaBA",
    "question": "What phenomenon most likely explains the return of hitting?",
    "scenarioText": "Hitting to escape worksheets dropped to near zero after the learner was taught to request a break, and break requests were reinforced every time. This week staff began thinning break requests quickly, honoring only about half of them, and hitting has reappeared.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Spontaneous recovery, because time has passed since extinction",
        "isCorrect": false,
        "explanation": "Spontaneous recovery follows a break in time, not a change in the replacement's payoff."
      },
      {
        "id": "B",
        "text": "Resurgence, because reinforcement for the replacement behavior became leaner",
        "isCorrect": true,
        "explanation": "Correct: a previously extinguished response returns when reinforcement for the newer response worsens."
      },
      {
        "id": "C",
        "text": "Satiation, because breaks have lost their value",
        "isCorrect": false,
        "explanation": "If breaks had lost value, escape behavior in general would drop, not shift back to hitting."
      },
      {
        "id": "D",
        "text": "Generalization, because hitting now occurs with new staff",
        "isCorrect": false,
        "explanation": "The scenario says nothing about new people or settings."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Resurgence is the reappearance of an older, extinguished response when conditions for the current response get worse, exactly what rapid thinning of break requests did here. The practical lesson is to thin replacement reinforcement gradually and watch for the old behavior, rather than assuming time alone brought it back.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Extinction — resurgence. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Extinction — resurgence",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Extinction — resurgence",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Extinction — resurgence"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-018",
    "certification": "BCaBA",
    "question": "A behavior that reached zero during extinction reappears briefly after a two-week school holiday, even though nobody reinforced it during the break. What is this called, and what usually happens if extinction stays in place?",
    "questionType": "multiple_choice",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Discrimination; the behavior now occurs only at school",
        "isCorrect": false,
        "explanation": "Nothing here involves responding differently across stimuli."
      },
      {
        "id": "B",
        "text": "Spontaneous recovery; the recovered behavior is typically weaker and fades again if it stays unreinforced",
        "isCorrect": true,
        "explanation": "Correct: time away can bring back a weaker version that re-extinguishes without reinforcement."
      },
      {
        "id": "C",
        "text": "Resurgence; it continues until the replacement behavior is retrained",
        "isCorrect": false,
        "explanation": "Resurgence requires worsened reinforcement for another response, which is not described."
      },
      {
        "id": "D",
        "text": "An extinction burst; the behavior will keep escalating",
        "isCorrect": false,
        "explanation": "Bursts occur soon after extinction begins, not after a long quiet period."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Spontaneous recovery is the reappearance of an extinguished behavior after time has passed, usually at lower strength than the original. Holding extinction in place typically lets it fade again quickly, whereas reinforcing it would rebuild it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Extinction — spontaneous recovery. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Extinction — spontaneous recovery",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Extinction — spontaneous recovery",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Extinction — spontaneous recovery"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-019",
    "certification": "BCaBA",
    "question": "Which FCT design best matches this assessment?",
    "scenarioText": "A functional assessment shows a nonvocal learner bangs his head on the table mainly when a preferred music activity ends, and staff usually restart the music to keep him safe. He can exchange picture cards and already does so for snacks.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Teach him to point to a calm-down corner whenever music ends",
        "isCorrect": false,
        "explanation": "A calm-down corner is not functionally equivalent to more music."
      },
      {
        "id": "B",
        "text": "Teach him to exchange a 'break' card that removes table work",
        "isCorrect": false,
        "explanation": "A break does not produce the music that maintains the behavior."
      },
      {
        "id": "C",
        "text": "Teach him to exchange a 'more music' card, honor it immediately at first, and avoid restarting music after head-banging while keeping him safe",
        "isCorrect": true,
        "explanation": "Correct: the communicative response produces the same reinforcer, quickly and reliably, while the problem behavior no longer does."
      },
      {
        "id": "D",
        "text": "Reinforce any quiet sitting after music ends with a sticker",
        "isCorrect": false,
        "explanation": "A sticker for absence neither matches the function nor teaches communication."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "FCT works when the new communicative response is functionally equivalent, meaning it buys exactly what the problem behavior used to buy, and when it is easier and more reliable than the old behavior. Break cards, calm corners, and stickers all miss the identified reinforcer here, which is continued music.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Functional communication training. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Functional communication training",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Functional communication training",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Functional communication training"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-020",
    "certification": "BCaBA",
    "question": "Which plan best supports both generalization and maintenance?",
    "scenarioText": "A learner mastered greeting peers with a wave and 'hi' in one room, with one teacher using the same cue and tokens in every session. The team now wants the skill to show up in ordinary school life and to last after formal teaching ends.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "End tokens and practice on the same day the mastery criterion is met",
        "isCorrect": false,
        "explanation": "Abrupt withdrawal of both practice and reinforcement invites loss of the skill."
      },
      {
        "id": "B",
        "text": "Keep token reinforcement at full strength in the original room forever",
        "isCorrect": false,
        "explanation": "Permanent artificial reinforcement in one setting builds neither transfer nor durability."
      },
      {
        "id": "C",
        "text": "Practice greetings only with the original teacher so conditions stay consistent",
        "isCorrect": false,
        "explanation": "One person and one setting is the opposite of loose training."
      },
      {
        "id": "D",
        "text": "Train loosely by varying the people, places, times, and exact cues, while gradually shifting to the natural consequences of greeting and probing occasionally",
        "isCorrect": true,
        "explanation": "Correct: loose training keeps irrelevant features from gaining control, and natural reinforcers are what keep skills alive."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Training loosely varies the noncritical features of teaching, such as who is present, where it happens, and how cues are worded, so the skill does not become tied to one rigid routine. Maintenance then depends on the behavior contacting its natural outcomes, like peers smiling and replying, with occasional probes to catch slippage early.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Generalization and maintenance — loose training. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Generalization and maintenance — loose training",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Generalization and maintenance — loose training",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Generalization and maintenance — loose training"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-021",
    "certification": "BCaBA",
    "question": "Which step uses the strategy of programming common stimuli?",
    "scenarioText": "A student uses a visual schedule and a break card successfully in the resource room, and the team wants both skills to appear in the general education classroom next month.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Placing the same visual schedule and break card, in the same format, in the general education classroom before the move",
        "isCorrect": true,
        "explanation": "Correct: salient cues from the teaching setting are carried into the new setting."
      },
      {
        "id": "B",
        "text": "Reinforcing break requests only every other time",
        "isCorrect": false,
        "explanation": "That describes intermittent reinforcement, not shared cues."
      },
      {
        "id": "C",
        "text": "Teaching the skills again from scratch in the new classroom",
        "isCorrect": false,
        "explanation": "Reteaching may help, but it is not the common-stimuli strategy."
      },
      {
        "id": "D",
        "text": "Removing the schedule so the student becomes independent of it",
        "isCorrect": false,
        "explanation": "Removing the cues removes the very stimuli that support the skills."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Programming common stimuli means making the generalization setting share important features with the teaching setting, so the cues that already control behavior are present where the behavior is needed. Portable supports like schedules and cards are ideal for this because they travel with the learner.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Generalization — common stimuli. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Generalization — common stimuli",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Generalization — common stimuli",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Generalization — common stimuli"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-022",
    "certification": "BCaBA",
    "question": "Why do indiscriminable contingencies, such as reinforcement the learner cannot predict, tend to support maintenance and generalization?",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Staff no longer need to collect data",
        "isCorrect": false,
        "explanation": "Data collection matters more, not less, when schedules get lean."
      },
      {
        "id": "B",
        "text": "The learner stops responding to antecedents altogether",
        "isCorrect": false,
        "explanation": "Antecedent control remains; it is the contingency that is hard to discriminate."
      },
      {
        "id": "C",
        "text": "Unpredictable reinforcement is always more valuable than predictable reinforcement",
        "isCorrect": false,
        "explanation": "Value depends on many variables; predictability of availability is the key point here."
      },
      {
        "id": "D",
        "text": "The learner cannot tell whether reinforcement is available, so the behavior persists across times and settings instead of occurring only when payoff is obvious",
        "isCorrect": true,
        "explanation": "Correct: when the learner cannot discriminate reinforced from unreinforced conditions, responding continues broadly."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "If a learner can tell exactly when reinforcement is on offer, behavior tends to appear only then. Making reinforcement intermittent and unpredictable blurs that discrimination, so the behavior holds up in settings and moments where payoff is uncertain, which is most of real life.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Generalization — indiscriminable contingencies. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Generalization — indiscriminable contingencies",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Generalization — indiscriminable contingencies",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Generalization — indiscriminable contingencies"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-023",
    "certification": "BCaBA",
    "question": "Which generalization strategy is this?",
    "scenarioText": "A child says 'cup' only for the blue plastic cup used in teaching sessions. The BCBA asks the BCaBA to gather cups of different colors, sizes, and materials, plus photos and drawings, and to teach across them while probing untrained cups.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Sequential modification",
        "isCorrect": false,
        "explanation": "Sequential modification reacts after generalization fails in a new setting."
      },
      {
        "id": "B",
        "text": "Indiscriminable contingencies",
        "isCorrect": false,
        "explanation": "That strategy hides when reinforcement will occur."
      },
      {
        "id": "C",
        "text": "Training loosely",
        "isCorrect": false,
        "explanation": "Loose training varies noncritical teaching conditions broadly; here the exemplars of the concept itself are the focus."
      },
      {
        "id": "D",
        "text": "Multiple exemplar training",
        "isCorrect": true,
        "explanation": "Correct: teaching across varied examples, including non-examples when needed, builds a concept that extends to new ones."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Multiple exemplar training teaches a response across a sample of the stimuli the learner will meet, so untrained members of the class come to evoke it too. Probing untrained cups tells the team whether a genuine concept formed or whether the child memorized the teaching set.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Generalization — multiple exemplars. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Generalization — multiple exemplars",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Generalization — multiple exemplars",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Generalization — multiple exemplars"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-024",
    "certification": "BCaBA",
    "question": "What is the most important caution with this dependent group contingency?",
    "scenarioText": "A teacher tells the class that if one named student, chosen because he rarely gets positive peer attention, turns in his homework all week, the whole class earns a popcorn party. The BCaBA is asked about risks before this starts.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Dependent contingencies never change behavior",
        "isCorrect": false,
        "explanation": "These arrangements can be powerful, which is exactly why care is needed."
      },
      {
        "id": "B",
        "text": "The contingency is illegal in schools",
        "isCorrect": false,
        "explanation": "No such blanket rule exists."
      },
      {
        "id": "C",
        "text": "If the student fails, peers may blame or pressure him, so the criterion must be very achievable and the team should monitor peer interactions",
        "isCorrect": true,
        "explanation": "Correct: tying everyone's payoff to one child can backfire socially if the goal is missed."
      },
      {
        "id": "D",
        "text": "Popcorn is not a reinforcer for most children",
        "isCorrect": false,
        "explanation": "Reinforcer value varies, but that is not the distinctive risk here."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Dependent contingencies can turn peers into supporters, but the same pressure can become blame or bullying when the target student misses the criterion. Setting an easily met goal, choosing the student thoughtfully, and watching peer behavior are essential safeguards to raise with the BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Group contingencies — dependent. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Group contingencies — dependent",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Group contingencies — dependent",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Group contingencies — dependent"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-025",
    "certification": "BCaBA",
    "question": "What type of group contingency is this?",
    "scenarioText": "In a classroom, every student who finishes the morning worksheet with at least 90 percent accuracy earns ten minutes of free reading. One student's result does not affect anyone else's.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Dependent",
        "isCorrect": false,
        "explanation": "In a dependent contingency the group depends on one person or a small group."
      },
      {
        "id": "B",
        "text": "Independent",
        "isCorrect": true,
        "explanation": "Correct: the same contingency applies to everyone, but each student earns based on their own behavior."
      },
      {
        "id": "C",
        "text": "Interdependent",
        "isCorrect": false,
        "explanation": "Interdependent contingencies require the whole group to meet a criterion."
      },
      {
        "id": "D",
        "text": "Hero procedure",
        "isCorrect": false,
        "explanation": "Hero procedure is a nickname for a dependent arrangement."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Independent group contingencies set the same rule for the whole class while each person's payoff depends only on their own performance. They avoid peer pressure problems, though they also do less to encourage students to support one another.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Group contingencies — independent. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Group contingencies — independent",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Group contingencies — independent",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Group contingencies — independent"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-026",
    "certification": "BCaBA",
    "question": "Why is this an interdependent group contingency?",
    "scenarioText": "A class earns extra recess on Friday only if the class total of completed reading logs reaches 100 for the week, with every student's logs counting toward the total.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Each student earns recess based only on their own logs",
        "isCorrect": false,
        "explanation": "That would be an independent contingency."
      },
      {
        "id": "B",
        "text": "One student's performance decides the outcome for everyone",
        "isCorrect": false,
        "explanation": "That would be a dependent contingency."
      },
      {
        "id": "C",
        "text": "The whole group must collectively meet the criterion before anyone receives the reinforcer",
        "isCorrect": true,
        "explanation": "Correct: the group's combined performance controls everyone's payoff."
      },
      {
        "id": "D",
        "text": "Recess is a natural reinforcer",
        "isCorrect": false,
        "explanation": "The type of reinforcer does not define the contingency."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Interdependent contingencies make the group's combined performance the criterion, which often encourages cooperation and peer encouragement. The team should still set totals the class can realistically reach and watch that struggling students are helped rather than resented.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Group contingencies — interdependent. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Group contingencies — interdependent",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Group contingencies — interdependent",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Group contingencies — interdependent"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-027",
    "certification": "BCaBA",
    "question": "How does the added snack reduce grabbing?",
    "scenarioText": "A learner grabs classmates' snacks at lunch, and assessment points to hunger after a long morning with no snack. The approved plan adds a mid-morning snack he chooses himself.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "It teaches a new requesting skill by itself",
        "isCorrect": false,
        "explanation": "Skill teaching would need its own procedure."
      },
      {
        "id": "B",
        "text": "It punishes grabbing by making lunch less enjoyable",
        "isCorrect": false,
        "explanation": "Nothing aversive follows grabbing."
      },
      {
        "id": "C",
        "text": "It places grabbing on extinction",
        "isCorrect": false,
        "explanation": "Extinction would mean grabbing no longer produces food, which is a different change."
      },
      {
        "id": "D",
        "text": "It acts as an abolishing operation, decreasing the current value of food and therefore the behavior that has obtained food",
        "isCorrect": true,
        "explanation": "Correct: reducing deprivation lowers both the reinforcer's value and the behavior it evokes."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Motivating operations change how valuable a reinforcer is right now and how likely related behavior becomes, so meeting a genuine need like hunger can prevent problem behavior before it starts. Checking basic needs first is often the least restrictive and most humane intervention available.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Motivating operations — abolishing operations. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Motivating operations — abolishing operations",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Motivating operations — abolishing operations",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Motivating operations — abolishing operations"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-028",
    "certification": "BCaBA",
    "question": "What is the most likely explanation and best in-session response?",
    "scenarioText": "Halfway through a long teaching session, a child who was working eagerly for small pieces of fruit starts pushing them away and responding slowly. Accuracy on known tasks is also slipping.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Satiation has reduced the fruit's value; rotate to other reinforcers, vary activities, or take a break rather than pressing on with the same payoff",
        "isCorrect": true,
        "explanation": "Correct: repeated access abolishes a reinforcer's value, and variety or breaks restore engagement."
      },
      {
        "id": "B",
        "text": "The tasks suddenly became too hard; end teaching for the day",
        "isCorrect": false,
        "explanation": "Known tasks slipping too points to motivation, not difficulty."
      },
      {
        "id": "C",
        "text": "Reinforcement should be withheld until she works faster",
        "isCorrect": false,
        "explanation": "Withholding reinforcement would weaken responding further."
      },
      {
        "id": "D",
        "text": "The child needs larger pieces of the same fruit",
        "isCorrect": false,
        "explanation": "More of a satiated reinforcer rarely helps."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Satiation is a routine abolishing operation in long sessions, and it shows up as slow, sloppy responding even on mastered skills. Small portions, varied reinforcers, choice among payoffs, and sensible session lengths keep motivation steadier than simply offering more of the same.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Motivating operations — satiation in teaching. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Motivating operations — satiation in teaching",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Motivating operations — satiation in teaching",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Motivating operations — satiation in teaching"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-029",
    "certification": "BCaBA",
    "question": "Why is this stimulus fading rather than response prompting?",
    "scenarioText": "To teach letter discrimination, the correct letter first appears large and dark while the incorrect choices are small and pale. Across sessions the choices gradually become the same size and darkness, and the learner keeps choosing correctly.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Because the learner's response is being shaped into a new topography",
        "isCorrect": false,
        "explanation": "The response of choosing stays the same throughout."
      },
      {
        "id": "B",
        "text": "Because features of the teaching materials themselves are exaggerated at first and then gradually brought to their normal form",
        "isCorrect": true,
        "explanation": "Correct: the stimulus, not the response or the teacher's behavior, is what changes gradually."
      },
      {
        "id": "C",
        "text": "Because the teacher's help is being reduced over sessions",
        "isCorrect": false,
        "explanation": "No teacher-delivered prompt is described."
      },
      {
        "id": "D",
        "text": "Because reinforcement is being thinned",
        "isCorrect": false,
        "explanation": "Reinforcement density is not the variable being manipulated."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Stimulus fading changes an antecedent feature, such as size or intensity, in small steps so control ends up with the relevant feature of the normal stimulus. It differs from response prompts, where another person adds and then removes help with the response itself.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Prompt fading — stimulus fading. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Prompt fading — stimulus fading",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Prompt fading — stimulus fading",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Prompt fading — stimulus fading"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-030",
    "certification": "BCaBA",
    "question": "What prompt-fading method is this?",
    "scenarioText": "A child labels pictures correctly only after the teacher says the word first. The plan now presents the picture, waits 2 seconds, and only then gives the verbal model if needed; the wait will grow to 4 seconds as she begins answering early.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Stimulus fading",
        "isCorrect": false,
        "explanation": "The picture itself is not being changed."
      },
      {
        "id": "B",
        "text": "Graduated guidance",
        "isCorrect": false,
        "explanation": "Graduated guidance adjusts physical help moment to moment."
      },
      {
        "id": "C",
        "text": "Progressive time delay",
        "isCorrect": true,
        "explanation": "Correct: a growing pause before the prompt gives the learner room to respond independently."
      },
      {
        "id": "D",
        "text": "Stimulus shaping",
        "isCorrect": false,
        "explanation": "Shaping a stimulus means gradually changing its form, which is not happening."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Time delay transfers control from the prompt to the natural stimulus by inserting a pause before help arrives, and progressive delay lengthens that pause in steps. Reinforcing answers that come before the prompt more strongly helps the learner beat the prompt.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Prompt fading — time delay. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Prompt fading — time delay",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Prompt fading — time delay",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Prompt fading — time delay"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-031",
    "certification": "BCaBA",
    "question": "In a least-to-most hierarchy, what should staff do at a step where she hesitates?",
    "scenarioText": "A student already completes most of a morning routine and needs only occasional help. Staff want to give her a chance to respond on her own at each step before stepping in.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Immediately use full physical guidance to keep the routine moving",
        "isCorrect": false,
        "explanation": "Full guidance first is the opposite of least-to-most."
      },
      {
        "id": "B",
        "text": "Repeat the original instruction louder several times",
        "isCorrect": false,
        "explanation": "Louder repetition is not a planned prompt hierarchy."
      },
      {
        "id": "C",
        "text": "Skip the step and come back to it at the end of the day",
        "isCorrect": false,
        "explanation": "Skipping steps breaks the routine chain."
      },
      {
        "id": "D",
        "text": "Wait briefly, then offer the mildest prompt, such as a gesture, and increase help only if she still does not respond",
        "isCorrect": true,
        "explanation": "Correct: the hierarchy escalates only as needed, preserving chances for independence."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Least-to-most prompting starts with an opportunity for independent responding and adds only as much help as the learner actually needs at that moment. It suits learners with many steps already in place, though the team must watch that waiting for prompts does not itself become the learned pattern.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Prompting — least-to-most. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Prompting — least-to-most",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Prompting — least-to-most",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Prompting — least-to-most"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-032",
    "certification": "BCaBA",
    "question": "Which prompting approach fits this learner best?",
    "scenarioText": "A learner is starting a handwashing program and has a history of becoming frustrated and quitting after errors. The BCBA wants early success with few mistakes, then less help over time.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "No prompts at all, so independence develops naturally",
        "isCorrect": false,
        "explanation": "Without prompts he may simply practice failing."
      },
      {
        "id": "B",
        "text": "Verbal prompts only, repeated until he responds",
        "isCorrect": false,
        "explanation": "Repeating one prompt type teaches waiting for repetitions and may never produce the skill."
      },
      {
        "id": "C",
        "text": "Most-to-least prompting, starting with the help that ensures success and fading it as data show independence",
        "isCorrect": true,
        "explanation": "Correct: beginning with sufficient help limits errors, and systematic fading builds independence."
      },
      {
        "id": "D",
        "text": "Least-to-most prompting, waiting for errors before adding help",
        "isCorrect": false,
        "explanation": "Waiting for errors invites the frustration the team wants to avoid."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Most-to-least prompting suits learners for whom errors are costly, because it starts with the prompt level that produces correct responding and then fades help on a plan. Least-to-most deliberately allows errors first, which is a poor match when frustration ends sessions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Prompting — most-to-least. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Prompting — most-to-least",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Prompting — most-to-least",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Prompting — most-to-least"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-033",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with this pattern?",
    "scenarioText": "A BCBA-approved token system includes a small response cost: one token is removed for throwing materials, alongside rich reinforcement for appropriate requests and work completion. After two weeks, throwing is down, but the student has started arguing whenever tokens are removed and sometimes refuses to start work.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Increase the cost to five tokens so arguing stops too",
        "isCorrect": false,
        "explanation": "Escalating a punishment procedure alone is outside the BCaBA's role and may worsen side effects."
      },
      {
        "id": "B",
        "text": "Ignore the arguing because throwing decreased",
        "isCorrect": false,
        "explanation": "A decrease in one behavior does not excuse new problems the procedure may be causing."
      },
      {
        "id": "C",
        "text": "Report the side effects with data to the BCBA, since emotional responding and avoidance are known risks of punishment procedures that may require plan changes",
        "isCorrect": true,
        "explanation": "Correct: punishment side effects are clinically important data for the supervising BCBA."
      },
      {
        "id": "D",
        "text": "Remove the response cost on her own and not mention it",
        "isCorrect": false,
        "explanation": "Quietly changing an approved plan breaks fidelity and supervision."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Response cost can suppress behavior quickly, but it commonly brings emotional responding, avoidance of the people who deliver it, and a need for constant monitoring. The BCaBA's responsibility is accurate implementation and prompt reporting of side effects, while decisions to adjust or drop the procedure rest with the BCBA.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Punishment — response cost side effects. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Punishment — response cost side effects",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Punishment — response cost side effects",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Punishment — response cost side effects"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-034",
    "certification": "BCaBA",
    "question": "What is the strongest reason time-out is a poor and potentially harmful choice here?",
    "scenarioText": "A teacher suggests time-out for a student whose disruption reliably gets him sent away from difficult math work. The BCaBA reviews the assessment data with the BCBA before anything is tried.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Removing him from math delivers the escape that maintains the disruption, so time-out would likely reinforce the behavior it is meant to reduce",
        "isCorrect": true,
        "explanation": "Correct: time-out from positive reinforcement only punishes when the time-in setting is reinforcing, and here escape is the payoff."
      },
      {
        "id": "B",
        "text": "Time-out requires a special room",
        "isCorrect": false,
        "explanation": "Exclusionary rooms are neither required nor preferred."
      },
      {
        "id": "C",
        "text": "Students enjoy time-out, so it can never function as punishment",
        "isCorrect": false,
        "explanation": "Whether time-out punishes or reinforces depends on the function of the behavior."
      },
      {
        "id": "D",
        "text": "Time-out only works with very young children",
        "isCorrect": false,
        "explanation": "Age is not the deciding issue; function is."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Time-out means time away from positive reinforcement, so it cannot work when the activity the learner leaves is the thing he wanted to escape. Restrictive procedures belong only in BCBA-approved, function-based plans after less restrictive options, and recognizing a function mismatch like this is exactly the BCaBA's job.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Punishment — time-out recognition and safeguards. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Punishment — time-out recognition and safeguards",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Punishment — time-out recognition and safeguards",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Punishment — time-out recognition and safeguards"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-035",
    "certification": "BCaBA",
    "question": "Which thinning step is most likely to maintain the behavior?",
    "scenarioText": "A student now completes independent work for 10 minutes when praised and given a token every 2 minutes, up from a 3-minute baseline. The BCBA-approved plan calls for gradually making the schedule more like the regular classroom, where teachers check in about every 10 minutes.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Increase the interval in small steps, such as to 3 minutes, and advance only when responding stays stable",
        "isCorrect": true,
        "explanation": "Correct: small, data-based steps keep reinforcement frequent enough while tolerance builds."
      },
      {
        "id": "B",
        "text": "Reinforce after a fixed number of correct answers regardless of how long the student works",
        "isCorrect": false,
        "explanation": "This changes the contingency away from the duration goal in the plan."
      },
      {
        "id": "C",
        "text": "Move directly to reinforcement every 10 minutes because the goal is classroom conditions",
        "isCorrect": false,
        "explanation": "A jump this large risks ratio strain and loss of the behavior."
      },
      {
        "id": "D",
        "text": "Stop tokens entirely and keep praise every 2 minutes, since praise alone should be enough",
        "isCorrect": false,
        "explanation": "Removing the effective reinforcer at once is abrupt thinning, not a gradual plan."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Schedule thinning works best in small increments guided by data, so the learner contacts reinforcement often enough to keep responding while the requirement grows. Jumping straight to the terminal interval or dropping tokens risks ratio strain, and switching to a response-count schedule no longer targets sustained work duration.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Reinforcement — schedule thinning. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Reinforcement — schedule thinning",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Reinforcement — schedule thinning",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Reinforcement — schedule thinning"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-036",
    "certification": "BCaBA",
    "question": "Which feature makes this self-management rather than ordinary teacher-managed reinforcement?",
    "scenarioText": "A middle school student wants to start homework without reminders. With BCBA guidance, he sets a daily goal, uses a phone timer to cue starting, checks a box when he begins on time, and earns a weekend activity he chose if he meets his weekly goal.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A phone is involved",
        "isCorrect": false,
        "explanation": "Technology alone does not make a program self-managed."
      },
      {
        "id": "B",
        "text": "The reinforcer is delayed until the weekend",
        "isCorrect": false,
        "explanation": "Delay is common in many arrangements and is not the defining feature."
      },
      {
        "id": "C",
        "text": "The student himself arranges the cues, records his own behavior, and applies the agreed consequence",
        "isCorrect": true,
        "explanation": "Correct: the learner takes over antecedent arrangement, self-monitoring, and consequence delivery."
      },
      {
        "id": "D",
        "text": "Homework is an academic behavior",
        "isCorrect": false,
        "explanation": "Any behavior can be self-managed."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Self-management means the person applies behavior-change tactics to their own behavior, typically combining goal setting, self-monitoring, and self-delivered consequences. Adult support usually fades in stages, and the system works best when the learner helped design it and the recording is easy enough to actually happen.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Self-management basics. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Self-management basics",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Self-management basics",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Self-management basics"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-037",
    "certification": "BCaBA",
    "question": "Shaping is the procedure of choice in which situation?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Several mastered steps need to be linked into a chain",
        "isCorrect": false,
        "explanation": "Linking mastered steps is chaining."
      },
      {
        "id": "B",
        "text": "The target behavior already occurs often but in the wrong setting",
        "isCorrect": false,
        "explanation": "A behavior that already occurs calls for discrimination training, not shaping."
      },
      {
        "id": "C",
        "text": "A behavior occurs too often and needs a lower rate",
        "isCorrect": false,
        "explanation": "Lowering a rate is DRL territory."
      },
      {
        "id": "D",
        "text": "The target behavior does not occur yet, so successive approximations toward it are reinforced while earlier forms stop paying off",
        "isCorrect": true,
        "explanation": "Correct: shaping builds a new topography from approximations."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Shaping differentially reinforces closer and closer approximations of a behavior that is not yet in the repertoire, shifting the criterion as each approximation stabilizes. Moving the criterion too fast loses the behavior, while moving too slowly wastes time on a form the learner has mastered.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Shaping. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Shaping",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Shaping",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Shaping"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-038",
    "certification": "BCaBA",
    "question": "What is the purpose of these checks?",
    "scenarioText": "A BCaBA drafts a task analysis for washing dishes, then asks two colleagues to follow it exactly as written and watches a competent dishwasher perform the task to check the steps.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "To validate that the steps are complete, in the right order, and sized so the learner can actually be taught from them",
        "isCorrect": true,
        "explanation": "Correct: performing and observing the task catches missing, merged, or out-of-order steps."
      },
      {
        "id": "B",
        "text": "To decide which reinforcer to use",
        "isCorrect": false,
        "explanation": "Reinforcer selection is a separate assessment question."
      },
      {
        "id": "C",
        "text": "To replace the need for BCBA review",
        "isCorrect": false,
        "explanation": "Drafting and checking work still goes to the BCBA for approval."
      },
      {
        "id": "D",
        "text": "To make the task analysis as long as possible",
        "isCorrect": false,
        "explanation": "Length is not the goal; usable steps are."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A task analysis written from memory usually misses steps the writer does automatically, so having someone follow it literally and observing a competent performer are standard ways to validate it. Step size also has to match the learner, since steps that are too big stall chaining no matter how accurate the list is.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Task analysis. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Task analysis",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Task analysis",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Task analysis"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-039",
    "certification": "BCaBA",
    "question": "What does discrete trial teaching mainly buy this learner?",
    "scenarioText": "A young learner needs many practice opportunities to learn to match identical pictures, and distractions in the classroom currently derail her. The BCBA schedules short table sessions with clear instructions, immediate consequences, and brief pauses between trials.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Guaranteed generalization to the classroom",
        "isCorrect": false,
        "explanation": "Generalization still has to be programmed; table skills often stay at the table."
      },
      {
        "id": "B",
        "text": "A high number of clear, structured learning trials with controlled distractions",
        "isCorrect": true,
        "explanation": "Correct: structure and trial density are the strengths of this format."
      },
      {
        "id": "C",
        "text": "Freedom from needing prompts or reinforcement",
        "isCorrect": false,
        "explanation": "Prompts and reinforcement are built into the format."
      },
      {
        "id": "D",
        "text": "Teaching that follows her moment-to-moment interests",
        "isCorrect": false,
        "explanation": "Following the child's lead describes naturalistic teaching."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Discrete trial teaching packs many clear antecedent-response-consequence units into a short session under controlled conditions, which suits early discrimination skills. Its known weakness is transfer, so the plan should also program practice with other materials, people, and settings.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Teaching formats — discrete trial teaching. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Teaching formats — discrete trial teaching",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Teaching formats — discrete trial teaching",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Teaching formats — discrete trial teaching"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-040",
    "certification": "BCaBA",
    "question": "What makes this incidental teaching rather than a discrete trial?",
    "scenarioText": "During free play a child reaches toward bubbles on a shelf. The teacher, following the approved plan, pauses, looks expectantly, prompts a request if needed, and then blows bubbles with him.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The teacher uses bubbles, which are never used at a table",
        "isCorrect": false,
        "explanation": "Materials do not define the format."
      },
      {
        "id": "B",
        "text": "The child's own interest starts the episode, and the natural outcome of his request is the reinforcer",
        "isCorrect": true,
        "explanation": "Correct: learner initiation plus a naturally related reinforcer are the hallmarks."
      },
      {
        "id": "C",
        "text": "No data can be taken during play",
        "isCorrect": false,
        "explanation": "Data collection is still expected in naturalistic teaching."
      },
      {
        "id": "D",
        "text": "The teacher avoids prompting entirely",
        "isCorrect": false,
        "explanation": "Brief prompts are part of incidental teaching when needed."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Incidental teaching waits for the learner to show interest, then briefly requires a more elaborate response before delivering exactly what the learner wanted. Because the reinforcer is the natural outcome and teaching happens in real routines, generalization often comes easier than with table-only instruction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Teaching formats — naturalistic and incidental teaching. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Teaching formats — naturalistic and incidental teaching",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Teaching formats — naturalistic and incidental teaching",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Teaching formats — naturalistic and incidental teaching"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-041",
    "certification": "BCaBA",
    "question": "What is the best first adjustment within the approved plan?",
    "scenarioText": "In a token system, a learner earns a star for each completed chore and trades five stars for 10 minutes of a preferred tablet game. After two weeks the tablet game no longer seems to motivate her.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Give stars only at the end of the week",
        "isCorrect": false,
        "explanation": "Delaying tokens weakens the connection between the chore and its consequence."
      },
      {
        "id": "B",
        "text": "Require ten stars instead of five so she works harder",
        "isCorrect": false,
        "explanation": "Raising the price makes a weak reinforcer even less worth earning."
      },
      {
        "id": "C",
        "text": "Stop giving stars because tokens clearly do not work for her",
        "isCorrect": false,
        "explanation": "The problem is likely the backup, not the tokens themselves."
      },
      {
        "id": "D",
        "text": "Offer a menu of several backup items and activities she can buy with stars",
        "isCorrect": true,
        "explanation": "Correct: tokens only work through what they buy, and a varied menu guards against satiation with one item."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A token is a generalized conditioned reinforcer whose value comes from its backups, so when one backup loses value a varied menu usually restores the system. Raising prices or delaying delivery makes earning less attractive, and abandoning tokens ignores the simpler explanation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Token economies — backup reinforcers. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Token economies — backup reinforcers",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Token economies — backup reinforcers",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Token economies — backup reinforcers"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-042",
    "certification": "BCaBA",
    "question": "Which transfer procedure is most appropriate?",
    "scenarioText": "A learner reliably repeats 'juice' when the teacher says it, including at snack time when juice is present and he clearly wants it. The goal is independent requesting without the teacher's model.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Require the full sentence 'I want juice please' before any juice is delivered",
        "isCorrect": false,
        "explanation": "Raising the response requirement makes success less likely, not more independent."
      },
      {
        "id": "B",
        "text": "At moments when he wants juice, fade the echoic model with a time delay and reinforce requests that come before or without the model with juice",
        "isCorrect": true,
        "explanation": "Correct: the model is delayed and faded while motivation and the item take over control."
      },
      {
        "id": "C",
        "text": "Stop reinforcing 'juice' entirely until he says it on his own",
        "isCorrect": false,
        "explanation": "Extinction would weaken the very response the team wants to transfer."
      },
      {
        "id": "D",
        "text": "Teach him to label juice in pictures until requesting appears by itself",
        "isCorrect": false,
        "explanation": "Tact training does not reliably produce mands without transfer procedures."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Echoic-to-mand transfer keeps the motivating operation and the specific reinforcer in place while the verbal model is delayed and faded, so control shifts from the teacher's voice to the learner's own motivation. Verbal operants are functionally independent, which is why labeling practice alone should not be expected to create requests.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Verbal behavior — echoic-to-mand transfer. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Verbal behavior — echoic-to-mand transfer",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Verbal behavior — echoic-to-mand transfer",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Verbal behavior — echoic-to-mand transfer"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-043",
    "certification": "BCaBA",
    "question": "Why must the cracker itself, not praise or a token, follow the request?",
    "scenarioText": "A child can echo words and label snacks in pictures, but when he wants a cracker he pulls adults by the hand. The plan arranges brief moments when crackers are visible but out of reach, prompts 'cracker,' and delivers a cracker immediately for the request.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Crackers are easier to data-track than tokens",
        "isCorrect": false,
        "explanation": "Convenience is not the conceptual reason."
      },
      {
        "id": "B",
        "text": "A mand is defined by motivation for a specific item and is strengthened by receiving that item",
        "isCorrect": true,
        "explanation": "Correct: mands are controlled by motivating operations and reinforced by the specific thing requested."
      },
      {
        "id": "C",
        "text": "Tokens never work with young children",
        "isCorrect": false,
        "explanation": "Tokens can work, but they would not teach this verbal operant cleanly."
      },
      {
        "id": "D",
        "text": "Praise would punish the request",
        "isCorrect": false,
        "explanation": "Praise is not a punisher here; it is simply not what the request is for."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Mand training captures or contrives motivation, prompts the request, and delivers the requested item itself, because that specific consequence is what defines and strengthens a mand. Teaching requests when the child does not actually want the item tends to produce rote labeling instead of functional requesting.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Verbal behavior — mand training. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Verbal behavior — mand training",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Verbal behavior — mand training",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Verbal behavior — mand training"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-g-044",
    "certification": "BCaBA",
    "question": "A child sees a dog across the park and says 'dog,' and her parent replies 'Yes, a big dog!' The child was not trying to get the dog. Which verbal operant is this?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Mand",
        "isCorrect": false,
        "explanation": "She is not requesting anything."
      },
      {
        "id": "B",
        "text": "Intraverbal",
        "isCorrect": false,
        "explanation": "No verbal stimulus set the occasion for her response."
      },
      {
        "id": "C",
        "text": "Echoic",
        "isCorrect": false,
        "explanation": "Nobody said 'dog' first for her to repeat."
      },
      {
        "id": "D",
        "text": "Tact",
        "isCorrect": true,
        "explanation": "Correct: the response is controlled by the nonverbal stimulus and earns generalized social reinforcement."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A tact is evoked by a nonverbal stimulus, such as seeing the dog, and is maintained by generalized conditioned reinforcement like acknowledgment. The same word would be a mand if motivation for the dog controlled it, which is why operants are classified by their controlling variables, not their form.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures: Verbal behavior — tact. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain G — Behavior-Change Procedures",
    "category": "G — Behavior-Change Procedures",
    "subCategory": "Verbal behavior — tact",
    "keywords": [
      "G — Behavior-Change Procedures",
      "Verbal behavior — tact",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain G",
      "Verbal behavior — tact"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-001",
    "certification": "BCaBA",
    "question": "What should the BCaBA direct staff to do?",
    "scenarioText": "Mid-session, a young client who usually participates willingly begins pushing materials away, crying, and moving to the door repeatedly. The written plan still has three programs left to run.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Pause demands, honor the withdrawal of assent, offer choices or a break, document what happened, and inform the BCBA if the pattern continues",
        "isCorrect": true,
        "explanation": "Pausing, offering choices, and documenting respects assent while keeping data."
      },
      {
        "id": "B",
        "text": "End services permanently because assent was withdrawn once",
        "isCorrect": false,
        "explanation": "One difficult session does not end services."
      },
      {
        "id": "C",
        "text": "Offer a much larger reinforcer and require completion of all three programs",
        "isCorrect": false,
        "explanation": "A bigger bribe with required completion still overrides her signals."
      },
      {
        "id": "D",
        "text": "Physically guide her back to the table until all programs are finished",
        "isCorrect": false,
        "explanation": "Forcing participation ignores assent and can escalate distress."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Pushing materials away and heading for the door are clear signs of withdrawn assent, so demands should pause and the child should get a break or choices. Forcing completion for the sake of the program list would damage trust and produce meaningless data.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Assent and session adjustments. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Assent and session adjustments",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Assent and session adjustments",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Assent and session adjustments"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-002",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the missing room and staffing?",
    "scenarioText": "A school plan calls for a quiet room and one-to-one support during transitions, but the school has neither a quiet room nor available staff at those times. Implementation has not started.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Have the RBT improvise substitutes without telling anyone",
        "isCorrect": false,
        "explanation": "Unapproved improvisation risks safety and fidelity."
      },
      {
        "id": "B",
        "text": "Bring the resource barriers to the BCBA and school to design feasible procedures that preserve the plan's function",
        "isCorrect": true,
        "explanation": "Feasible redesign with the BCBA keeps the function while fitting reality."
      },
      {
        "id": "C",
        "text": "Document the school as noncompliant and close the case",
        "isCorrect": false,
        "explanation": "Labeling and closing abandons the client."
      },
      {
        "id": "D",
        "text": "Insist the school implement the plan exactly as written anyway",
        "isCorrect": false,
        "explanation": "A plan requiring unavailable resources will simply not happen."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Interventions must fit the resources of the setting, so barriers should be raised with the BCBA and the school and the procedures redesigned to serve the same function feasibly. Demanding the impossible, closing the case, or silent improvisation all leave the client without a workable plan.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Barriers - resources. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Barriers - resources",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Barriers - resources",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Barriers - resources"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-003",
    "certification": "BCaBA",
    "question": "What should the BCaBA propose to the BCBA?",
    "scenarioText": "A plan requires data on every occurrence of a high-rate behavior, but the classroom teacher has 24 students and no aide. Data sheets come back mostly blank.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Keep the system and hope data improve",
        "isCorrect": false,
        "explanation": "Hoping will not make continuous recording feasible."
      },
      {
        "id": "B",
        "text": "A feasible measurement system, such as interval sampling during defined periods, that the teacher can actually complete",
        "isCorrect": true,
        "explanation": "Sampling during defined periods fits the setting and still yields data."
      },
      {
        "id": "C",
        "text": "Discipline the teacher for incomplete data",
        "isCorrect": false,
        "explanation": "The system, not the teacher's effort, is the problem."
      },
      {
        "id": "D",
        "text": "Abandon measurement and rely on monthly impressions",
        "isCorrect": false,
        "explanation": "Impressions cannot guide intervention decisions."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Measurement systems that ignore staffing realities produce blank sheets, which help no one. A sampling method the teacher can complete reliably gives the team usable data, whereas blame, hope, or impressions leave decisions uninformed.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Barriers - staffing and environment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Barriers - staffing and environment",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Barriers - staffing and environment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Barriers - staffing and environment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-004",
    "certification": "BCaBA",
    "question": "What is the soundest recommendation?",
    "scenarioText": "Baseline for independent toileting requests is 0, 1, 0, 1 across four days. The family is eager to start teaching, and the BCBA asks whether baseline is sufficient.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Baseline is stable and low, so it is reasonable to begin the approved intervention and compare against it",
        "isCorrect": true,
        "explanation": "Stable, low, predictable data justify starting intervention."
      },
      {
        "id": "B",
        "text": "Start intervention but stop graphing, since baseline was low",
        "isCorrect": false,
        "explanation": "Continued graphing is how the team will judge effects."
      },
      {
        "id": "C",
        "text": "Discard baseline because zeros contain no information",
        "isCorrect": false,
        "explanation": "Near-zero responding is meaningful baseline information."
      },
      {
        "id": "D",
        "text": "Extend baseline for a month to be completely certain",
        "isCorrect": false,
        "explanation": "A stable low baseline does not need a month of delay."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Four days of stable near-zero responding predict what would happen without intervention, which is what a baseline is for. Delaying a month withholds teaching unnecessarily, and the low baseline remains the comparison for judging the intervention.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Baseline and intervention decisions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Baseline and intervention decisions",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Baseline and intervention decisions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Baseline and intervention decisions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-005",
    "certification": "BCaBA",
    "question": "Which training approach is most likely to change the parent's implementation?",
    "scenarioText": "A parent has read the written bedtime procedure twice but still gives in to repeated requests for extra stories, and bedtime remains difficult. The BCBA approves caregiver training by the BCaBA.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Tell the parent the plan will work if she tries harder",
        "isCorrect": false,
        "explanation": "Exhortation does not teach the skill."
      },
      {
        "id": "B",
        "text": "Give the parent a longer written procedure with more detail",
        "isCorrect": false,
        "explanation": "Written instructions alone have already proven insufficient."
      },
      {
        "id": "C",
        "text": "Explain the steps, model them, have the parent rehearse, and give feedback until she meets a criterion",
        "isCorrect": true,
        "explanation": "Behavior skills training builds the actual performance, not just knowledge."
      },
      {
        "id": "D",
        "text": "Have clinic staff run bedtime by video call every night indefinitely",
        "isCorrect": false,
        "explanation": "Indefinite staff control builds no caregiver independence."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Instruction, modeling, rehearsal, and feedback teach the parent to perform the procedure, which written instructions alone did not accomplish. Longer handouts, encouragement without practice, or permanent staff control would not build independent caregiver skill.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Caregiver training. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Caregiver training",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Caregiver training",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Caregiver training"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-006",
    "certification": "BCaBA",
    "question": "How should the BCaBA present goal priorities to the supervising BCBA?",
    "scenarioText": "A family says bedtime struggles are their greatest concern, while clinic staff would prefer to start with tabletop sorting because it fits the clinic schedule. The learner has no dangerous behavior at bedtime, but the routine takes two hours nightly.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Give the bedtime routine serious priority because family values and daily burden matter",
        "isCorrect": true,
        "explanation": "Social significance includes what matters to the client and family."
      },
      {
        "id": "B",
        "text": "Ask the family to choose goals without any assessment data",
        "isCorrect": false,
        "explanation": "Family input should be combined with assessment, not replace it."
      },
      {
        "id": "C",
        "text": "Tell the family their concern is outside behavior analysis",
        "isCorrect": false,
        "explanation": "Routines like bedtime are well within behavioral assessment."
      },
      {
        "id": "D",
        "text": "Recommend sorting first because clinic convenience should guide the plan",
        "isCorrect": false,
        "explanation": "Convenience is not a valid basis for overriding family priorities."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Goal selection should weigh assessment data together with the values, routines, and burden experienced by the client and family. Clinic convenience should not drive the plan, and family choice alone without assessment would also be incomplete.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Client and family input. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Client and family input",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Client and family input",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Client and family input"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-007",
    "certification": "BCaBA",
    "question": "What best explains the low fidelity, and what should the BCaBA raise with the BCBA?",
    "scenarioText": "Teachers agree with a plan to reinforce hand-raising and not call on shouting, but in practice they call on shouting quickly because the class gets quiet and the lesson can continue. Fidelity for the consequence step is 30%.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Teachers do not care about the student, so they should be reported",
        "isCorrect": false,
        "explanation": "Blaming motives ignores the contingencies acting on teachers."
      },
      {
        "id": "B",
        "text": "The student is manipulating teachers, so consequences should become harsher",
        "isCorrect": false,
        "explanation": "Harsher consequences do not change what reinforces teacher behavior."
      },
      {
        "id": "C",
        "text": "Fidelity checklists cause low fidelity and should be dropped",
        "isCorrect": false,
        "explanation": "Measurement revealed the problem; it did not cause it."
      },
      {
        "id": "D",
        "text": "Calling on shouting is reinforced for teachers by immediate quiet, so the plan needs supports that make faithful implementation easier and more reinforcing for staff",
        "isCorrect": true,
        "explanation": "Staff behavior is also under contingencies; immediate quiet reinforces giving in."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Implementer behavior follows the same principles as client behavior, and immediate quiet powerfully reinforces calling on shouting. The remedy is to redesign supports, coaching, and reinforcement for staff, not to blame teachers or intensify consequences for the student.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Competing contingencies. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Competing contingencies",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Competing contingencies",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Competing contingencies"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-008",
    "certification": "BCaBA",
    "question": "What is the best course of action?",
    "scenarioText": "An occupational therapist recommends a sensory diet that would remove the client from instruction every 20 minutes. The BCaBA worries this conflicts with the teaching schedule and has unclear evidence.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Tell the family to ignore the occupational therapist",
        "isCorrect": false,
        "explanation": "Dismissing another provider to the family damages coordinated care."
      },
      {
        "id": "B",
        "text": "Quietly instruct staff not to follow the sensory diet",
        "isCorrect": false,
        "explanation": "Secret noncompliance is unethical and confusing for staff."
      },
      {
        "id": "C",
        "text": "Raise the concern with the BCBA and, with consent, coordinate with the therapist to align goals and measure effects on learning",
        "isCorrect": true,
        "explanation": "Coordination through the BCBA with consent and data is the professional route."
      },
      {
        "id": "D",
        "text": "Adopt the schedule immediately to avoid conflict",
        "isCorrect": false,
        "explanation": "Adopting without evaluation may cost instructional time for no benefit."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Conflicting recommendations call for consent-based coordination led by the BCBA, with shared goals and data on whether the schedule helps or hinders learning. Undermining the therapist or silently ignoring her plan would harm the client's coordinated care.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Coordinating with other providers. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Coordinating with other providers",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Coordinating with other providers",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Coordinating with other providers"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-009",
    "certification": "BCaBA",
    "question": "What is the BCaBA's most appropriate action?",
    "scenarioText": "A client with no history of aggression has begun hitting staff hard enough to leave bruises, twice this week. No crisis procedure exists in the current plan.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Wait for the monthly meeting because two incidents are not a trend",
        "isCorrect": false,
        "explanation": "Waiting a month leaves staff and client at risk."
      },
      {
        "id": "B",
        "text": "Tell staff to avoid the client until the behavior stops",
        "isCorrect": false,
        "explanation": "Avoidance teaches nothing and may reinforce hitting."
      },
      {
        "id": "C",
        "text": "Escalate to the BCBA promptly with the data, ensure immediate safety within existing policy, and help develop an approved safety plan",
        "isCorrect": true,
        "explanation": "New injurious behavior needs prompt BCBA involvement and interim safety."
      },
      {
        "id": "D",
        "text": "Write and approve a restraint procedure on her own so staff have something by tomorrow",
        "isCorrect": false,
        "explanation": "Approving restrictive procedures independently exceeds BCaBA scope."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "New behavior that injures people requires prompt escalation, immediate safety steps within existing policy, and a BCBA-approved safety plan the BCaBA can help build and train. Independently authorizing restraint exceeds the assistant role, and waiting leaves everyone at risk.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Crisis and safety planning. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Crisis and safety planning",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Crisis and safety planning",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Crisis and safety planning"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-010",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with these data?",
    "scenarioText": "For four weeks, independent handwashing steps have stayed at 2 of 8 with no upward trend. Fidelity checks are consistently above 95%, attendance is regular, and reinforcers were recently re-assessed.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Lower the mastery criterion to 2 of 8 and mark the goal mastered",
        "isCorrect": false,
        "explanation": "Lowering the criterion hides the lack of learning."
      },
      {
        "id": "B",
        "text": "Bring the graphed data and fidelity records to the BCBA and propose revising the teaching procedure",
        "isCorrect": true,
        "explanation": "High fidelity plus no progress points to a procedure change under BCBA direction."
      },
      {
        "id": "C",
        "text": "Tell staff to add physical prompts on their own judgment",
        "isCorrect": false,
        "explanation": "Staff should not improvise unapproved prompt procedures."
      },
      {
        "id": "D",
        "text": "Continue unchanged for another two months to be certain",
        "isCorrect": false,
        "explanation": "A flat trend with high fidelity calls for timely review, not delay."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "When implementation is faithful and the graph still shows no progress, the teaching procedure itself likely needs revision, and that clinical decision belongs with the supervising BCBA. Waiting months, improvising prompts, or redefining mastery would waste time or misrepresent progress.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Decision rules - no progress. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Decision rules - no progress",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Decision rules - no progress",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Decision rules - no progress"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-011",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to the parent's discharge request?",
    "scenarioText": "A client has met most goals, and a parent asks the BCaBA directly whether services can end next week so the family can plan a move.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ask the RBT team to vote on discharge",
        "isCorrect": false,
        "explanation": "Discharge is a clinical decision, not a staff vote."
      },
      {
        "id": "B",
        "text": "Approve discharge for next week because most goals are met",
        "isCorrect": false,
        "explanation": "Discharging a client independently is outside BCaBA authority."
      },
      {
        "id": "C",
        "text": "Explain that she will compile progress data and transition considerations for the BCBA, who makes the discharge decision with the family",
        "isCorrect": true,
        "explanation": "Data preparation is the assistant role; the BCBA decides with the family."
      },
      {
        "id": "D",
        "text": "Tell the parent discharge is never possible while any goal remains",
        "isCorrect": false,
        "explanation": "Remaining goals do not automatically bar a planned transition."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "The BCaBA contributes data summaries, maintenance and generalization probes, and transition supports, while the supervising BCBA makes the discharge decision with the family. Approving discharge herself or putting it to a staff vote would exceed her scope.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Discharge and transition. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Discharge and transition",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Discharge and transition",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Discharge and transition"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-012",
    "certification": "BCaBA",
    "question": "How should the BCaBA coach the RBT to rewrite the note?",
    "scenarioText": "An RBT's session note reads: 'He was manipulative and lazy today and refused to try.' The BCaBA is reviewing notes before they are filed.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Describe observable behavior, conditions, procedures used, and data, such as tasks presented and responses",
        "isCorrect": true,
        "explanation": "Objective descriptions support decisions and accountability."
      },
      {
        "id": "B",
        "text": "Replace the labels with a diagnosis that explains the behavior",
        "isCorrect": false,
        "explanation": "A diagnosis does not describe what happened in session."
      },
      {
        "id": "C",
        "text": "Keep the labels but add the session start and end times",
        "isCorrect": false,
        "explanation": "Times do not fix subjective, blaming language."
      },
      {
        "id": "D",
        "text": "Remove the note entirely so nothing negative is recorded",
        "isCorrect": false,
        "explanation": "Deleting records loses clinically needed information."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Session documentation should state what was presented, what the client did, what procedures were used, and what the data showed. Character labels and diagnostic explanations tell the next reader nothing usable and can bias the team against the client.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Documentation - objective notes. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Documentation - objective notes",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Documentation - objective notes",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Documentation - objective notes"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-013",
    "certification": "BCaBA",
    "question": "How should the BCaBA handle the request?",
    "scenarioText": "A family asks the team to add a heavily marketed program that promises rapid speech gains. The BCaBA finds testimonials but no controlled studies, and the program would replace two hours of current teaching daily.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Bring the evidence review to the BCBA, explain the opportunity cost to the family with the BCBA, and not displace effective teaching for an untested program",
        "isCorrect": true,
        "explanation": "Evidence and opportunity cost belong in a BCBA-led family discussion."
      },
      {
        "id": "B",
        "text": "Refuse to discuss it because families should not question the plan",
        "isCorrect": false,
        "explanation": "Families deserve a respectful explanation, not dismissal."
      },
      {
        "id": "C",
        "text": "Adopt it because the family requested it and testimonials are positive",
        "isCorrect": false,
        "explanation": "Testimonials are not evidence, and teaching time would be lost."
      },
      {
        "id": "D",
        "text": "Add it secretly at low intensity so no one is upset",
        "isCorrect": false,
        "explanation": "Secret implementation is deceptive and unmonitored."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Testimonials do not establish effectiveness, and two hours a day taken from working instruction is a real cost to the client. The BCaBA should bring the evidence to the BCBA and help explain the trade-off respectfully rather than adopting, dismissing, or sneaking in the program.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Evidence-based selection. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Evidence-based selection",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Evidence-based selection",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Evidence-based selection"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-014",
    "certification": "BCaBA",
    "question": "Which method gives the strongest evidence that a procedure is being implemented as written?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Direct observation with a checklist of the plan's critical steps",
        "isCorrect": true,
        "explanation": "Direct observation against defined steps measures actual implementation."
      },
      {
        "id": "B",
        "text": "Reviewing only the client's outcome graph",
        "isCorrect": false,
        "explanation": "Outcomes alone cannot show which steps were delivered."
      },
      {
        "id": "C",
        "text": "Asking staff at month's end whether they followed the plan",
        "isCorrect": false,
        "explanation": "Delayed self-report is vulnerable to memory and bias."
      },
      {
        "id": "D",
        "text": "Checking whether the written plan is in the binder",
        "isCorrect": false,
        "explanation": "A filed plan says nothing about what staff do."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Treatment integrity is measured by observing implementation against the procedure's defined steps. Self-report, paperwork checks, and client outcomes can supplement that observation, but none of them shows directly what the implementer did.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Fidelity check methods. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Fidelity check methods",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Fidelity check methods",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Fidelity check methods"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-015",
    "certification": "BCaBA",
    "question": "Which package best matches the identified function?",
    "scenarioText": "Assessment shows a student tears worksheets mainly when difficult math is presented, and the task is usually removed afterward. The BCBA has approved a function-based package for the BCaBA to help implement.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ignoring all worksheet tearing while keeping the same difficult demands unchanged",
        "isCorrect": false,
        "explanation": "Ignoring alone teaches no alternative and leaves the demand problem intact."
      },
      {
        "id": "B",
        "text": "Attention on a fixed schedule and praise for sitting quietly",
        "isCorrect": false,
        "explanation": "Attention does not address escape from difficult work."
      },
      {
        "id": "C",
        "text": "Access to a preferred tablet after each torn worksheet",
        "isCorrect": false,
        "explanation": "Delivering a tablet after tearing would reinforce the problem behavior."
      },
      {
        "id": "D",
        "text": "Teaching a break or help request, adjusting task difficulty, and reinforcing task engagement",
        "isCorrect": true,
        "explanation": "It provides an appropriate escape/help response and makes work doable."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "When tearing produces removal of difficult work, intervention should teach an appropriate way to get help or a break and make engagement more reinforcing and feasible. Attention-based procedures miss the function, and a tablet after tearing would strengthen the very behavior of concern.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Function-based intervention - escape. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Function-based intervention - escape",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Function-based intervention - escape",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Function-based intervention - escape"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-016",
    "certification": "BCaBA",
    "question": "What should the BCaBA conclude before recommending changes to the BCBA?",
    "scenarioText": "Data show a client's shouting occurs both when a preferred video ends and when staff turn to another client. In the first context staff often restart the video; in the second they quickly return and talk to her.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The video should never be used again because it causes shouting",
        "isCorrect": false,
        "explanation": "Removing a preferred activity does not teach requesting or tolerance."
      },
      {
        "id": "B",
        "text": "The same topography may serve different functions, so each context needs its own teaching and consequence plan",
        "isCorrect": true,
        "explanation": "Context-specific plans address tangible and attention functions."
      },
      {
        "id": "C",
        "text": "Staff attention is irrelevant because shouting also occurs around videos",
        "isCorrect": false,
        "explanation": "The attention pattern is relevant evidence, not noise."
      },
      {
        "id": "D",
        "text": "Shouting must have one true function, so one context should be disregarded",
        "isCorrect": false,
        "explanation": "One topography commonly serves more than one function."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Shouting appears maintained by access to the video in one context and by attention in another, so the plan must teach appropriate requests and arrange consequences for each situation. Forcing a single function or simply banning the video ignores part of the data and teaches no replacement skill.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Function-based intervention - multiple functions. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Function-based intervention - multiple functions",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Function-based intervention - multiple functions",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Function-based intervention - multiple functions"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-017",
    "certification": "BCaBA",
    "question": "Which probe arrangement gives the best evidence of generalization?",
    "scenarioText": "A skill was taught in the clinic with two therapists. Before reporting it as generalized, the BCaBA plans probes.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "More teaching trials in the clinic until responding is 100%",
        "isCorrect": false,
        "explanation": "Higher clinic accuracy does not show transfer elsewhere."
      },
      {
        "id": "B",
        "text": "A parent report that the skill 'seems better' at home",
        "isCorrect": false,
        "explanation": "Vague impressions are not probe data."
      },
      {
        "id": "C",
        "text": "Untrained people, materials, and a natural setting, without teaching during the probe",
        "isCorrect": true,
        "explanation": "Novel people, materials, and settings without teaching test true generalization."
      },
      {
        "id": "D",
        "text": "The same therapists and materials, but on a different day",
        "isCorrect": false,
        "explanation": "A new day with identical conditions tests maintenance at most."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Generalization means the skill appears under conditions that were not trained, so probes should use new people and materials in natural settings without teaching. Repeating clinic conditions or relying on impressions cannot demonstrate transfer.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Generalization probes. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Generalization probes",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Generalization probes",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Generalization probes"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-018",
    "certification": "BCaBA",
    "question": "Which programming change most directly addresses this problem?",
    "scenarioText": "A child labels colors correctly only with one set of clinic flashcards and one therapist, and does not label colors of clothing or toys at home.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Reinforcing only correct responses to the original flashcard set",
        "isCorrect": false,
        "explanation": "Narrow reinforcement would restrict responding further."
      },
      {
        "id": "B",
        "text": "Teaching with multiple exemplars, people, and settings, including real objects at home",
        "isCorrect": true,
        "explanation": "Varied exemplars, people, and settings program generalization."
      },
      {
        "id": "C",
        "text": "Waiting for generalization to occur on its own over time",
        "isCorrect": false,
        "explanation": "Generalization should be programmed, not merely hoped for."
      },
      {
        "id": "D",
        "text": "More trials with the same flashcards until responding is faster",
        "isCorrect": false,
        "explanation": "More identical trials deepen stimulus control by the flashcards."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Responding controlled only by one flashcard set and one person calls for multiple-exemplar training across materials, people, and natural settings. More identical trials or passive waiting would leave the narrow stimulus control in place.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Generalization programming. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Generalization programming",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Generalization programming",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Generalization programming"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-019",
    "certification": "BCaBA",
    "question": "What concern should the BCaBA raise with the BCBA?",
    "scenarioText": "A 16-year-old's program still centers on toddler puzzles and nursery songs because those materials are available in the clinic. He has shown interest in music production and cooking.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Goals and materials should be age-respectful and built around his interests, such as cooking and music-based skills",
        "isCorrect": true,
        "explanation": "Age-respectful, interest-based goals support dignity and motivation."
      },
      {
        "id": "B",
        "text": "Cooking is too dangerous to consider at any level",
        "isCorrect": false,
        "explanation": "Cooking skills can be taught with appropriate supports."
      },
      {
        "id": "C",
        "text": "The materials are too easy to graph",
        "isCorrect": false,
        "explanation": "Graphing ease is not the central problem."
      },
      {
        "id": "D",
        "text": "Puzzles should be replaced only if data show problem behavior",
        "isCorrect": false,
        "explanation": "Dignity does not require problem behavior before it matters."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A teenager deserves goals and materials that respect his age and build on what he cares about, which also strengthens motivation and social validity. Keeping toddler materials because they are on hand puts clinic convenience ahead of the client's dignity.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Goal selection - age appropriateness. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Goal selection - age appropriateness",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Goal selection - age appropriateness",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Goal selection - age appropriateness"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-020",
    "certification": "BCaBA",
    "question": "What decision does this graph most clearly support?",
    "scenarioText": "Independent greetings rose from 1 to 2, 3, 5, 6, and 7 per session across six sessions, with high fidelity and no increase in problem behavior.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Replace the intervention with an unrelated procedure",
        "isCorrect": false,
        "explanation": "There is no data-based reason to abandon a working procedure."
      },
      {
        "id": "B",
        "text": "Return to baseline for several weeks before teaching again",
        "isCorrect": false,
        "explanation": "An extended return to baseline would interrupt learning unnecessarily."
      },
      {
        "id": "C",
        "text": "Stop the program because progress is too fast to be real",
        "isCorrect": false,
        "explanation": "Steady improvement is not a reason to stop teaching."
      },
      {
        "id": "D",
        "text": "Continue the current procedure and keep monitoring toward the criterion",
        "isCorrect": true,
        "explanation": "A clear upward trend under high fidelity supports continuing."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A consistent upward trend with faithful implementation indicates the procedure is working, so the team should continue and monitor progress toward mastery. Stopping, replacing, or reversing to baseline would discard gains without any data suggesting a problem.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Graphed data - improving trend. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Graphed data - improving trend",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Graphed data - improving trend",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Graphed data - improving trend"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-021",
    "certification": "BCaBA",
    "question": "What should the BCaBA report to the BCBA?",
    "scenarioText": "Problem behavior averaged 18 per day in baseline. In the first week of intervention it averaged 17, but the BCaBA notices fidelity was only 55% that week because two staff were new.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The intervention has failed because the level barely changed",
        "isCorrect": false,
        "explanation": "At 55% fidelity, the intervention was not really in place."
      },
      {
        "id": "B",
        "text": "Baseline should be repeated until behavior is higher",
        "isCorrect": false,
        "explanation": "Engineering a higher baseline is unethical and unnecessary."
      },
      {
        "id": "C",
        "text": "The intervention is working because 17 is less than 18",
        "isCorrect": false,
        "explanation": "A one-point difference is well within normal variability."
      },
      {
        "id": "D",
        "text": "No fair judgment is possible yet; fidelity must improve through training before the small level change means anything",
        "isCorrect": true,
        "explanation": "Implementation must be fixed before effectiveness can be judged."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A negligible level change during a week of poor implementation says almost nothing about the intervention itself. Training the new staff to fidelity comes first; only then can the graph support a decision about effectiveness.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Graphed data - level change. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Graphed data - level change",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Graphed data - level change",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Graphed data - level change"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-022",
    "certification": "BCaBA",
    "question": "What is the best interpretation for the BCaBA to bring to the BCBA?",
    "scenarioText": "Daily aggression counts over two weeks read 2, 14, 3, 12, 2, 15, 4, 13, 3, 12. High-count days all follow nights the family reports under four hours of sleep, and fidelity is high throughout.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The pattern suggests sleep as a setting event worth assessing and planning around, rather than a simple failure of the intervention",
        "isCorrect": true,
        "explanation": "The systematic split by sleep is the key information in the graph."
      },
      {
        "id": "B",
        "text": "The average is about 8, so variability can be ignored",
        "isCorrect": false,
        "explanation": "Averaging hides the clinically important pattern."
      },
      {
        "id": "C",
        "text": "The intervention clearly works because some days are low",
        "isCorrect": false,
        "explanation": "Low days alone do not prove the intervention is sufficient."
      },
      {
        "id": "D",
        "text": "Aggression is steadily increasing and requires a more restrictive procedure",
        "isCorrect": false,
        "explanation": "There is no steady increase; the data alternate."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "The data are not random noise or a trend; they split cleanly by reported sleep, which points to sleep as a possible setting event. Averaging the counts or cherry-picking low days would miss that pattern, and a restrictive procedure is not justified by an alternating graph.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Graphed data - variability. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Graphed data - variability",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Graphed data - variability",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Graphed data - variability"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-023",
    "certification": "BCaBA",
    "question": "What must happen before the team trusts further decisions from this graph?",
    "scenarioText": "Two staff independently scoring the same sessions agree on aggression counts only 62% of the time. One counts blocked attempts; the other counts only contact. The graph has been used for weekly decisions.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Stop measuring aggression because it is too subjective",
        "isCorrect": false,
        "explanation": "Aggression can be measured well with a clear definition."
      },
      {
        "id": "B",
        "text": "Average the two observers' counts each week",
        "isCorrect": false,
        "explanation": "Averaging two different definitions produces a meaningless number."
      },
      {
        "id": "C",
        "text": "Revise the operational definition to settle attempts versus contact, retrain observers, and recheck agreement",
        "isCorrect": true,
        "explanation": "A precise definition plus retraining fixes the measurement system."
      },
      {
        "id": "D",
        "text": "Use whichever observer reports lower numbers",
        "isCorrect": false,
        "explanation": "Choosing lower numbers biases the data."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Low agreement here traces to an ambiguous definition, not to careless observers, so the definition must specify whether blocked attempts count. Decisions made from data that observers cannot score consistently are not trustworthy until agreement improves.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Interobserver agreement. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Interobserver agreement",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Interobserver agreement",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Interobserver agreement"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-024",
    "certification": "BCaBA",
    "question": "What does this outcome most likely indicate?",
    "scenarioText": "A teen mastered a multi-step laundry routine two months ago and the team stopped practicing it. A recent probe shows he now completes half the steps independently.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "He needs a more restrictive consequence for missed steps",
        "isCorrect": false,
        "explanation": "Punishing missed steps does not restore a decayed skill."
      },
      {
        "id": "B",
        "text": "The original mastery data must have been fabricated",
        "isCorrect": false,
        "explanation": "Skill decay after no practice does not imply falsified data."
      },
      {
        "id": "C",
        "text": "The plan lacked maintenance procedures such as periodic practice and natural reinforcement",
        "isCorrect": true,
        "explanation": "Without practice opportunities, mastered skills often weaken."
      },
      {
        "id": "D",
        "text": "Laundry was never an appropriate goal",
        "isCorrect": false,
        "explanation": "Laundry is a functional daily-living goal."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Skills that are never practiced after mastery commonly decay, so maintenance needs planned practice, probes, and reinforcement in the natural routine. The probe result does not show the goal was wrong or the earlier data false.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Maintenance planning. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Maintenance planning",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Maintenance planning",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Maintenance planning"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-025",
    "certification": "BCaBA",
    "question": "Which next step should the BCaBA propose to the BCBA?",
    "scenarioText": "A learner has met the criterion for requesting help with a picture card across five sessions, two staff members, and two rooms, always with the card placed directly in front of her.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Switch to a completely new communication system",
        "isCorrect": false,
        "explanation": "A new system discards a mastered functional response."
      },
      {
        "id": "B",
        "text": "Keep every condition identical indefinitely because mastery is fragile",
        "isCorrect": false,
        "explanation": "Never fading leaves the skill dependent on artificial conditions."
      },
      {
        "id": "C",
        "text": "Systematically fade card placement and adult proximity while monitoring independent requests",
        "isCorrect": true,
        "explanation": "Gradual fading with monitoring builds independence safely."
      },
      {
        "id": "D",
        "text": "Remove the card entirely tomorrow to test independence",
        "isCorrect": false,
        "explanation": "Abrupt removal risks losing the response and evoking problem behavior."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Mastery under supportive conditions is the signal to fade supports gradually, such as moving the card farther away and reducing adult proximity, while watching the data. Abrupt removal or permanent identical conditions both fail to build durable independence.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Mastery and fading. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Mastery and fading",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Mastery and fading",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Mastery and fading"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-026",
    "certification": "BCaBA",
    "question": "Which objective is written in observable and measurable terms?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Mia will understand why morning routines are important.",
        "isCorrect": false,
        "explanation": "Understanding is an internal state, not a measured response."
      },
      {
        "id": "B",
        "text": "Given a visual schedule, Mia will complete 5 of 6 morning routine steps without physical prompts on 4 of 5 days.",
        "isCorrect": true,
        "explanation": "It states conditions, observable behavior, prompt level, and criterion."
      },
      {
        "id": "C",
        "text": "Mia will be more cooperative during morning routines.",
        "isCorrect": false,
        "explanation": "Cooperative is not defined by observable behavior."
      },
      {
        "id": "D",
        "text": "Mia will show a better attitude about getting ready.",
        "isCorrect": false,
        "explanation": "Attitude cannot be counted directly."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "A sound objective specifies the conditions, the observable response, and a mastery criterion so different observers would score it the same way. Terms such as cooperative, attitude, and understand leave the response and success level undefined.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Measurable objectives. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Measurable objectives",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Measurable objectives",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Measurable objectives"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-027",
    "certification": "BCaBA",
    "question": "Which monitoring practice would most improve these decisions?",
    "scenarioText": "A team keeps arguing each week about whether a reading program is working, with opinions shifting depending on the most recent session. Fidelity is high.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Graphing only the best session each week",
        "isCorrect": false,
        "explanation": "Best-session graphing distorts the picture."
      },
      {
        "id": "B",
        "text": "Changing the procedure after every low session",
        "isCorrect": false,
        "explanation": "Reacting to single sessions chases noise."
      },
      {
        "id": "C",
        "text": "Letting the most experienced staff member decide by impression",
        "isCorrect": false,
        "explanation": "Impressions are what produced the inconsistent arguments."
      },
      {
        "id": "D",
        "text": "Setting decision rules in advance with the BCBA, such as reviewing the procedure if no upward trend appears across a specified number of sessions",
        "isCorrect": true,
        "explanation": "Pre-set rules tied to graphed trends make decisions consistent."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Decision rules agreed in advance tie changes to trends across sessions rather than to whoever argues loudest or whatever happened yesterday. That discipline prevents both premature changes after one bad day and months of drift with a flat graph.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Monitoring - decision rules in advance. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Monitoring - decision rules in advance",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Monitoring - decision rules in advance",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Monitoring - decision rules in advance"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-028",
    "certification": "BCaBA",
    "question": "What is the most important revision to make?",
    "scenarioText": "A draft objective reads: 'When presented with a toothbrush, Jonah will brush his teeth.' The BCaBA is revising it before sending it to the BCBA for approval.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Define the steps or duration, prompt level, and mastery criterion across sessions",
        "isCorrect": true,
        "explanation": "These details make mastery objectively decidable."
      },
      {
        "id": "B",
        "text": "Remove the condition so the goal applies everywhere",
        "isCorrect": false,
        "explanation": "Conditions help clarify when the response is expected."
      },
      {
        "id": "C",
        "text": "Add Jonah's age and diagnosis to the objective",
        "isCorrect": false,
        "explanation": "Demographics do not make performance measurable."
      },
      {
        "id": "D",
        "text": "State that Jonah will brush willingly and happily",
        "isCorrect": false,
        "explanation": "Willingly and happily add subjective terms."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Without defined steps or duration, prompt level, and a criterion, the team cannot agree on whether Jonah has mastered toothbrushing. Adding demographics or subjective states does not fix that measurement problem, and removing conditions makes it worse.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Objective criteria. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Objective criteria",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Objective criteria",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Objective criteria"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-029",
    "certification": "BCaBA",
    "question": "Which target best fits a pivotal-skills rationale?",
    "scenarioText": "A 4-year-old rarely initiates communication, does not respond to peers' play offers, and waits for adults to present every activity. The BCBA asks for targets likely to produce broad collateral gains.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Naming the days of the week in sequence",
        "isCorrect": false,
        "explanation": "Rote naming is unlikely to change social or learning access broadly."
      },
      {
        "id": "B",
        "text": "Sitting with hands in lap for ten minutes",
        "isCorrect": false,
        "explanation": "Passive sitting does not teach the learner to access reinforcement or people."
      },
      {
        "id": "C",
        "text": "Independent initiations to request items, activities, and social interaction",
        "isCorrect": true,
        "explanation": "Initiations can unlock learning across people, settings, and activities."
      },
      {
        "id": "D",
        "text": "Stacking eight blocks in a specified color order",
        "isCorrect": false,
        "explanation": "This is a narrow construction skill with limited collateral effects."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Self-initiation is pivotal because a learner who initiates contacts more people, materials, and learning opportunities without waiting for prompts. The remaining targets are narrow or passive and would not be expected to produce the same broad changes.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Pivotal skills. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Pivotal skills",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Pivotal skills",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Pivotal skills"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-030",
    "certification": "BCaBA",
    "question": "What should the BCaBA recommend to the BCBA about sequencing?",
    "scenarioText": "A family wants their nonvocal 5-year-old to join a peer conversation group, but assessment shows she does not yet request items, imitate actions, or respond to her name reliably.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Postpone all social goals until she speaks in full sentences",
        "isCorrect": false,
        "explanation": "Social development should not wait for full sentences."
      },
      {
        "id": "B",
        "text": "Build foundational requesting, imitation, and responding skills first, while including supported peer exposure",
        "isCorrect": true,
        "explanation": "Foundations make later social participation possible; exposure can continue."
      },
      {
        "id": "C",
        "text": "Skip requesting because conversation is more advanced and motivating",
        "isCorrect": false,
        "explanation": "Advanced targets do not substitute for missing foundations."
      },
      {
        "id": "D",
        "text": "Place her in the conversation group now because family wishes settle sequencing",
        "isCorrect": false,
        "explanation": "Without prerequisites, the group would likely produce frustration, not learning."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Conversation depends on requesting, imitation, and responding to others, so those foundations come first while the child still gets supported time around peers. Jumping straight to the group ignores prerequisites, and postponing all social goals goes too far the other way.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Prerequisite skills. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Prerequisite skills",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Prerequisite skills",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Prerequisite skills"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-031",
    "certification": "BCaBA",
    "question": "Which target should the BCaBA recommend prioritizing first when she reviews the plan with the BCBA?",
    "scenarioText": "A new client elopes toward parking lots, has a limited play repertoire, and is working on matching identical objects. Family and school both report that elopement occurs weekly.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Matching identical objects, because data are easiest to collect",
        "isCorrect": false,
        "explanation": "Ease of data collection does not outweigh danger."
      },
      {
        "id": "B",
        "text": "A safety response such as stopping at boundaries and requesting a break, with prevention procedures",
        "isCorrect": true,
        "explanation": "Safety and a functional alternative address the highest risk."
      },
      {
        "id": "C",
        "text": "Expanding play to ten toys, because play is age-appropriate",
        "isCorrect": false,
        "explanation": "Play matters, but weekly elopement toward traffic is more urgent."
      },
      {
        "id": "D",
        "text": "Teaching letter sounds, because school entry is approaching",
        "isCorrect": false,
        "explanation": "Academics do not address the immediate safety risk."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Behavior that risks serious injury takes priority over other worthwhile goals. A safety plan that teaches boundary responses and a functional way to request a break addresses the danger directly, whereas matching, play, and letter sounds leave the elopement risk unchanged.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Prioritizing safety targets. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Prioritizing safety targets",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Prioritizing safety targets",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Prioritizing safety targets"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-032",
    "certification": "BCaBA",
    "question": "What should the summary contain?",
    "scenarioText": "The BCaBA is drafting a monthly progress summary for BCBA review. One goal improved from 20% to 75% independent, one stayed flat despite high fidelity, and one was not implemented because materials never arrived.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Percentages without mentioning fidelity or missing materials",
        "isCorrect": false,
        "explanation": "Numbers without implementation context cannot be interpreted."
      },
      {
        "id": "B",
        "text": "A promise that all goals will be mastered next month",
        "isCorrect": false,
        "explanation": "Guaranteeing mastery is unjustified and unethical."
      },
      {
        "id": "C",
        "text": "Only the improving goal, to keep the report positive for funders",
        "isCorrect": false,
        "explanation": "Selective reporting misrepresents the client's progress."
      },
      {
        "id": "D",
        "text": "All three goals with data, fidelity and barrier information, and proposed next steps for BCBA decision",
        "isCorrect": true,
        "explanation": "Complete data with context support honest clinical decisions."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "An honest summary reports gains, flat goals, and unimplemented goals together with the fidelity and barrier information that explains them. Hiding flat or blocked goals, or promising future mastery, would mislead the BCBA, family, and funders.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Progress notes and reporting. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Progress notes and reporting",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Progress notes and reporting",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Progress notes and reporting"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-033",
    "certification": "BCaBA",
    "question": "What should the BCaBA identify and propose?",
    "scenarioText": "A learner answers questions correctly only after the therapist repeats the question and points toward the correct picture. Correct responding looks high on the data sheet, but independent responses are near zero.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A motivation problem requiring larger reinforcers only",
        "isCorrect": false,
        "explanation": "The pattern points to prompt control, not reinforcer size alone."
      },
      {
        "id": "B",
        "text": "Mastery, because total correct responses exceed 90%",
        "isCorrect": false,
        "explanation": "Prompted correctness is not independent mastery."
      },
      {
        "id": "C",
        "text": "A need for more intrusive physical prompts",
        "isCorrect": false,
        "explanation": "More intrusive prompts would deepen dependence."
      },
      {
        "id": "D",
        "text": "Prompt dependence, with a systematic fading and time-delay plan for BCBA review",
        "isCorrect": true,
        "explanation": "Fading and delay transfer control to the natural cues."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "When correct answers occur only after repetition and pointing, prompts control the behavior rather than the question itself. A fading or time-delay plan addresses that directly, whereas counting prompted responses as mastery would mislead everyone.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Prompt dependence. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Prompt dependence",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Prompt dependence",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Prompt dependence"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-034",
    "certification": "BCaBA",
    "question": "What should the BCaBA advise, subject to BCBA approval?",
    "scenarioText": "A student now completes work reliably with reinforcement after every problem. The teacher wants to move straight to one reinforcer at the end of the full worksheet because it is easier to manage.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Make the jump immediately; students adjust quickly",
        "isCorrect": false,
        "explanation": "A sudden large jump risks ratio strain and loss of responding."
      },
      {
        "id": "B",
        "text": "Keep reinforcement after every problem forever to protect progress",
        "isCorrect": false,
        "explanation": "Never thinning leaves the skill impractical in natural settings."
      },
      {
        "id": "C",
        "text": "Remove reinforcement entirely and rely on grades",
        "isCorrect": false,
        "explanation": "Abrupt removal invites extinction and problem behavior."
      },
      {
        "id": "D",
        "text": "Thin the schedule gradually in steps, monitoring work completion and problem behavior at each step",
        "isCorrect": true,
        "explanation": "Gradual thinning with monitoring protects the behavior while building endurance."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Moving from reinforcement for every problem to one at the end of a worksheet is a large jump that often produces ratio strain. Gradual, data-monitored thinning builds toward classroom-realistic schedules without collapsing the behavior.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Reinforcement schedule thinning. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Reinforcement schedule thinning",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Reinforcement schedule thinning",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Reinforcement schedule thinning"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-035",
    "certification": "BCaBA",
    "question": "What is the appropriate response?",
    "scenarioText": "A client arrives with a fever, has vomited once, and is unusually lethargic. The schedule shows a full teaching session, and the parent says to 'just push through.'",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Follow health policy, contact the parent and BCBA about ending or modifying the session, and document the illness",
        "isCorrect": true,
        "explanation": "Health policy and BCBA communication govern this decision."
      },
      {
        "id": "B",
        "text": "Run only the hardest programs while motivation is low",
        "isCorrect": false,
        "explanation": "Hard demands during illness are the worst option."
      },
      {
        "id": "C",
        "text": "Give the client medication from the clinic cabinet and continue",
        "isCorrect": false,
        "explanation": "Administering medication is outside staff scope and policy."
      },
      {
        "id": "D",
        "text": "Run the full session so data remain consistent",
        "isCorrect": false,
        "explanation": "Illness makes data unrepresentative and the session inappropriate."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A feverish, vomiting client needs care and likely an ended session under health policy, not a full teaching load. Data collected through illness would misrepresent the client's skills, and medication decisions belong to caregivers and medical professionals.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Setting events - illness. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Setting events - illness",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Setting events - illness",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Setting events - illness"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-036",
    "certification": "BCaBA",
    "question": "A social validity assessment is mainly concerned with which question?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Whether two observers agreed on the data",
        "isCorrect": false,
        "explanation": "Observer agreement is a measurement quality issue."
      },
      {
        "id": "B",
        "text": "Whether the intervention was published in a journal",
        "isCorrect": false,
        "explanation": "Publication speaks to evidence, not stakeholder acceptability."
      },
      {
        "id": "C",
        "text": "Whether the graph uses the correct axis labels",
        "isCorrect": false,
        "explanation": "Graph conventions are not social validity."
      },
      {
        "id": "D",
        "text": "Whether goals, procedures, and outcomes are acceptable and meaningful to those affected",
        "isCorrect": true,
        "explanation": "Acceptability of goals, procedures, and outcomes defines social validity."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Social validity asks whether the people affected find the goals important, the procedures acceptable, and the outcomes worthwhile. Reliability, graphing conventions, and publication status are separate questions about measurement and evidence.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Social validity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Social validity",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Social validity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Social validity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-037",
    "certification": "BCaBA",
    "question": "How should the BCaBA frame this for the BCBA?",
    "scenarioText": "A token system reduced classroom disruption by 70%, but the student says it embarrasses him in front of peers, and his parents object to how visible it is. Data look excellent.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "The student's feelings are a behavior to extinguish",
        "isCorrect": false,
        "explanation": "Embarrassment is feedback about the procedure, not a target for extinction."
      },
      {
        "id": "B",
        "text": "All reinforcement systems should be abandoned for this student",
        "isCorrect": false,
        "explanation": "Abandoning reinforcement entirely throws away real gains."
      },
      {
        "id": "C",
        "text": "The procedure works but has poor social validity, so the team should redesign it to be discreet while preserving its function",
        "isCorrect": true,
        "explanation": "A discreet redesign can keep the function and respect the student."
      },
      {
        "id": "D",
        "text": "Effectiveness settles the matter, so the system should stay unchanged",
        "isCorrect": false,
        "explanation": "Effective procedures can still be unacceptable to those living with them."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Social validity is not a bonus after effectiveness; a system that humiliates a student in front of peers needs redesign even when the graph looks good. A private or self-managed version can preserve the contingencies without the social cost.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Social validity - effective but unacceptable. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Social validity - effective but unacceptable",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Social validity - effective but unacceptable",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Social validity - effective but unacceptable"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-038",
    "certification": "BCaBA",
    "question": "Which candidate goal is most socially significant for this learner?",
    "scenarioText": "A 7-year-old can label 200 flashcards but cannot ask an adult for the bathroom and has frequent accidents at school. The supervising BCBA asks the BCaBA to draft candidate goals for review.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Completing a 100-piece puzzle without prompts",
        "isCorrect": false,
        "explanation": "Puzzle completion is not a pressing functional need here."
      },
      {
        "id": "B",
        "text": "Labeling 50 additional animal flashcards during table time",
        "isCorrect": false,
        "explanation": "More labels do not address the learner's immediate daily-life problem."
      },
      {
        "id": "C",
        "text": "Touching his nose on request in 9 of 10 trials",
        "isCorrect": false,
        "explanation": "Imitation on request has little direct daily benefit for this concern."
      },
      {
        "id": "D",
        "text": "Independently requesting the bathroom in school and at home",
        "isCorrect": true,
        "explanation": "It addresses a daily functional need and reduces accidents."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Requesting the bathroom is socially significant because it improves health, dignity, and participation in natural routines. The other targets may be teachable, but they do not solve the functional problem described or meaningfully expand the learner's daily independence.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Socially significant goals. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Socially significant goals",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Socially significant goals",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Socially significant goals"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-039",
    "certification": "BCaBA",
    "question": "Which use of that hour best prepares staff to implement with fidelity?",
    "scenarioText": "New staff will implement a functional communication program starting Monday. The BCaBA has one training hour with them on Friday.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Reading the full assessment report aloud",
        "isCorrect": false,
        "explanation": "Hearing a report does not build implementation skill."
      },
      {
        "id": "B",
        "text": "Brief instruction and modeling, then rehearsal of the actual steps with feedback until staff perform them correctly",
        "isCorrect": true,
        "explanation": "Rehearsal with feedback is what produces faithful implementation."
      },
      {
        "id": "C",
        "text": "Asking staff to memorize definitions for a quiz",
        "isCorrect": false,
        "explanation": "Definitions do not guarantee correct performance with a client."
      },
      {
        "id": "D",
        "text": "A lecture on the history of behavior analysis",
        "isCorrect": false,
        "explanation": "History does not teach Monday's procedure."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Staff need to perform the procedure, not just hear about it, so the hour should center on modeling, rehearsal of the real steps, and feedback to criterion. Lectures and quizzes build verbal knowledge that often fails to transfer to sessions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Staff training in procedures. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Staff training in procedures",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Staff training in procedures",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Staff training in procedures"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-h-040",
    "certification": "BCaBA",
    "question": "What is the most appropriate next step?",
    "scenarioText": "A break-request program shows no progress for three weeks. The BCaBA's fidelity checklist shows staff honored appropriate break requests in only 40% of opportunities and often required more work first.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Conclude the intervention failed and ask to replace it immediately",
        "isCorrect": false,
        "explanation": "No conclusion about effectiveness is possible at 40% fidelity."
      },
      {
        "id": "B",
        "text": "Retrain and coach staff to implement the approved plan with fidelity, then reassess progress",
        "isCorrect": true,
        "explanation": "The plan has not actually been tested until fidelity is adequate."
      },
      {
        "id": "C",
        "text": "Increase the work requirement so requests become more valuable",
        "isCorrect": false,
        "explanation": "Raising demands compounds the implementation error."
      },
      {
        "id": "D",
        "text": "Stop collecting client data until staff feel more confident",
        "isCorrect": false,
        "explanation": "Client and fidelity data are both needed during coaching."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Low fidelity means the intervention as designed was not delivered, so the team cannot yet judge whether it works. Coaching staff to honor requests as written and then re-examining progress comes before abandoning or intensifying the procedure.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring: Treatment integrity - low fidelity. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain H — Intervention Development and Monitoring",
    "category": "H — Intervention Development and Monitoring",
    "subCategory": "Treatment integrity - low fidelity",
    "keywords": [
      "H — Intervention Development and Monitoring",
      "Treatment integrity - low fidelity",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain H",
      "Treatment integrity - low fidelity"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-001",
    "certification": "BCaBA",
    "question": "Why is this delegation inappropriate?",
    "scenarioText": "A busy BCaBA considers asking a senior RBT to interpret a functional behavior assessment and draft the new behavior plan for a client, since the RBT knows the client well.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Assessment interpretation and plan design are BCBA-led clinical work the BCaBA may support under supervision; the RBT's role is implementing approved plans and reporting observations",
        "isCorrect": true,
        "explanation": "Clinical interpretation and design sit above RBT practice and require BCBA direction."
      },
      {
        "id": "B",
        "text": "RBTs may never contribute information to assessments",
        "isCorrect": false,
        "explanation": "RBT observations are valuable assessment input."
      },
      {
        "id": "C",
        "text": "Drafting is fine as long as the BCaBA signs it without changes",
        "isCorrect": false,
        "explanation": "Signing work she did not clinically direct does not fix the scope problem."
      },
      {
        "id": "D",
        "text": "Senior RBTs are less trustworthy than new ones",
        "isCorrect": false,
        "explanation": "Seniority is not the issue; scope is."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Knowing a client well makes an RBT a great source of observations, but interpreting assessments and designing plans are BCBA-led clinical functions, even when a BCaBA helps with them under supervision. Delegating them to an RBT, even with a signature added later, exceeds the RBT's scope and leaves the clinical work without qualified direction.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Appropriate delegation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Appropriate delegation",
    "keywords": [
      "I — Supervisory Relationships",
      "Appropriate delegation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Appropriate delegation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-002",
    "certification": "BCaBA",
    "question": "What should the BCaBA do while the supervising BCBA is unreachable?",
    "scenarioText": "The supervising BCBA is unreachable for a day during travel. A client develops a new behavior that is disruptive but not dangerous, and staff press the BCaBA to approve a restrictive procedure a teacher suggested.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Approve the restrictive procedure because the BCBA is unavailable",
        "isCorrect": false,
        "explanation": "Unavailability does not transfer authority to approve restrictive procedures."
      },
      {
        "id": "B",
        "text": "Keep the approved plan and safety procedures in place, collect data on the new behavior, use established backup contacts if needed, and reach the BCBA promptly",
        "isCorrect": true,
        "explanation": "Existing plan, data, backup contacts, and prompt BCBA follow-up keep everyone safe and in scope."
      },
      {
        "id": "C",
        "text": "Let each staff member handle it however they prefer",
        "isCorrect": false,
        "explanation": "Inconsistent improvisation risks the client and the data."
      },
      {
        "id": "D",
        "text": "Send the client home until the BCBA returns",
        "isCorrect": false,
        "explanation": "Excluding the client for disruptive behavior is unjustified."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "A BCBA's travel day does not expand the BCaBA's authority, especially for restrictive procedures. Holding to the approved plan, gathering good data, and using backup contacts bridges the gap safely until the BCBA can decide.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: BCBA unavailable - urgent issue. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "BCBA unavailable - urgent issue",
    "keywords": [
      "I — Supervisory Relationships",
      "BCBA unavailable - urgent issue",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "BCBA unavailable - urgent issue"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": true,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-003",
    "certification": "BCaBA",
    "question": "Which statement accurately describes how a BCaBA practices?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "A BCaBA needs supervision only when working with dangerous behavior",
        "isCorrect": false,
        "explanation": "Supervision is required across practice, not only for danger."
      },
      {
        "id": "B",
        "text": "A BCaBA practices under the supervision of a qualified BCBA supervisor and does not practice independently",
        "isCorrect": true,
        "explanation": "Ongoing BCBA supervision is a defining feature of the credential."
      },
      {
        "id": "C",
        "text": "A BCaBA practices independently after the first year of certification",
        "isCorrect": false,
        "explanation": "Time since certification does not remove the supervision requirement."
      },
      {
        "id": "D",
        "text": "A BCaBA may practice independently if an employer allows it",
        "isCorrect": false,
        "explanation": "Employer policy cannot override BACB requirements."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "The BCaBA is an assistant credential, so practice always occurs under a qualified BCBA supervisor. Neither experience, case type, nor employer permission converts the role into independent practice.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: BCaBA supervision requirements. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "BCaBA supervision requirements",
    "keywords": [
      "I — Supervisory Relationships",
      "BCaBA supervision requirements",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "BCaBA supervision requirements"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-004",
    "certification": "BCaBA",
    "question": "What was missing, and what should the BCaBA add?",
    "scenarioText": "An RBT can describe a de-escalation procedure perfectly after training but freezes and skips steps during her first real incident. Training included a slideshow and a video model, but no practice.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A longer slideshow with more definitions",
        "isCorrect": false,
        "explanation": "More slides add knowledge she already has."
      },
      {
        "id": "B",
        "text": "More shadowing of experienced staff without practicing",
        "isCorrect": false,
        "explanation": "Watching others still leaves her own performance unpracticed."
      },
      {
        "id": "C",
        "text": "Rehearsal with feedback, practicing the steps in role-plays that resemble real incidents until she performs them fluently",
        "isCorrect": true,
        "explanation": "Performance under pressure requires practiced rehearsal with feedback."
      },
      {
        "id": "D",
        "text": "A written warning for poor performance",
        "isCorrect": false,
        "explanation": "Punishing a training gap does not teach the skill."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "The RBT's knowledge was fine; her performance had never been practiced, especially under conditions resembling a real incident. Role-play rehearsal with feedback is the missing component, and discipline for a training gap would be unfair and ineffective.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: BST - missing rehearsal. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "BST - missing rehearsal",
    "keywords": [
      "I — Supervisory Relationships",
      "BST - missing rehearsal",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "BST - missing rehearsal"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-005",
    "certification": "BCaBA",
    "question": "What should come next in behavior skills training?",
    "scenarioText": "A BCaBA is teaching an RBT to deliver a choice board procedure. She has explained the steps and the RBT can repeat them back accurately.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "A written exam on the procedure's rationale",
        "isCorrect": false,
        "explanation": "Exams test rationale, not performance."
      },
      {
        "id": "B",
        "text": "Modeling the procedure herself so the RBT sees exactly how the steps look in practice",
        "isCorrect": true,
        "explanation": "Modeling shows the performance before the RBT rehearses it."
      },
      {
        "id": "C",
        "text": "Sending the RBT to run the procedure alone with the client",
        "isCorrect": false,
        "explanation": "Solo client work before modeling and rehearsal is premature."
      },
      {
        "id": "D",
        "text": "Filing the training as complete",
        "isCorrect": false,
        "explanation": "Training is not complete at the instruction stage."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "After instruction, the trainer models the procedure so the RBT can see timing, materials, and responses as they actually look. Skipping to solo implementation or paperwork leaves the RBT to guess at details that modeling would have settled.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: BST - modeling. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "BST - modeling",
    "keywords": [
      "I — Supervisory Relationships",
      "BST - modeling",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "BST - modeling"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-006",
    "certification": "BCaBA",
    "question": "Behavior skills training (BST) consists of which set of components?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Instruction, modeling, rehearsal, and feedback",
        "isCorrect": true,
        "explanation": "These four components define BST."
      },
      {
        "id": "B",
        "text": "Shadowing, intuition, trial and error, and self-evaluation",
        "isCorrect": false,
        "explanation": "Trial and error with clients is not a training method."
      },
      {
        "id": "C",
        "text": "Reading, highlighting, summarizing, and filing",
        "isCorrect": false,
        "explanation": "Reading alone rarely changes implementation."
      },
      {
        "id": "D",
        "text": "Lecture, quiz, certificate, and annual review",
        "isCorrect": false,
        "explanation": "Quizzes and certificates do not build performance."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "BST teaches performance through instruction, modeling, rehearsal, and feedback, repeated until the trainee meets a criterion. Lectures, reading, and unstructured shadowing may add knowledge but do not reliably produce correct implementation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Behavior skills training components. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Behavior skills training components",
    "keywords": [
      "I — Supervisory Relationships",
      "Behavior skills training components",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Behavior skills training components"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-007",
    "certification": "BCaBA",
    "question": "What is the main purpose of putting supervision expectations in writing at the start of a supervisory relationship?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Both parties know the goals, responsibilities, meeting arrangements, and how concerns will be handled",
        "isCorrect": true,
        "explanation": "Written expectations create shared clarity about roles and process."
      },
      {
        "id": "B",
        "text": "The supervisor can avoid giving feedback later",
        "isCorrect": false,
        "explanation": "Agreements support feedback rather than replacing it."
      },
      {
        "id": "C",
        "text": "The supervisee waives the right to raise concerns",
        "isCorrect": false,
        "explanation": "Supervisees keep the right to raise concerns."
      },
      {
        "id": "D",
        "text": "It replaces the need for observation",
        "isCorrect": false,
        "explanation": "Observation remains essential regardless of paperwork."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A written supervision agreement prevents mismatched assumptions by spelling out goals, responsibilities, logistics, and how problems will be raised. It supports observation and feedback rather than substituting for them.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Clear expectations and contracts. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Clear expectations and contracts",
    "keywords": [
      "I — Supervisory Relationships",
      "Clear expectations and contracts",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Clear expectations and contracts"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-008",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the mismatch between her experience and these cases?",
    "scenarioText": "A BCaBA whose experience is entirely with young children is delegated supervision of RBTs serving adults with complex medical conditions she has never worked with. The BCBA seems unaware of the mismatch.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Accept silently and learn on the job without telling anyone",
        "isCorrect": false,
        "explanation": "Silent practice beyond competence risks clients and staff."
      },
      {
        "id": "B",
        "text": "Tell the BCBA about the limits of her experience and arrange training, closer oversight, or reassignment before supervising those cases",
        "isCorrect": true,
        "explanation": "Disclosing limits lets the BCBA add training, oversight, or reassignment."
      },
      {
        "id": "C",
        "text": "Ask the RBTs to teach her the medical procedures",
        "isCorrect": false,
        "explanation": "RBTs should not carry responsibility for their supervisor's competence."
      },
      {
        "id": "D",
        "text": "Refuse all supervision duties from now on",
        "isCorrect": false,
        "explanation": "One mismatch does not justify refusing all supervision."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Supervision must stay within the supervisor's competence, and the BCBA cannot fix a mismatch she does not know about. Disclosing the limits opens the door to training and closer oversight, whereas silent acceptance gambles with medically complex clients.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Competence limits. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Competence limits",
    "keywords": [
      "I — Supervisory Relationships",
      "Competence limits",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Competence limits"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-009",
    "certification": "BCaBA",
    "question": "What should the BCaBA require before competency is documented?",
    "scenarioText": "A clinic wants to sign off an RBT as competent in a new communication program because she attended training and passed a quiz with 100%.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "The RBT's written statement that she feels confident",
        "isCorrect": false,
        "explanation": "Confidence is not competence."
      },
      {
        "id": "B",
        "text": "Direct observation of her implementing the program to a defined criterion, ideally more than once",
        "isCorrect": true,
        "explanation": "Observed performance to criterion is the evidence competency requires."
      },
      {
        "id": "C",
        "text": "Six months of general employment at the clinic",
        "isCorrect": false,
        "explanation": "Tenure does not show skill with this program."
      },
      {
        "id": "D",
        "text": "A second quiz with harder questions",
        "isCorrect": false,
        "explanation": "Harder quizzes still measure knowledge, not performance."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Competency means the person can do the procedure correctly with a client, which only direct observation against a criterion can show. Quizzes, confidence, and tenure are weak substitutes that have repeatedly failed to predict implementation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Competency assessment. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Competency assessment",
    "keywords": [
      "I — Supervisory Relationships",
      "Competency assessment",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Competency assessment"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-010",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to staff asking about another RBT and family at lunch?",
    "scenarioText": "At lunch, RBTs from other cases ask the BCaBA why a particular RBT was removed from a family and what the family complained about.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Share the details so staff can learn from the mistakes",
        "isCorrect": false,
        "explanation": "Supervision and family details are not lunch-table teaching material."
      },
      {
        "id": "B",
        "text": "Share only the family's complaints, not the RBT's side",
        "isCorrect": false,
        "explanation": "Partial disclosure still breaches confidentiality."
      },
      {
        "id": "C",
        "text": "Decline to discuss another staff member's supervision or a family's private concerns, and redirect to general practice topics",
        "isCorrect": true,
        "explanation": "Protecting confidentiality keeps supervision safe and trustworthy."
      },
      {
        "id": "D",
        "text": "Confirm the rumors that are accurate",
        "isCorrect": false,
        "explanation": "Confirming rumors is disclosure by another route."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Supervision only works when RBTs and families trust that private matters stay private. General lessons can be taught without names or case details, whereas lunch-table disclosure would destroy that trust.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Confidentiality in supervision. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Confidentiality in supervision",
    "keywords": [
      "I — Supervisory Relationships",
      "Confidentiality in supervision",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Confidentiality in supervision"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-011",
    "certification": "BCaBA",
    "question": "How should she deliver the correction?",
    "scenarioText": "During a group training, a BCaBA realizes one RBT has been scoring data incorrectly for weeks. Other staff are present, and the error is not dangerous.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Meet the RBT privately, show the correct scoring with examples, practice together, and plan a follow-up check",
        "isCorrect": true,
        "explanation": "Private, specific correction with practice fixes the skill respectfully."
      },
      {
        "id": "B",
        "text": "Call out the RBT's errors in front of the group as a warning to others",
        "isCorrect": false,
        "explanation": "Public correction humiliates and rarely teaches well."
      },
      {
        "id": "C",
        "text": "Ignore it to avoid embarrassment",
        "isCorrect": false,
        "explanation": "Ignoring weeks of bad data harms clinical decisions."
      },
      {
        "id": "D",
        "text": "Post the RBT's error rate on the staff board",
        "isCorrect": false,
        "explanation": "Posting errors shames rather than trains."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Corrective feedback belongs in private, where the BCaBA can show examples, practice scoring, and arrange follow-up without humiliating anyone. Public shaming damages the supervisory relationship, and silence lets bad data keep flowing into decisions.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Corrective feedback setting. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Corrective feedback setting",
    "keywords": [
      "I — Supervisory Relationships",
      "Corrective feedback setting",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Corrective feedback setting"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-012",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with this information?",
    "scenarioText": "An RBT who speaks a family's home language tells the BCaBA that translated plan documents use formal terms the family does not actually understand, though they nod politely in meetings.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ask the RBT to interpret all clinical meetings alone from now on, without telling the BCBA",
        "isCorrect": false,
        "explanation": "Quietly shifting clinical interpretation onto an RBT skips oversight and qualification questions."
      },
      {
        "id": "B",
        "text": "Thank the RBT, bring the concern to the BCBA, and help arrange plain-language materials and qualified interpretation the family can truly use",
        "isCorrect": true,
        "explanation": "Acting on the RBT's insight through the BCBA gives the family usable information."
      },
      {
        "id": "C",
        "text": "Tell the RBT the translation was professionally done, so it must be fine",
        "isCorrect": false,
        "explanation": "Professional translation can still miss the family's actual language use."
      },
      {
        "id": "D",
        "text": "Note it privately and wait for the family to complain",
        "isCorrect": false,
        "explanation": "Polite nodding means a complaint may never come."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "The RBT has spotted why a family may not be following a plan they never really understood, and that insight should reach the BCBA quickly. Plain-language materials and qualified interpretation respect the family far more than defending the existing translation.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Cultural humility - language. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Cultural humility - language",
    "keywords": [
      "I — Supervisory Relationships",
      "Cultural humility - language",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Cultural humility - language"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-013",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond in supervision?",
    "scenarioText": "An RBT tells the BCaBA that a family's mealtime practices differ from the clinic's routine, and staff have been calling the family 'noncompliant' for eating together on the floor and feeding the child by hand longer than staff expect.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Reinforce the label so staff present a united front",
        "isCorrect": false,
        "explanation": "Labels like noncompliant blame families for differing values."
      },
      {
        "id": "B",
        "text": "Tell the RBT culture is irrelevant to behavior plans",
        "isCorrect": false,
        "explanation": "Culture shapes goals, routines, and acceptability."
      },
      {
        "id": "C",
        "text": "Ask the family to adopt clinic mealtime routines at home",
        "isCorrect": false,
        "explanation": "Imposing clinic routines disrespects the family's culture."
      },
      {
        "id": "D",
        "text": "Coach the team to learn the family's values, drop the label, and bring culturally fitting goal options to the BCBA and family",
        "isCorrect": true,
        "explanation": "Learning family values and fitting goals to them is responsive practice."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Different mealtime customs are not noncompliance, and supervision should help staff understand the family's values and shape goals that fit them. Imposing clinic routines or defending the label would damage trust and social validity.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Cultural responsiveness in supervision. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Cultural responsiveness in supervision",
    "keywords": [
      "I — Supervisory Relationships",
      "Cultural responsiveness in supervision",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Cultural responsiveness in supervision"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-014",
    "certification": "BCaBA",
    "question": "What does this situation require?",
    "scenarioText": "A BCaBA discovers an RBT has been filling in data sheets for sessions that video records show never occurred as documented, apparently for several weeks.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Prompt escalation to the BCBA and employer processes, preservation of records, and no reliance on the falsified data",
        "isCorrect": true,
        "explanation": "Escalation, preserved records, and quarantined data protect the client and process."
      },
      {
        "id": "B",
        "text": "Waiting to see whether it happens again next month",
        "isCorrect": false,
        "explanation": "Delay lets false data keep driving decisions and billing."
      },
      {
        "id": "C",
        "text": "Deleting the false sheets so the file looks clean",
        "isCorrect": false,
        "explanation": "Destroying records compounds the violation."
      },
      {
        "id": "D",
        "text": "A quiet chat and a promise to do better, with no record",
        "isCorrect": false,
        "explanation": "Falsification is a serious ethical violation, not a coaching-only matter."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Fabricated session data endangers clinical decisions and may involve fraudulent billing, so it needs prompt escalation through the BCBA and employer, with records preserved. Quiet promises, deletion, or delay would make the BCaBA part of the problem.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Data falsification. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Data falsification",
    "keywords": [
      "I — Supervisory Relationships",
      "Data falsification",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Data falsification"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-015",
    "certification": "BCaBA",
    "question": "How should the BCaBA handle the disagreement?",
    "scenarioText": "An RBT insists she 'always' reinforces appropriate requests. The BCaBA's last three observations show reinforcement after 60%, 65%, and 58% of requests.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Accuse the RBT of lying about her performance",
        "isCorrect": false,
        "explanation": "Accusations damage trust and misread a common self-monitoring gap."
      },
      {
        "id": "B",
        "text": "Accept the RBT's impression to keep the relationship smooth",
        "isCorrect": false,
        "explanation": "Impressions should not override repeated observation data."
      },
      {
        "id": "C",
        "text": "Share the observation data calmly, review specific missed examples together, and agree on practice and a follow-up observation",
        "isCorrect": true,
        "explanation": "Shared data and concrete examples turn argument into problem-solving."
      },
      {
        "id": "D",
        "text": "Drop reinforcement fidelity from the checklist",
        "isCorrect": false,
        "explanation": "Removing the measure hides a step the client depends on."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Self-impressions of performance are often generous, which is exactly why supervision uses observation data. Reviewing the numbers and specific missed requests together, then practicing, improves performance without accusing the RBT of dishonesty.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Data-based feedback. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Data-based feedback",
    "keywords": [
      "I — Supervisory Relationships",
      "Data-based feedback",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Data-based feedback"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-016",
    "certification": "BCaBA",
    "question": "What should the BCaBA do with the RBT's request to change the program mid-session?",
    "scenarioText": "An RBT believes a client's program is too easy and asks the BCaBA during a session to approve skipping ahead three steps and adding a new consequence procedure she saw online.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Approve both changes so the RBT feels trusted",
        "isCorrect": false,
        "explanation": "Clinical changes of this kind need BCBA approval, not on-the-spot assent."
      },
      {
        "id": "B",
        "text": "Let the RBT try the online procedure for one session to see what happens",
        "isCorrect": false,
        "explanation": "Unapproved trials of online procedures risk the client."
      },
      {
        "id": "C",
        "text": "Tell the RBT never to raise ideas again",
        "isCorrect": false,
        "explanation": "RBT observations are valuable and should be welcomed."
      },
      {
        "id": "D",
        "text": "Review the data with the RBT, keep the approved plan in place, and bring the proposal to the BCBA for decision",
        "isCorrect": true,
        "explanation": "Data review plus BCBA decision keeps the plan safe and the RBT heard."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "The RBT's observation deserves a hearing and a look at the data, but skipping steps and adding consequences are clinical decisions for the BCBA. Approving them on the spot or testing an internet procedure would put the client and the team outside the approved plan.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Escalation - plan changes. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Escalation - plan changes",
    "keywords": [
      "I — Supervisory Relationships",
      "Escalation - plan changes",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Escalation - plan changes"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-017",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about the bruising and the caregiver's threat?",
    "scenarioText": "During a home visit, a BCaBA sees unexplained bruising on a child and hears a caregiver threaten to 'teach him a lesson' that night. The BCBA is at another site.",
    "questionType": "scenario_based",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "Wait until the weekly supervision meeting to mention it",
        "isCorrect": false,
        "explanation": "Possible abuse cannot wait for a routine meeting."
      },
      {
        "id": "B",
        "text": "Document it in a private notebook in case it happens again",
        "isCorrect": false,
        "explanation": "Private notes do not protect the child or meet legal duties."
      },
      {
        "id": "C",
        "text": "Ask the caregiver to promise not to hurt the child and leave it there",
        "isCorrect": false,
        "explanation": "A promise does not discharge reporting obligations."
      },
      {
        "id": "D",
        "text": "Follow mandated reporting and safety requirements immediately and contact the BCBA as soon as possible",
        "isCorrect": true,
        "explanation": "Reporting duties and prompt BCBA contact protect the child."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Suspected abuse triggers immediate mandated reporting and safety steps, with the BCBA informed as soon as possible rather than at the next routine meeting. Promises and private notes leave the child at risk and ignore legal and ethical duties.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Escalation - risk of harm. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Escalation - risk of harm",
    "keywords": [
      "I — Supervisory Relationships",
      "Escalation - risk of harm",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Escalation - risk of harm"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-018",
    "certification": "BCaBA",
    "question": "What should the BCaBA do about supervising her close friend and roommate?",
    "scenarioText": "A BCaBA supervises an RBT who is also her close friend and roommate. She finds herself softening feedback and skipping documentation when sessions go poorly.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Keep supervising but document even less to protect her friend",
        "isCorrect": false,
        "explanation": "Skipping documentation compounds the ethical problem."
      },
      {
        "id": "B",
        "text": "Continue, since friendship makes feedback easier to hear",
        "isCorrect": false,
        "explanation": "The friendship is already distorting feedback and records."
      },
      {
        "id": "C",
        "text": "End the friendship so supervision can continue unchanged",
        "isCorrect": false,
        "explanation": "The supervision assignment, not the friendship, is what must change."
      },
      {
        "id": "D",
        "text": "Disclose the conflict to the BCBA and arrange for someone else to supervise that RBT",
        "isCorrect": true,
        "explanation": "Disclosure and reassignment protect the RBT, client, and BCaBA."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "When a personal relationship starts bending feedback and documentation, supervision is no longer objective and the conflict must go to the BCBA for reassignment. Continuing quietly puts the client, the RBT's development, and the BCaBA's integrity at risk.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Ethical supervision - dual relationships. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Ethical supervision - dual relationships",
    "keywords": [
      "I — Supervisory Relationships",
      "Ethical supervision - dual relationships",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Ethical supervision - dual relationships"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-019",
    "certification": "BCaBA",
    "question": "What should the BCaBA conclude about her supervision?",
    "scenarioText": "A BCaBA meets RBTs weekly and everyone rates the meetings as enjoyable, but fidelity scores have slipped for two months and client programs are stalling.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Supervision is effective because supervisees enjoy it",
        "isCorrect": false,
        "explanation": "Satisfaction alone does not show supervision is working."
      },
      {
        "id": "B",
        "text": "Meetings should be cancelled since they are not helping",
        "isCorrect": false,
        "explanation": "Cancelling supervision removes the tool that needs improving."
      },
      {
        "id": "C",
        "text": "RBTs must be replaced because supervision cannot be the problem",
        "isCorrect": false,
        "explanation": "Slipping fidelity across staff points first to supervision practices."
      },
      {
        "id": "D",
        "text": "Enjoyable meetings are not enough; supervision should be judged by fidelity and client progress, so its content and follow-up need to change",
        "isCorrect": true,
        "explanation": "Fidelity and client outcomes are the real measures of supervision."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Supervision exists to produce faithful implementation and client progress, so slipping fidelity means the supervision itself needs redesign, however pleasant the meetings feel. Blaming RBTs or cancelling meetings would leave the actual problem untouched.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Evaluating supervision effectiveness. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Evaluating supervision effectiveness",
    "keywords": [
      "I — Supervisory Relationships",
      "Evaluating supervision effectiveness",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Evaluating supervision effectiveness"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-020",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to a colleague tying evaluations to personal favors?",
    "scenarioText": "A BCaBA notices a colleague supervisor routinely has RBTs run personal errands, cover the supervisor's own documentation, and work unpaid extra hours, hinting that cooperation affects their evaluations.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Copy the practice only for documentation help, which seems harmless",
        "isCorrect": false,
        "explanation": "Using supervisees for one's own documentation is part of the same problem."
      },
      {
        "id": "B",
        "text": "Raise the concern through the BCBA and appropriate organizational channels, since tying evaluations to personal favors and unpaid work is exploitative",
        "isCorrect": true,
        "explanation": "Exploitation tied to evaluations needs reporting through proper channels."
      },
      {
        "id": "C",
        "text": "Ask the RBTs to refuse collectively and say nothing to management",
        "isCorrect": false,
        "explanation": "Putting the burden on RBTs alone leaves them unprotected."
      },
      {
        "id": "D",
        "text": "Mind her own business because the RBTs have not complained to her",
        "isCorrect": false,
        "explanation": "Power differences explain silence; they do not excuse inaction."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "Supervisors hold power over evaluations, so personal errands and unpaid work extracted under that shadow are exploitation, not teamwork. The concern belongs with the BCBA and the organization rather than on the shoulders of the RBTs themselves.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Exploitative supervision. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Exploitative supervision",
    "keywords": [
      "I — Supervisory Relationships",
      "Exploitative supervision",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Exploitative supervision"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-021",
    "certification": "BCaBA",
    "question": "Which feedback is most effective?",
    "scenarioText": "After observing a session, a BCaBA has ten minutes with the RBT. The RBT delivered reinforcement immediately and honored break requests, but presented demands during the break twice.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "A list of every minor error from the past three weeks",
        "isCorrect": false,
        "explanation": "A long delayed error list overwhelms and arrives too late."
      },
      {
        "id": "B",
        "text": "Asking the RBT to figure out her own errors without any input",
        "isCorrect": false,
        "explanation": "Withholding observation data wastes the supervision opportunity."
      },
      {
        "id": "C",
        "text": "Specific praise for immediate reinforcement and honored breaks, plus a clear correction and brief practice of waiting until breaks end",
        "isCorrect": true,
        "explanation": "Timely, specific feedback with practice addresses exactly what happened."
      },
      {
        "id": "D",
        "text": "'Great job overall, keep it up,' with details saved for next month",
        "isCorrect": false,
        "explanation": "Vague praise and delayed correction change little."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Effective feedback is prompt and specific, naming what the RBT did well and the one step to fix, ideally with a quick rehearsal. Vague praise, month-old error lists, and guessing games do not improve the next session.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Feedback - specific and timely. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Feedback - specific and timely",
    "keywords": [
      "I — Supervisory Relationships",
      "Feedback - specific and timely",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Feedback - specific and timely"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-022",
    "certification": "BCaBA",
    "question": "Which goal set is best written?",
    "scenarioText": "A BCaBA and RBT are setting goals for the next quarter. The RBT's fidelity on communication programs is 82%, and her session notes often lack data summaries.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Become an excellent RBT in every area",
        "isCorrect": false,
        "explanation": "Excellence in every area is undefined and unmeasurable."
      },
      {
        "id": "B",
        "text": "Avoid mistakes whenever possible",
        "isCorrect": false,
        "explanation": "Avoiding mistakes is vague and sets no positive criterion."
      },
      {
        "id": "C",
        "text": "Try harder and be more professional this quarter",
        "isCorrect": false,
        "explanation": "Try harder gives no measurable target."
      },
      {
        "id": "D",
        "text": "Reach at least 95% fidelity on communication programs across three observations, and include data summaries in 100% of notes for four consecutive weeks",
        "isCorrect": true,
        "explanation": "Specific, measurable goals tied to current data can be monitored and met."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "Supervision goals work like client goals: they should name observable performance, a criterion, and a timeframe, starting from current data. Vague aims such as trying harder or being excellent cannot guide feedback or show progress.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Measurable supervision goals. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Measurable supervision goals",
    "keywords": [
      "I — Supervisory Relationships",
      "Measurable supervision goals",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Measurable supervision goals"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-023",
    "certification": "BCaBA",
    "question": "What should the BCaBA arrange, with BCBA knowledge?",
    "scenarioText": "An RBT was signed off as competent in crisis procedures a year ago and has not used them since. A new client with frequent crises joins her caseload next week.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Refresher rehearsal and re-observation to criterion before she works alone with the new client",
        "isCorrect": true,
        "explanation": "Refresher practice to criterion restores safe performance before solo work."
      },
      {
        "id": "B",
        "text": "Nothing, because competency sign-off is permanent",
        "isCorrect": false,
        "explanation": "Unused crisis skills decay; sign-off is not permanent proof."
      },
      {
        "id": "C",
        "text": "A reminder email listing the steps",
        "isCorrect": false,
        "explanation": "An email does not rebuild a physical, high-pressure skill."
      },
      {
        "id": "D",
        "text": "Assignment of the hardest sessions first so she relearns quickly",
        "isCorrect": false,
        "explanation": "Hardest-first assignment risks the client and the RBT."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Competency fades without use, especially for high-pressure crisis procedures, so refresher rehearsal and re-observation should precede solo work with this client. A year-old sign-off or a reminder email offers no real protection.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Ongoing competency. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Ongoing competency",
    "keywords": [
      "I — Supervisory Relationships",
      "Ongoing competency",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Ongoing competency"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-024",
    "certification": "BCaBA",
    "question": "Which monitoring change would give the BCaBA a truer picture?",
    "scenarioText": "RBT fidelity is 97% during announced monthly observations, but client data and session notes suggest procedures look different on ordinary days.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Rely on RBT self-ratings between observations",
        "isCorrect": false,
        "explanation": "Self-ratings are the weakest check on typical fidelity."
      },
      {
        "id": "B",
        "text": "Stop observing because reactivity makes data useless",
        "isCorrect": false,
        "explanation": "Reactivity is a reason to vary observation, not abandon it."
      },
      {
        "id": "C",
        "text": "Add more frequent, varied observations, including unannounced ones within policy, and compare them with session data",
        "isCorrect": true,
        "explanation": "Varied and unannounced observations reduce reactivity and show typical practice."
      },
      {
        "id": "D",
        "text": "Announce observations earlier so RBTs can prepare better",
        "isCorrect": false,
        "explanation": "Earlier announcements increase the performance effect."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "People perform differently when an observation is announced weeks ahead, so monitoring should vary in timing and include unannounced checks within policy. Self-ratings or no observation at all would leave the BCaBA with even less trustworthy information.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Performance monitoring. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Performance monitoring",
    "keywords": [
      "I — Supervisory Relationships",
      "Performance monitoring",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Performance monitoring"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-025",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to this drop in implementation fidelity?",
    "scenarioText": "An experienced RBT implemented a program at 98% fidelity in September. By December, observation shows 78%, with shortened wait times and skipped choice offers, though client data have not yet worsened.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Ignore it because client data are still fine",
        "isCorrect": false,
        "explanation": "Waiting for client data to worsen lets drift deepen."
      },
      {
        "id": "B",
        "text": "Remove the RBT from the case permanently",
        "isCorrect": false,
        "explanation": "Permanent removal is disproportionate for correctable drift."
      },
      {
        "id": "C",
        "text": "Treat it as procedural drift: give specific feedback, rehearse the slipped steps, and re-observe soon",
        "isCorrect": true,
        "explanation": "Drift is common and responds to feedback, practice, and follow-up observation."
      },
      {
        "id": "D",
        "text": "Assume the RBT no longer cares about the job",
        "isCorrect": false,
        "explanation": "Motives should not be assumed when drift explains the pattern."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Fidelity commonly drifts over time without feedback, and the fix is specific correction, brief rehearsal, and prompt re-observation. Ignoring drift until the client suffers, or removing a good RBT outright, both mishandle a normal supervision problem.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: RBT drift. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "RBT drift",
    "keywords": [
      "I — Supervisory Relationships",
      "RBT drift",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "RBT drift"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-026",
    "certification": "BCaBA",
    "question": "How should the BCaBA respond to the request to supervise another BCaBA?",
    "scenarioText": "An agency with a staffing shortage asks an experienced BCaBA to serve as the supervisor of record for a newly certified BCaBA, signing her supervision documentation.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Accept, because experience qualifies her",
        "isCorrect": false,
        "explanation": "Experience does not change credential scope."
      },
      {
        "id": "B",
        "text": "Decline that role, explain that a BCaBA's required supervision comes from a qualified BCBA supervisor, and help the agency find proper coverage",
        "isCorrect": true,
        "explanation": "Required BCaBA supervision must come from a qualified BCBA supervisor."
      },
      {
        "id": "C",
        "text": "Sign the documentation but let the new BCaBA work unsupervised",
        "isCorrect": false,
        "explanation": "Signing for supervision that did not occur is falsification."
      },
      {
        "id": "D",
        "text": "Accept for a few months until staffing improves",
        "isCorrect": false,
        "explanation": "Temporary scope violations are still violations."
      }
    ],
    "correctAnswerId": "B",
    "answerExplanation": "A BCaBA cannot provide the required supervision for another BCaBA, however experienced she is or however short-staffed the agency may be. The honest response is to decline, explain why, and help arrange qualified BCBA coverage.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Scope - supervising BCaBAs. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Scope - supervising BCaBAs",
    "keywords": [
      "I — Supervisory Relationships",
      "Scope - supervising BCaBAs",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Scope - supervising BCaBAs"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-027",
    "certification": "BCaBA",
    "question": "What systemic change should the BCaBA make and report to the BCBA?",
    "scenarioText": "Supervision meetings rely on RBT self-reports, which describe smooth sessions. A rare observation reveals skipped programs, long phone use, and data recorded from memory at day's end.",
    "questionType": "scenario_based",
    "difficulty": "hard",
    "options": [
      {
        "id": "A",
        "text": "Build regular direct observation into supervision for all RBTs, address this RBT's performance directly, and check how widespread the problem is",
        "isCorrect": true,
        "explanation": "Routine observation plus direct follow-up fixes the system and the case."
      },
      {
        "id": "B",
        "text": "Add a second self-report form for detail",
        "isCorrect": false,
        "explanation": "More self-report does not fix self-report's limits."
      },
      {
        "id": "C",
        "text": "Observe only this RBT forever and leave the system unchanged",
        "isCorrect": false,
        "explanation": "Singling out one RBT leaves the blind spot in place for everyone else."
      },
      {
        "id": "D",
        "text": "Trust self-reports more, since observation clearly caught an unusual day",
        "isCorrect": false,
        "explanation": "The observation exposed what self-report had been hiding."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "A supervision system built on self-report cannot see skipped programs or invented end-of-day data. Regular direct observation for everyone, plus direct handling of this RBT's performance, addresses both the individual problem and the system that allowed it.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Self-report versus observation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Self-report versus observation",
    "keywords": [
      "I — Supervisory Relationships",
      "Self-report versus observation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Self-report versus observation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-028",
    "certification": "BCaBA",
    "question": "What is the most appropriate supervisory response?",
    "scenarioText": "A reliable RBT has become tearful, is calling out often, and says she dreads sessions with a client whose aggression has increased. Her fidelity is starting to slip.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "Increase her hours with that client so she habituates",
        "isCorrect": false,
        "explanation": "More exposure without support is likely to worsen burnout and risk."
      },
      {
        "id": "B",
        "text": "Document her as unfit and end supervision without discussion",
        "isCorrect": false,
        "explanation": "Labeling without support or discussion is unfair and unhelpful."
      },
      {
        "id": "C",
        "text": "Listen, review safety and workload with the BCBA, adjust supports or assignment as needed, and monitor both her well-being and fidelity",
        "isCorrect": true,
        "explanation": "Support, safety review, and workload changes address causes."
      },
      {
        "id": "D",
        "text": "Tell her professionals do not get emotional about clients",
        "isCorrect": false,
        "explanation": "Dismissing distress drives problems underground."
      }
    ],
    "correctAnswerId": "C",
    "answerExplanation": "Distress and slipping fidelity around escalating aggression signal a support and safety problem, not a character flaw. The BCaBA should listen, involve the BCBA in reviewing safety and workload, and adjust supports while monitoring performance.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Supervisee support and burnout. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Supervisee support and burnout",
    "keywords": [
      "I — Supervisory Relationships",
      "Supervisee support and burnout",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Supervisee support and burnout"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-029",
    "certification": "BCaBA",
    "question": "How should the BCaBA understand this arrangement?",
    "scenarioText": "A BCBA asks a BCaBA to provide day-to-day supervision for two RBTs on a case, including observations and feedback, while the BCBA retains clinical responsibility and reviews the case regularly.",
    "questionType": "scenario_based",
    "difficulty": "medium",
    "options": [
      {
        "id": "A",
        "text": "She now holds independent clinical responsibility for the case",
        "isCorrect": false,
        "explanation": "Clinical responsibility remains with the BCBA."
      },
      {
        "id": "B",
        "text": "She may also begin supervising another BCaBA on the team",
        "isCorrect": false,
        "explanation": "Supervising other BCaBAs is not part of the assistant role."
      },
      {
        "id": "C",
        "text": "It is not allowed under any circumstances",
        "isCorrect": false,
        "explanation": "Delegated RBT supervision under BCBA oversight is within the role."
      },
      {
        "id": "D",
        "text": "She may supervise the RBTs as delegated, within her competence and under the BCBA's oversight",
        "isCorrect": true,
        "explanation": "This states the delegated, overseen nature of the role accurately."
      }
    ],
    "correctAnswerId": "D",
    "answerExplanation": "A BCaBA can supervise RBTs when the BCBA delegates that work and keeps oversight and clinical responsibility. That delegation does not make the BCaBA independently responsible for the case or qualified to supervise other BCaBAs.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Supervising RBTs as delegated. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Supervising RBTs as delegated",
    "keywords": [
      "I — Supervisory Relationships",
      "Supervising RBTs as delegated",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Supervising RBTs as delegated"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  },
  {
    "id": "bcaba-i-030",
    "certification": "BCaBA",
    "question": "Which record best documents a supervision contact with an RBT?",
    "questionType": "multiple_choice",
    "difficulty": "easy",
    "options": [
      {
        "id": "A",
        "text": "A dated record of who was present, what was observed, feedback given, and follow-up actions",
        "isCorrect": true,
        "explanation": "Date, participants, observation, feedback, and follow-up make supervision accountable."
      },
      {
        "id": "B",
        "text": "A calendar entry that says 'supervision'",
        "isCorrect": false,
        "explanation": "A calendar label shows no content or outcomes."
      },
      {
        "id": "C",
        "text": "A note written months later from general impressions",
        "isCorrect": false,
        "explanation": "Delayed impressions are inaccurate and unverifiable."
      },
      {
        "id": "D",
        "text": "The RBT's memory of what was discussed",
        "isCorrect": false,
        "explanation": "Memory is not a retrievable professional record."
      }
    ],
    "correctAnswerId": "A",
    "answerExplanation": "Supervision documentation should let anyone see when it happened, what was observed, what feedback was given, and what happens next. Calendar labels and reconstructed impressions cannot support accountability or follow-up.",
    "clinicalExplanation": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships: Supervision documentation. BCaBAs practice under BCBA supervision, so clinical decisions beyond the approved plan go to the supervising BCBA.",
    "references": "BACB BCaBA 6th Edition TCO Domain I — Supervisory Relationships",
    "category": "I — Supervisory Relationships",
    "subCategory": "Supervision documentation",
    "keywords": [
      "I — Supervisory Relationships",
      "Supervision documentation",
      "BCaBA"
    ],
    "taskListVersion": "6th_edition",
    "estimatedTimeSeconds": 82,
    "tags": [
      "BCaBA",
      "Domain I",
      "Supervision documentation"
    ],
    "status": "published",
    "isPremium": false,
    "isFeatured": false,
    "version": 1,
    "createdBy": "editorial_team",
    "updatedBy": "editorial_team",
    "createdAt": "2026-12-20",
    "updatedAt": "2026-12-20"
  }
];
