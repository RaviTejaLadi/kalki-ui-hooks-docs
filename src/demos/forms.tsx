import { Button, Text } from 'kalki-ui';
import { useClipboard, useForm, useFormValidation, useInput } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, demoInputClassName } from './ui';

export function UseFormDemo() {
  const { values, handleChange, handleSubmit, isSubmitting, reset } = useForm({ email: '' }, async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
  });

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        handleSubmit(event);
      }}
    >
      <input
        className={demoInputClassName}
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="email@example.com"
      />
      <DemoRow>
        <Button size="sm" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Submit'}
        </Button>
        <Button size="sm" type="button" variant="outline" onClick={reset}>
          Reset
        </Button>
      </DemoRow>
    </form>
  );
}

export function UseInputDemo() {
  const { bind, reset, value } = useInput('');

  return (
    <DemoStack>
      <input className={demoInputClassName} {...bind} placeholder="Spread bind onto the input" />
      <DemoValue label="value" value={value || '—'} />
      <Button size="sm" variant="outline" onClick={reset}>
        Reset
      </Button>
    </DemoStack>
  );
}

export function UseFormValidationDemo() {
  const { values, handleChange } = useForm({ email: '' });
  const { errors, isValid, validateForm, clearErrors } = useFormValidation(values, (vals) => ({
    email: String(vals.email).includes('@') ? undefined : 'Enter a valid email',
  }));

  return (
    <DemoStack>
      <input
        className={demoInputClassName}
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="email@example.com"
      />
      {errors.email ? (
        <Text variant="danger" size="sm">
          {errors.email}
        </Text>
      ) : null}
      <DemoValue label="isValid" value={isValid ? 'true' : 'false'} />
      <DemoRow>
        <Button size="sm" onClick={() => validateForm()}>
          Validate
        </Button>
        <Button size="sm" variant="outline" onClick={clearErrors}>
          Clear errors
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseClipboardDemo() {
  const { copy, copied, error } = useClipboard();
  const sample = 'https://kalki-ui.vercel.app/';

  return (
    <DemoStack>
      <DemoValue label="text" value={sample} />
      <Button size="sm" onClick={() => void copy(sample)}>
        {copied ? 'Copied' : 'Copy'}
      </Button>
      {error ? <DemoHint>{error.message}</DemoHint> : null}
    </DemoStack>
  );
}
