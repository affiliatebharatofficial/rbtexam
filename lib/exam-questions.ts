import { Question } from '@/types/exam';
import { MasterQuestion } from '@/types/master-question';
import { CertificationLevel } from '@/types/certification';
import { BACBDomainId } from '@/types/bacb';

/**
 * Client-safe exam question helpers.
 *
 * This module intentionally does NOT import the master/seed question bank:
 * correct answers must never be bundled into the browser. Questions come
 * from /api/questions (answers stripped) and grading/reveal happens via
 * /api/questions/grade.
 */

export function convertMasterQuestionsToExamQuestions(
  masterQuestions: MasterQuestion[],
  targetCertification: CertificationLevel = 'RBT'
): Question[] {
  const eligible = masterQuestions.filter((mq) => {
    // Only published or featured questions
    const isStatusEligible = !mq.status || mq.status === 'published' || mq.status === 'featured';
    if (!isStatusEligible) return false;

    // Strict certification filter if certification is assigned
    if (mq.certification && mq.certification !== targetCertification) {
      return false;
    }

    if (targetCertification === 'RBT') {
      return (
        !mq.taskListVersion ||
        mq.taskListVersion === '3rd_edition' ||
        mq.taskListVersion.toLowerCase().includes('3rd')
      );
    }

    if (targetCertification === 'BCBA') {
      return (
        mq.certification === 'BCBA' ||
        mq.taskListVersion === '6th_edition' ||
        mq.taskListVersion?.toLowerCase().includes('6th')
      );
    }

    return true;
  });

  const rbtCategoryMap: Record<string, BACBDomainId> = {
    'Data Collection and Graphing': 'A',
    'Behavior Assessment': 'B',
    'Behavior Acquisition': 'C',
    'Behavior Reduction': 'D',
    'Documentation and Reporting': 'E',
    'Ethics': 'F',
    'Measurement': 'A',
    'Data Collection': 'A',
    'Assessment': 'B',
    'Preference Assessment': 'B',
    'ABC Data': 'B',
    'Skill Acquisition': 'C',
    'Prompting': 'C',
    'Chaining': 'C',
    'Token Economy': 'C',
    'Reinforcement': 'C',
    'Punishment': 'D',
    'Replacement Behaviors': 'D',
    'Behavior Intervention Plans': 'D',
    'Documentation': 'E',
    'Reporting': 'E',
    'Professional Conduct': 'F',
  };

  const bcbaCategoryMap: Record<string, string> = {
    'A — Behaviorism and Philosophical Foundations': 'A',
    'Philosophical Foundations': 'A',
    'Behaviorism and Philosophical Foundations': 'A',
    'B — Concepts and Principles': 'B',
    'Concepts and Principles': 'B',
    'Concepts & Principles': 'B',
    'C — Measurement, Data Display, and Interpretation': 'C',
    'Measurement, Data Display, and Interpretation': 'C',
    'Measurement & Data': 'C',
    'D — Experimental Design': 'D',
    'Experimental Design': 'D',
    'E — Ethics': 'E',
    'Ethics': 'E',
    'F — Behavior Assessment': 'F',
    'Behavior Assessment': 'F',
    'G — Behavior-Change Procedures': 'G',
    'Behavior-Change Procedures': 'G',
    'H — Selecting and Implementing Interventions': 'H',
    'Selecting and Implementing Interventions': 'H',
    'I — Personnel Supervision and Management': 'I',
    'Personnel Supervision and Management': 'I',
    'Supervision & Management': 'I',
  };

  return eligible.map((mq) => {
    let domainId = 'A';
    if (targetCertification === 'BCBA') {
      domainId = bcbaCategoryMap[mq.category] || (mq.category.startsWith('A') ? 'A' : mq.category.startsWith('B') ? 'B' : 'A');
    } else if (targetCertification === 'BCaBA') {
      // BCaBA categories are stored as "C — Measurement, ..." so the
      // leading letter is the official domain.
      const lead = (mq.category || '').trim().charAt(0).toUpperCase();
      domainId = 'ABCDEFGHI'.includes(lead) ? lead : 'A';
    } else {
      domainId = rbtCategoryMap[mq.category] || 'A';
    }

    // Correct answers are stripped from public API responses; this stays
    // empty until /api/questions/grade reveals it after an answer/submit.
    const validCorrectId = (['A', 'B', 'C', 'D'].includes(mq.correctAnswerId)
      ? mq.correctAnswerId
      : '') as Question['correctOptionId'];

    let cleanReference = mq.references || '';
    if (targetCertification === 'RBT') {
      cleanReference = (cleanReference || `BACB RBT 3rd Edition TCO Item ${domainId}-01`).trim();
      cleanReference = cleanReference
        .replace(/BACB\s*2nd\s*Edition\s*Task\s*List\s*Item/gi, 'BACB RBT 3rd Edition TCO Item')
        .replace(/BACB\s*Task\s*List\s*2nd\s*Edition\s*Item/gi, 'BACB RBT 3rd Edition TCO Item')
        .replace(/2nd\s*Edition/gi, '3rd Edition');

      if (!cleanReference.includes('3rd Edition')) {
        cleanReference = `BACB RBT 3rd Edition TCO Item ${cleanReference}`;
      }
    } else if (targetCertification === 'BCBA') {
      cleanReference = (cleanReference || `BACB 6th Edition BCBA TCO Item ${domainId}.1`).trim();
      if (!cleanReference.includes('6th Edition') && !cleanReference.includes('BCBA')) {
        cleanReference = `BACB 6th Edition BCBA TCO Item ${cleanReference}`;
      }
    } else {
      cleanReference = cleanReference || `BACB BCaBA 6th Edition TCO Domain ${domainId}`;
    }

    return {
      id: mq.id,
      taskItemId: cleanReference,
      domainId,
      scenarioText: mq.scenarioText || '',
      questionText: mq.question,
      options: (mq.options || []).map((o) => ({
        id: (['A', 'B', 'C', 'D'].includes(o.id) ? o.id : 'A') as 'A' | 'B' | 'C' | 'D',
        text: o.text,
        explanation: o.explanation || '',
      })),
      correctOptionId: validCorrectId,
      difficulty: mq.difficulty === 'easy' ? 'Easy' : mq.difficulty === 'hard' ? 'Hard' : 'Medium',
      bacbCitation: cleanReference,
      aiExplanationDetail: mq.clinicalExplanation || mq.answerExplanation || '',
      certification: targetCertification,
    };
  });
}

