import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(e => e.status === 401 ? null : Promise.reject(e));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
    const { subscription_id } = await req.json().catch(() => ({}));
    if (!subscription_id) return Response.json({ error: 'Subscription required' }, { status: 400 });
    const sub = await base44.asServiceRole.entities.Subscription.get(subscription_id).catch(e => e.status === 404 ? null : Promise.reject(e));
    if (!sub) return Response.json({ error: 'Subscription not found' }, { status: 404 });
    if (sub.email !== 'support@urecorva.com' || sub.description !== 'Complimentary support Elite access' || sub.stripe_subscription_id || sub.plan !== 'elite') return Response.json({ error: 'Not a support access grant' }, { status: 400 });
    if (sub.status !== 'active') return Response.json({ status: sub.status, changed: false });
    if (!sub.current_period_end || new Date(sub.current_period_end).getTime() > Date.now()) return Response.json({ status: sub.status, changed: false, expires: sub.current_period_end });
    await base44.asServiceRole.entities.Subscription.update(sub.id, { status: 'canceled' });
    return Response.json({ status: 'canceled', changed: true });
  } catch (error) {
    console.error('expireSupportElite:', error.message);
    return Response.json({ error: 'Unable to expire support access' }, { status: 500 });
  }
}