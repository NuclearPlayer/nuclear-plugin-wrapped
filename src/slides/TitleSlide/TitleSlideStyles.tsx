import type { FC } from 'react';

const KEYFRAMES = `
@keyframes wrapped-stamp {
  0% { opacity: 0; transform: scale(1.4); text-shadow: 0 0 0 var(--primary); }
  55% { opacity: 1; transform: scale(0.94); text-shadow: 2px 2px 0 var(--primary); }
  100% { opacity: 1; transform: scale(1); text-shadow: 8px 8px 0 var(--primary); }
}
@keyframes wrapped-rise {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
.wrapped-stamp { animation: wrapped-stamp 420ms cubic-bezier(0.3, 0.7, 0.2, 1) both; }
.wrapped-rise { animation: wrapped-rise 500ms ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .wrapped-stamp, .wrapped-rise { animation-duration: 1ms; animation-delay: 0ms !important; }
}
`;

export const TitleSlideStyles: FC = () => <style>{KEYFRAMES}</style>;
