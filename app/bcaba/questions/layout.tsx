import { constructMetadata } from '@/utils/seo';

export const metadata = constructMetadata({
  title: 'BCaBA Practice Questions with Rationales | RBT Practice AI',
  description:
    'Browse 300 original BCaBA practice questions across all 9 domains of the BACB 6th Edition Test Content Outline, each with a full rationale. Free, no paywall.',
  path: '/bcaba/questions',
  keywords: [
    'bcaba practice questions',
    'bcaba exam questions',
    'bcaba practice test',
    'bcaba questions and answers',
    'bacb bcaba 6th edition',
  ],
});

export default function BCaBAQuestionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
