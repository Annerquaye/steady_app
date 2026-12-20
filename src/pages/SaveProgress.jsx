import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FeatureList from '@/components/onboarding/FeatureList';
import { FEATURE_INFO, PLAN_NAMES } from '@/lib/planAccess';

const INCLUDED = [
  { label: 'Streak tracking', hint: 'See how many days you have gone' },
  { label: 'Daily check-ins', hint: 'Log how you are doing each day' },
  { label: 'Journal', hint: 'Write down what you are feeling' },
  { label: 'Progress dashboard', hint: 'Your recovery progress in one place' },
];

const WITH_A_PLAN = Object.values(FEATURE_INFO).map(({ label, minPlan }) => ({
  label,
  hint: `Included in ${PLAN_NAMES[minPlan]}`,
}));

export default function SaveProgress() {
  return (
    <div
      className="min-h-screen bg-background max-w-lg mx-auto px-5 py-8 flex flex-col gap-5"
      style={{ paddingTop: 'max(2rem, env(safe-area-inset-top, 0px))' }}
    >
      <div className="text-center">
        <div className="text-5xl mb-3">🎯</div>
        <h1 className="text-2xl font-heading font-bold mb-1">Your recovery profile is ready</h1>
        <p className="text-sm text-muted-foreground">
          Create an account to save your answers and see your progress.
        </p>
      </div>

      <FeatureList title="Available without a subscription" items={INCLUDED} />
      <FeatureList title="Unlock with a plan" items={WITH_A_PLAN} locked />

      <div className="space-y-3 pt-2">
        <Button asChild size="lg" className="w-full gap-2">
          <Link to="/register"><UserPlus className="w-4 h-4" /> Create account</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full">
          <Link to="/login">I already have an account</Link>
        </Button>
        <Link
          to="/pricing"
          className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          Compare plans <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