// Official BCaBA scored distribution (150 scored questions, 6th Edition
// TCO). Practice exams of any length keep these domain proportions.
const BCABA_BLUEPRINT: Record<string, number> = {
  A: 10, B: 18, C: 20, D: 10, E: 18, F: 17, G: 22, H: 20, I: 15,
};

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Randomizes and selects up to `count` questions from a supplied pool.
 * BCaBA exams across all domains follow the official scored blueprint
 * proportions (largest-remainder allocation, shortfalls filled from the
 * remaining pool). There is deliberately no built-in fallback bank on
 * the client.
 */
export function generateExamQuestions(
  count: number,
  targetDomain?: string,
  customQuestions?: Question[],
  certification: CertificationLevel = 'RBT'
): Question[] {
  const sourceBank = customQuestions && customQuestions.length > 0 ? customQuestions : [];
  const pool =
    targetDomain && targetDomain !== 'ALL'
      ? sourceBank.filter((q) => q.domainId === targetDomain)
      : sourceBank;

  if (certification !== 'BCaBA' || (targetDomain && targetDomain !== 'ALL')) {
    return shuffle(pool).slice(0, Math.min(count, pool.length));
  }

  const total = Math.min(count, pool.length);
  const blueprintTotal = Object.values(BCABA_BLUEPRINT).reduce((a, b) => a + b, 0);
  const domains = Object.keys(BCABA_BLUEPRINT);
  const exact = domains.map((d) => (BCABA_BLUEPRINT[d] / blueprintTotal) * total);
  const allocation = exact.map((n) => Math.floor(n));
  let remaining = total - allocation.reduce((a, b) => a + b, 0);
  const byRemainder = domains
    .map((d, i) => ({ i, r: exact[i] - allocation[i] }))
    .sort((a, b) => b.r - a.r);
  for (const { i } of byRemainder) {
    if (remaining <= 0) break;
    allocation[i]++;
    remaining--;
  }

  const selected: Question[] = [];
  const leftovers: Question[] = [];
  domains.forEach((d, i) => {
    const inDomain = shuffle(pool.filter((q) => q.domainId === d));
    selected.push(...inDomain.slice(0, allocation[i]));
    leftovers.push(...inDomain.slice(allocation[i]));
  });
  // A thin domain shouldn't shorten the exam: top up from what's left.
  if (selected.length < total) {
    selected.push(...shuffle(leftovers).slice(0, total - selected.length));
  }
  return shuffle(selected);
}
