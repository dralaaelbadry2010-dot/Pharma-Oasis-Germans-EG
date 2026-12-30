import React from 'react';
import { Crown, ShieldCheck, CheckCircle2, X, Gift, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserSubscription } from '../types';
import { calculateTrialDaysRemaining } from '../utils/storage';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  userState: UserSubscription;
  onActivateSubscription: () => void;
}

/**
 * NOTE on this component's history: it previously collected a (fake) card
 * number / expiry / CVC, ran a timed fake "processing" step, and then
 * claimed "subscription activated" + "256-bit SSL encryption" — none of
 * which was true; nothing was actually charged or verified anywhere. That
 * is a real trust/compliance problem for an app used by healthcare
 * professionals, not a cosmetic placeholder, so it has been replaced with
 * an honest screen: it only continues the existing free trial and is
 * explicit that real billing is not live yet. Real payments need a
 * payment processor integration (RevenueCat for the mobile app stores,
 * Stripe for web) before any card should ever be collected here.
 */
export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  userState,
  onActivateSubscription
}) => {
  if (!isOpen) return null;

  const trialDays = calculateTrialDaysRemaining(userState.trialEndsDate);
  const alreadyActive = userState.status === 'active';

  const handleContinueTrial = () => {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    onActivateSubscription();
    setTimeout(onClose, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full overflow-hidden shadow-2xl text-right">
        <div className="bg-slate-50 p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">الاشتراك السريري المهني</h3>
              <p className="text-xs text-slate-500 font-medium">1 دولار أمريكي شهرياً - الشهر الأول مجاني</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {alreadyActive ? (
            <div className="py-6 text-center space-y-2.5">
              <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-bold text-slate-900">تجربتك المجانية مستمرة</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed font-medium">
                حسابك مفعّل بالفعل على التجربة المجانية. الدفع الفعلي لسه مش شغال في النسخة دي.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 flex items-start gap-2.5">
                <Gift className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
                <div className="text-xs text-blue-950 leading-relaxed font-medium">
                  <strong className="text-blue-900 block font-bold">تجربة مجانية بالكامل:</strong>
                  متبقي لك {trialDays} يوم من التجربة المجانية الحالية. الدفع الحقيقي بالبطاقة لسه مش مفعّل في هذه النسخة من التطبيق.
                </div>
              </div>

              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900 leading-relaxed font-medium">
                  نظام الدفع الحقيقي (عبر متاجر التطبيقات أو الموقع) قيد التجهيز حالياً. لن يتم خصم أي مبلغ من بطاقتك
                  في هذه المرحلة — هذه الشاشة لا تجمع أي بيانات بطاقة بنكية.
                </p>
              </div>

              <button
                onClick={handleContinueTrial}
                className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>متابعة التجربة المجانية</span>
              </button>

              <div className="text-center">
                <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                  لا يتم جمع أي بيانات دفع في هذه الشاشة
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
