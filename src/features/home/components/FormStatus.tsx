import { AnimatePresence, LazyMotion, m } from 'motion/react';
import { fadeUp } from '@/shared/animations/presets';
import { CheckIcon } from '@/shared/components/icons';

const loadFeatures = () =>
  import('@/shared/animations/motionFeatures').then((module) => module.default);

interface FormStatusProps {
  status: 'idle' | 'sending' | 'sent' | 'error';
  success: string;
  error: string;
}

export default function FormStatus({ status, success, error }: FormStatusProps) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <m.span
            key="sent"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="text-fg inline-flex items-center gap-2"
          >
            <CheckIcon size={18} className="text-accent-text" />
            {success}
          </m.span>
        ) : null}
        {status === 'error' ? (
          <m.span
            key="error"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="text-red-600 dark:text-red-400"
          >
            {error}
          </m.span>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
