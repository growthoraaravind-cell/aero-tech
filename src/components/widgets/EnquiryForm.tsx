import { useId, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { LuCircleCheck, LuLoader, LuSend, LuTriangleAlert } from 'react-icons/lu';
import { sendEnquiry } from '@/services/enquiry';
import type { SendResult } from '@/services/enquiry';
import type { EnquiryPayload } from '@/types';

type Status = 'idle' | 'loading' | 'success' | 'mailto' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;

const EMPTY: EnquiryPayload = { name: '', email: '', phone: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9\s-]{6,16}$/;

function validate(v: EnquiryPayload): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Enter a valid phone number (digits, optional +).';
  if (!v.message.trim()) e.message = 'Please describe your requirement.';
  else if (v.message.trim().length < 10) e.message = 'Please add a little more detail (10+ characters).';
  return e;
}

interface Props {
  compact?: boolean;
  onDone?: () => void;
}

/** Reused in the slide-in enquiry panel and on the Contact page. */
export function EnquiryForm({ compact = false, onDone }: Props) {
  const uid = useId();
  const [values, setValues] = useState<EnquiryPayload>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const set = (k: keyof EnquiryPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k as keyof Errors]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('loading');
    try {
      const result: SendResult = await sendEnquiry(values);
      setStatus(result === 'mailto' ? 'mailto' : 'success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success' || status === 'mailto') {
    return (
      <div className="form-done" role="status">
        <LuCircleCheck aria-hidden="true" />
        <h3>{status === 'success' ? 'Thank you, enquiry sent' : 'Almost there'}</h3>
        <p>
          {status === 'success'
            ? 'Our team will get back to you shortly.'
            : 'Your email app has opened with the message ready. Please press send there to complete your enquiry.'}
        </p>
        <button type="button" className="btn btn--secondary" onClick={() => { setStatus('idle'); onDone?.(); }}>
          <span className="btn__label">{onDone ? 'Close' : 'Send another enquiry'}</span>
        </button>
      </div>
    );
  }

  const field = (key: 'name' | 'email' | 'phone', label: string, type: string, auto: string) => (
    <div className="field">
      <label htmlFor={`${uid}-${key}`}>{label}</label>
      <input
        id={`${uid}-${key}`}
        name={key}
        type={type}
        autoComplete={auto}
        value={values[key]}
        onChange={set(key)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${uid}-${key}-err` : undefined}
        required
      />
      {errors[key] ? (
        <p className="field__err" id={`${uid}-${key}-err`}>
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form className={`enq-form ${compact ? 'enq-form--compact' : ''}`} onSubmit={submit} noValidate>
      {field('name', 'Name', 'text', 'name')}
      {field('email', 'Email', 'email', 'email')}
      {field('phone', 'Phone', 'tel', 'tel')}
      <div className="field">
        <label htmlFor={`${uid}-message`}>Description</label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={compact ? 4 : 6}
          value={values.message}
          onChange={set('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          required
        />
        {errors.message ? (
          <p className="field__err" id={`${uid}-message-err`}>
            {errors.message}
          </p>
        ) : null}
      </div>
      {/* honeypot: hidden from people, bots fill it */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>
      {status === 'error' ? (
        <p className="form-error" role="alert">
          <LuTriangleAlert aria-hidden="true" /> Sorry, we could not send your enquiry. Please try again or call us.
        </p>
      ) : null}
      <button type="submit" className="btn btn--primary btn--block" disabled={status === 'loading'} data-cursor="link">
        <span className="btn__label">{status === 'loading' ? 'Sending…' : 'Submit enquiry'}</span>
        <span className="btn__icon" aria-hidden="true">
          {status === 'loading' ? <LuLoader className="spin" /> : <LuSend />}
        </span>
      </button>
    </form>
  );
}
