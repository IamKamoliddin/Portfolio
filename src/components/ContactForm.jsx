import { useRef, useState } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';
import Button from './Button.jsx';
import { LIMITS, contactEndpoint, sendContact, validateContact } from '../lib/contactForm.js';

const empty = { name: '', email: '', subject: '', message: '' };

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', wide: true },
  { name: 'message', label: 'Message', wide: true, multiline: true },
];

const notices = {
  success: { Icon: CircleCheck, tone: 'text-accent', text: 'Message sent. Thank you, I’ll reply by email.' },
  error: {
    Icon: CircleAlert,
    tone: 'text-danger',
    text: 'Your message couldn’t be sent. Check your connection and try again. Your text is still here.',
  },
};

function Field({ field, value, error, onChange, onBlur }) {
  const { name, label, wide, multiline, type = 'text', autoComplete } = field;
  const Control = multiline ? 'textarea' : 'input';
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`contact-${name}`} className="mb-1.5 block text-[0.9375rem] font-medium">
        {label}
      </label>
      <Control
        id={`contact-${name}`}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required
        maxLength={LIMITS[name]}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `contact-${name}-error` : undefined}
        autoComplete={autoComplete}
        className={`field ${multiline ? 'min-h-36 resize-y' : ''}`}
        {...(multiline ? { rows: 5 } : { type })}
      />
      {error && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-[0.9375rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const trapRef = useRef(null);

  const onChange = ({ target: { name, value } }) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(next)[name] });
    if (status !== 'sending') setStatus('idle');
  };

  const onBlur = ({ target: { name, value } }) => {
    if (value) setErrors({ ...errors, [name]: validateContact(values)[name] });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus('idle');
      event.currentTarget.elements[firstInvalid.name].focus();
      return;
    }
    setStatus('sending');
    try {
      // Bots fill the hidden field; people never see it.
      if (!trapRef.current.value) await sendContact(contactEndpoint, values);
      setValues(empty);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const notice = notices[status];

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={onChange}
            onBlur={onBlur}
          />
        ))}
      </div>
      <input
        ref={trapRef}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <Button type="submit" aria-disabled={status === 'sending'} className="mt-6 w-full sm:w-auto">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </Button>
      <div role="status">
        {notice && (
          <p className={`mt-5 flex gap-3 font-medium ${notice.tone}`}>
            <notice.Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {notice.text}
          </p>
        )}
      </div>
    </form>
  );
}
