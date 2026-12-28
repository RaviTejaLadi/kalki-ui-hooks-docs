import type { HookData } from '@/types/HookData';

export const useSessionStorage: HookData = {
  name: 'useSessionStorage',
  path: 'use-session-storage',
  description:
    'useState synced to sessionStorage. Same API as useLocalStorage, but the value lasts only for the current tab session.',
  category: 'State Management',
  icon: '🗂️',
  code: `import { useSessionStorage } from 'kalki-ui-hooks';

function WizardDraft() {
  const [step, setStep] = useSessionStorage('wizard-step', 0);

  return (
    <div>
      <p>Step {step + 1}</p>
      <button onClick={() => setStep((n) => n + 1)}>Next</button>
    </div>
  );
}`,
  usage:
    'Use this instead of useLocalStorage when the data should die with the tab: drafts, wizard progress, one-off filters. Changing key dynamically reads the new key instead of overwriting it. The API is identical: JSON serialization, a useState-style setter, SSR-safe reads, and try/catch around storage access. Closing the tab or the browser clears sessionStorage; a refresh in the same tab keeps it.',
  examples: [
    {
      title: 'Tab-scoped counter',
      description: 'Survives refresh, not a new tab.',
      code: `const [count, setCount] = useSessionStorage('counter', 0);
setCount((n) => n + 1);`,
    },
    {
      title: 'Temporary form draft',
      description: 'Keep a draft while the user stays in this tab.',
      code: `const [draft, setDraft] = useSessionStorage('compose', '');
<textarea value={draft} onChange={(e) => setDraft(e.target.value)} />`,
    },
  ],
  api: {
    parameters: [
      { name: 'key', type: 'string', description: 'sessionStorage key.', required: true },
      {
        name: 'initialValue',
        type: 'T',
        description: 'Fallback when the key is missing or cannot be parsed.',
        required: true,
      },
    ],
    returns: [
      { name: 'value', type: 'T', description: 'Current value from state (initialized from sessionStorage).' },
      {
        name: 'setValue',
        type: 'React.Dispatch<React.SetStateAction<T>>',
        description: 'Update state and persist JSON to sessionStorage.',
      },
    ],
  },
  features: [
    'useState-compatible setter',
    'JSON serialize / deserialize',
    'Clears when the tab session ends',
    'SSR-safe',
  ],
  tags: ['sessionStorage', 'persistence', 'state', 'tab'],
};
