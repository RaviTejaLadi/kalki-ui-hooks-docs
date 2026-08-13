import type { HookData } from '@/types/HookData';

export const useToggle: HookData = {
  name: 'useToggle',
  path: 'use-toggle',
  description:
    'Boolean state with toggle, setTrue, setFalse, and setValue. A small wrapper around useState for flags, dialogs, and switches.',
  category: 'State Management',
  icon: '🔀',
  code: `import { useToggle } from 'kalki-ui-hooks';

function Panel() {
  const { value: open, toggle, setTrue, setFalse } = useToggle(false);

  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue}>Open</button>
      <button onClick={setFalse}>Close</button>
      {open && <div>Content is visible</div>}
    </div>
  );
}`,
  usage:
    'useToggle starts at initialValue (default false) and returns the current boolean plus helpers. toggle() flips the value. setTrue() and setFalse() are clearer than setValue(true) when you are opening or closing UI. setValue writes an explicit boolean. Rename value when you destructure so the flag reads naturally (open, enabled, dark).',
  examples: [
    {
      title: 'Modal or drawer',
      description: 'Open from one control and close from another.',
      code: `const { value: open, setTrue: openModal, setFalse: closeModal } = useToggle();

<button onClick={openModal}>Open</button>
{open && <Dialog onClose={closeModal} />}`,
    },
    {
      title: 'Feature switch',
      description: 'Flip a boolean with a single handler.',
      code: `const { value: enabled, toggle } = useToggle(true);
<button onClick={toggle}>{enabled ? 'On' : 'Off'}</button>`,
    },
    {
      title: 'Set an explicit value',
      description: 'Drive the flag from a checkbox or parent.',
      code: `const { value, setValue } = useToggle(false);
<input type="checkbox" checked={value} onChange={(e) => setValue(e.target.checked)} />`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'initialValue',
        type: 'boolean',
        description: 'Initial boolean state.',
        required: false,
        default: 'false',
      },
    ],
    returns: [
      { name: 'value', type: 'boolean', description: 'Current boolean value.' },
      { name: 'toggle', type: '() => void', description: 'Flip the boolean.' },
      { name: 'setTrue', type: '() => void', description: 'Set the value to true.' },
      { name: 'setFalse', type: '() => void', description: 'Set the value to false.' },
      { name: 'setValue', type: '(value: boolean) => void', description: 'Set an explicit boolean.' },
    ],
  },
  features: [
    'toggle, setTrue, and setFalse',
    'Optional initial value',
    'Stable callback identities',
  ],
  tags: ['toggle', 'boolean', 'state', 'switch'],
};
