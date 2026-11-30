import { base44 } from '@/api/base44Client';

export async function isSupportReviewAccount(user) {
  if (!user?.email) return false;
  const grants = await base44.entities.Subscription.filter({ email: user.email, description: 'Complimentary support Elite access' }, '-created_date', 1);
  return grants.length > 0;
}

export async function loadDashboardProfiles() {
  const user = await base44.auth.me();
  if (!(await isSupportReviewAccount(user))) return base44.entities.UserProfile.list();
  const profiles = await base44.entities.UserProfile.filter({ created_by_id: user.id }, '-created_date', 1);
  if (profiles.length) return profiles;
  const profile = await base44.entities.UserProfile.create({
    onboarding_complete: true,
    target_habit: 'Another habit',
    streak_start_date: new Date().toISOString(),
    triggers: [], vulnerable_times: [], goals: [],
    total_urges_resisted: 0, total_relapses: 0,
    privacy_level: 'minimal',
  });
  return [profile];
}

export async function loadOwnDashboardRecords(entity, limit) {
  const user = await base44.auth.me();
  return base44.entities[entity].filter({ created_by_id: user.id }, '-created_date', limit);
}