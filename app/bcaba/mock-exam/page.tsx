import React from 'react';
import { constructMetadata } from '@/utils/seo';
import { ExamExperience } from '@/app/exam/page';

export const metadata = constructMetadata({
  title: '175-Question BCaBA Mock Exam | RBT Practice AI',
  description:
    'Take a timed, full-length 175-question BCaBA mock exam in 4 hours, weighted to the official BACB 6th Edition blueprint (150 scored + 25 pilot). Shorter 20, 50 and 100-question sets included.',
  path: '/bcaba/mock-exam',
  keywords: [
    'bcaba mock exam',
    'bcaba practice exam',
    'bcaba mock test free',
    'bcaba exam simulator',
    'bcaba 175 questions',
  ],
});

export default function BCaBAMockExamPage() {
  return (
    <>
      <h1 className="sr-only">175-Question Full-Length BCaBA Mock Exam Simulator</h1>
      <ExamExperience initialCertification="BCaBA" />
    </>
  );
}
