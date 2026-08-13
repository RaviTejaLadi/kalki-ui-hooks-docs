import type { HookData } from '@/types/HookData';

export const formsHooks: HookData[] = [
  {
    name: 'useForm',
    path: 'use-form',
    description:
      'Manage form values, touched fields, errors, and submission. Includes native change/blur handlers and an async-aware submit.',
    category: 'Forms',
    icon: '📝',
    code: `import { useForm } from 'kalki-ui-hooks';

function LoginForm() {
  const { values, handleChange, handleBlur, handleSubmit, isSubmitting, reset } = useForm(
    { email: '', password: '' },
    async (formValues) => {
      await login(formValues);
    }
  );

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <button type="submit" disabled={isSubmitting}>
        Sign in
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}`,
    usage:
      'Pass initialValues and an optional onSubmit. handleChange reads the input name and updates that field; checkboxes use the checked boolean. handleBlur marks the field as touched. handleSubmit prevents default, sets isSubmitting, and awaits onSubmit(values). setFieldValue and setFieldError update a single field. reset() restores initial values and clears errors, touched, and submitting. Pair with useFormValidation for actual validation rules.',
    examples: [
      {
        title: 'Controlled inputs',
        description: 'Bind name, value, and onChange to native fields.',
        code: `const { values, handleChange, handleSubmit } = useForm(
  { email: '' },
  async ({ email }) => sendInvite(email)
);`,
      },
      {
        title: 'Programmatic field updates',
        description: 'Set a value without an input event.',
        code: `const { setFieldValue, setFieldError } = useForm({ coupon: '' });
setFieldValue('coupon', 'SAVE10');
setFieldError('coupon', 'Expired');`,
      },
      {
        title: 'Touched and errors',
        description: 'Show a message after the field is blurred.',
        code: `{touched.email && errors.email && <span>{errors.email}</span>}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'initialValues',
          type: 'T extends Record<string, unknown>',
          description: 'Starting field values.',
          required: true,
        },
        {
          name: 'onSubmit',
          type: '(values: T) => void | Promise<void>',
          description: 'Called with current values on submit.',
          required: false,
        },
      ],
      returns: [
        { name: 'values', type: 'T', description: 'Current field values.' },
        { name: 'errors', type: 'Partial<Record<keyof T, string>>', description: 'Field-level error messages.' },
        { name: 'touched', type: 'Partial<Record<keyof T, boolean>>', description: 'Fields that have been blurred.' },
        {
          name: 'handleChange',
          type: '(event: ChangeEvent<...>) => void',
          description: 'Change handler for native inputs.',
        },
        {
          name: 'handleBlur',
          type: '(event: FocusEvent<...>) => void',
          description: 'Blur handler that marks a field as touched.',
        },
        {
          name: 'handleSubmit',
          type: '(event?: FormEvent) => void',
          description: 'Submit handler that runs onSubmit.',
        },
        { name: 'setFieldValue', type: '(name: K, value: T[K]) => void', description: 'Set a single field value.' },
        {
          name: 'setFieldError',
          type: '(name: keyof T, error: string) => void',
          description: 'Set a single field error.',
        },
        { name: 'reset', type: '() => void', description: 'Restore initial values and clear errors.' },
        { name: 'isSubmitting', type: 'boolean', description: 'True while onSubmit is pending.' },
      ],
    },
    features: [
      'Native input handlers',
      'Touched and error maps',
      'Async submit with isSubmitting',
      'Checkbox-aware change handling',
    ],
    tags: ['form', 'submit', 'inputs', 'touched'],
  },
  {
    name: 'useInput',
    path: 'use-input',
    description:
      'Manage a single input value with onChange, setValue, reset, and a bind object you can spread onto the field.',
    category: 'Forms',
    icon: '📥',
    code: `import { useInput } from 'kalki-ui-hooks';

function NameField() {
  const { bind, reset, value } = useInput('');

  return (
    <>
      <input {...bind} placeholder="Name" />
      <button type="button" onClick={reset}>
        Clear
      </button>
      <p>{value}</p>
    </>
  );
}`,
    usage:
      'useInput is the smallest form helper: one string, a native onChange, and reset back to initialValue (default ""). bind is `{ value, onChange }` so you can spread it onto input or textarea. Use setValue when you need to write from a button or effect instead of typing.',
    examples: [
      {
        title: 'Spread bind onto an input',
        description: 'No need to wire value and onChange separately.',
        code: `const { bind, reset } = useInput('');
<input {...bind} placeholder="Name" />`,
      },
      {
        title: 'Set the value directly',
        description: 'Fill from a suggestion or API result.',
        code: `const { setValue } = useInput('');
<button onClick={() => setValue('Ada')}>Use Ada</button>`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'initialValue',
          type: 'string',
          description: 'Starting value.',
          required: false,
          default: '""',
        },
      ],
      returns: [
        { name: 'value', type: 'string', description: 'Current input value.' },
        {
          name: 'onChange',
          type: '(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void',
          description: 'Native change handler.',
        },
        { name: 'setValue', type: '(value: string) => void', description: 'Set the value directly.' },
        { name: 'reset', type: '() => void', description: 'Restore the initial value.' },
        { name: 'bind', type: '{ value: string; onChange: ... }', description: 'Props you can spread onto an input.' },
      ],
    },
    features: ['Spread-ready bind object', 'reset to the initial value', 'Works with input and textarea'],
    tags: ['input', 'bind', 'controlled', 'form'],
  },
  {
    name: 'useFormValidation',
    path: 'use-form-validation',
    description:
      'Run a validator against form values and track field errors. Returns isValid, validateForm, and clearErrors.',
    category: 'Forms',
    icon: '✅',
    code: `import { useForm, useFormValidation } from 'kalki-ui-hooks';

function EmailForm() {
  const { values, handleChange } = useForm({ email: '' });
  const { errors, isValid, validateForm } = useFormValidation(values, (vals) => ({
    email: vals.email.includes('@') ? undefined : 'Enter a valid email',
  }));

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!validateForm()) return;
        send(values.email);
      }}
    >
      <input name="email" value={values.email} onChange={handleChange} />
      {errors.email && <span>{errors.email}</span>}
      <button type="submit">Continue</button>
    </form>
  );
}`,
    usage:
      'Pass the current values object and a validate function that returns a partial map of field → message. Empty or undefined messages are dropped. validateForm() writes errors into state and returns true when none remain. isValid reflects the last validation result (true until you run validateForm and get errors). clearErrors() wipes the map. Call validateForm in submit handlers; it does not run automatically on every keystroke.',
    examples: [
      {
        title: 'Validate on submit',
        description: 'Block submit when the validator returns messages.',
        code: `const { errors, validateForm } = useFormValidation(values, (vals) => ({
  email: vals.email.includes('@') ? undefined : 'Enter a valid email',
}));`,
      },
      {
        title: 'Multiple fields',
        description: 'Return a message per invalid field.',
        code: `useFormValidation(values, ({ password, confirm }) => ({
  password: password.length < 8 ? 'At least 8 characters' : undefined,
  confirm: confirm !== password ? 'Passwords must match' : undefined,
}));`,
      },
      {
        title: 'Clear after a successful save',
        description: 'Reset the error map when starting over.',
        code: `const { clearErrors } = useFormValidation(values, validate);
