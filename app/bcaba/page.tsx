import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { constructMetadata } from '@/utils/seo';
import { BCABA_TASK_LIST, BCABA_SCORED_QUESTIONS, BCABA_PILOT_QUESTIONS } from '@/lib/bcaba-task-list';
import {
  Sparkles,
  BookOpen,
  Brain,
  ArrowRight,
  Clock,
  Database,
  ShieldCheck,
} from 'lucide-react';

export const metadata = constructMetadata({
  title: 'BCaBA Practice Exam & Questions (6th Edition) | RBT Practice AI',
  description:
    'Free BCaBA exam prep built on the official BACB 6th Edition blueprint: 300 original practice questions across all 9 domains and a full-length 175-question, 4-hour mock exam with rationales.',
  path: '/bcaba',
  keywords: [
    'bcaba practice exam',
    'bcaba exam prep',
    'bcaba practice questions',
    'bcaba mock exam',
    'bcaba test content outline 6th edition',
    'assistant behavior analyst exam',
  ],
});

export default function BCaBAHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'BCaBA Exam Preparation — Practice Questions and Mock Exam',
    description:
      'Original BCaBA practice questions and a blueprint-weighted mock exam aligned with the BACB 6th Edition Test Content Outline (9 domains, 150 scored + 25 pilot questions, 4 hours).',
    provider: { '@type': 'Organization', name: 'RBT Practice AI', url: 'https://www.rbtpracticeai.com' },
    url: 'https://www.rbtpracticeai.com/bcaba',
    isAccessibleForFree: true,
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-center space-x-2 flex-wrap gap-y-2">
          <Badge variant="blue" className="gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BACB® BCaBA 6th Edition Test Content Outline</span>
          </Badge>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black flex items-center space-x-1.5 border border-emerald-200">
            <Database className="w-3.5 h-3.5 text-emerald-600" />
            <span>300 Original BCaBA Practice Questions</span>
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-tight">
          BCaBA Exam Preparation Hub &amp; Practice Simulator
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Prepare for the Board Certified Assistant Behavior Analyst exam with questions written for
          assistant-analyst practice under BCBA supervision — weighted to the official blueprint, not
          relabelled RBT or BCBA items.
        </p>

        <div className="pt-2 flex justify-center space-x-3 flex-wrap gap-y-3">
          <Link href="/bcaba/mock-exam">
            <Button variant="primary" size="lg" className="gap-2 shadow-xl shadow-blue-500/25 px-8">
              <span>Start 175-Q Mock Exam</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/bcaba/questions">
            <Button variant="outline" size="lg" className="gap-2">
              <BookOpen className="w-5 h-5 text-[#2563EB]" />
              <span>Browse Questions</span>
            </Button>
          </Link>
          <Link href="/tutor?certification=BCaBA">
            <Button variant="outline" size="lg" className="gap-2">
              <Brain className="w-5 h-5 text-[#2563EB]" />
              <span>Ask Socrates AI</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Official Exam Format */}
      <Card glass className="p-8 shadow-xl border-white/90 space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A] flex items-center space-x-2">
          <Clock className="w-6 h-6 text-[#2563EB]" />
          <span>The Real BCaBA Exam Format</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[
            ['175', 'Questions total'],
            [`${BCABA_SCORED_QUESTIONS} + ${BCABA_PILOT_QUESTIONS}`, 'Scored + unscored pilot'],
            ['4 hours', 'Exam appointment'],
            ['9 domains', '90 tasks, 6th Edition TCO'],
          ].map(([big, small]) => (
            <div key={small} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-2xl font-black text-[#0F172A]">{big}</div>
              <div className="text-[11px] font-bold text-slate-500 mt-1">{small}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          The BACB reports a scaled score, so there's no official percentage you need to pass — any site
          quoting one is guessing. Our simulator uses an 80% practice target instead, and every exam
          length (20, 50, 100 or the full 175) keeps the official domain proportions below, so a short
          set still feels like the real blueprint. Exam facts come from the BACB's{' '}
          <a className="text-[#2563EB] font-semibold hover:underline" href="https://www.bacb.com/examination-information/" target="_blank" rel="noopener noreferrer">
            examination information
          </a>{' '}
          and the 6th Edition Test Content Outline.
        </p>
      </Card>

      {/* Domains Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">
          BCaBA 6th Edition Domains &amp; Scored Blueprint
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BCABA_TASK_LIST.map((d) => (
            <Card key={d.id} glass className="p-6 space-y-3 hover:border-blue-300 transition-all shadow-md">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-[#2563EB] font-bold text-xs">
                  Domain {d.id}
                </span>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  {d.weightPercentage}% of Scored Exam
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900">{d.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{d.description}</p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-extrabold text-[#2563EB]">
                    {d.questionCountApprox} scored on the real exam
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {(d.questionCountApprox || 0) * 2} practice questions here
                  </div>
                </div>

                <Link href={`/bcaba/questions?domain=${d.id}`} className="font-bold text-[#2563EB] hover:underline flex items-center space-x-1">
                  <span>View Questions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Scope & Honesty Note */}
      <Card glass className="p-8 shadow-xl border-white/90 space-y-3">
        <h2 className="text-lg font-bold text-[#0F172A] flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
          <span>Written for BCaBA Scope, Not Borrowed From Another Exam</span>
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          A BCaBA practices under a BCBA's supervision, and the scenarios here respect that line:
          assisting with functional analysis rather than running one alone, implementing and monitoring
          BCBA-approved plans, supervising RBTs as delegated, and escalating clinical decisions instead
          of making them independently. Ethics items follow the BACB Ethics Code for Behavior Analysts.
          Every question is original study material with a full rationale — none of them are official
          BACB exam questions, and this site isn't affiliated with or endorsed by the BACB.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/bcaba/mock-exam" className="text-xs font-bold text-[#2563EB] hover:underline">Full-length mock exam →</Link>
          <Link href="/bcaba/questions" className="text-xs font-bold text-[#2563EB] hover:underline">All 300 questions by domain →</Link>
          <Link href="/flashcards" className="text-xs font-bold text-[#2563EB] hover:underline">Flashcards →</Link>
          <Link href="/rbt" className="text-xs font-bold text-[#2563EB] hover:underline">Studying for the RBT instead? →</Link>
        </div>
      </Card>
    </div>
  );
}