clearErrors();`,
      },
    ],
    api: {
      parameters: [
        { name: 'values', type: 'T', description: 'Current form values.', required: true },
        {
          name: 'validate',
          type: '(values: T) => Partial<Record<keyof T, string>>',
          description: 'Returns a map of field errors. Falsy messages are ignored.',
          required: true,
        },
      ],
      returns: [
        { name: 'errors', type: 'Partial<Record<keyof T, string>>', description: 'Current validation errors.' },
        { name: 'isValid', type: 'boolean', description: 'True when there are no errors in state.' },
        { name: 'validateForm', type: '() => boolean', description: 'Run validation; returns true when valid.' },
        { name: 'clearErrors', type: '() => void', description: 'Clear all errors.' },
      ],
    },
    features: [
      'Works with useForm values',
      'validateForm returns a boolean',
      'Falsy messages are ignored',
      'Manual, not on every keystroke',
    ],
    tags: ['validation', 'errors', 'form', 'isValid'],
  },
  {
    name: 'useClipboard',
    path: 'use-clipboard',
    description: 'Copy text with the Clipboard API and track a temporary copied flag plus any error.',
    category: 'Forms',
    icon: '📋',
    code: `import { useClipboard } from 'kalki-ui-hooks';

function CopyButton({ value }: { value: string }) {
  const { copy, copied, error } = useClipboard();

  return (
    <div>
      <button onClick={() => void copy(value)}>
        {copied ? 'Copied' : 'Copy'}
      </button>
      {error && <p>{error.message}</p>}
    </div>
  );
}`,
    usage:
      'copy(text) writes to navigator.clipboard, sets copied to true for timeout milliseconds (default 1500), and returns a boolean. If the Clipboard API is missing, it sets error and returns false. copied automatically returns to false after the timeout. Requires a secure context (HTTPS or localhost) in most browsers.',
    examples: [
      {
        title: 'Copy a share link',
        description: 'Toggle the button label after a successful copy.',
        code: `const { copy, copied } = useClipboard();
<button onClick={() => void copy(url)}>{copied ? 'Copied' : 'Copy link'}</button>`,
      },
      {
        title: 'Longer copied state',
        description: 'Keep the success flag for 3 seconds.',
        code: `const { copy, copied } = useClipboard(3000);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'timeout',
          type: 'number',
          description: 'How long copied stays true, in milliseconds.',
          required: false,
          default: '1500',
        },
      ],
      returns: [
        { name: 'copy', type: '(text: string) => Promise<boolean>', description: 'Copy text to the clipboard.' },
        { name: 'copied', type: 'boolean', description: 'True shortly after a successful copy.' },
        { name: 'error', type: 'Error | null', description: 'Last copy error.' },
      ],
    },
    features: ['Temporary copied flag', 'Error reporting', 'Configurable timeout', 'Promise<boolean> result'],
    tags: ['clipboard', 'copy', 'share', 'clipboard-api'],
  },
];
