import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import { loadCourses } from '@/utils/courses.js';
import { submitInquiry } from '@/services/inquiries.js';
import { useEffect, useRef, useState } from 'react';
import { siteText, withExtras } from '@/context/content.js';
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^[6-9]\d{9}$/;
export const PROGRAMME_KEYWORDS = siteText('programme/LeadForm', 'PROGRAMME_KEYWORDS');
export const EMPTY_LEAD = {
  name: '',
  phone: '',
  email: '',
};
export const LeadForm = ({
  variant = 'contact',
  formId = 'enquiry',
  submitLabel = 'Send Enquiry',
  programme,
  sourceNote = 'landing page',
}) => {
  const [form, setForm] = useState(EMPTY_LEAD);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const ref = useRef('');
  const ref2 = useRef(false);
  const ref3 = useRef(null);
  useEffect(() => {
    let D = true;
    loadCourses()
      .then(($) => {
        if (!D || !Array.isArray($)) return;
        const M = (PROGRAMME_KEYWORDS[programme?.id] || [])
          .map((item) => $.find((item2) => (item2.course_name || '').toLowerCase().includes(item)))
          .find(Boolean);
        if (M?._id) {
          ref.current = M._id;
        }
      })
      .catch(() => {});
    return () => {
      D = false;
    };
  }, [programme?.id]);
  useEffect(() => () => clearTimeout(ref3.current), []);
  const T = programme
    ? `${programme.title}, ${programme.city}, ${programme.dates}`
    : siteText('programme/LeadForm', 'aesthetic_institute_of_india_course');
  const S = (D) => {
    const $ = {};
    if (D.name.trim().length < 2) {
      $.name = 'Please enter your full name.';
    }
    PHONE_PATTERN.test(D.phone.replace(/\D/g, '')) || ($.phone = 'Enter a valid 10-digit Indian mobile number.');
    EMAIL_PATTERN.test(D.email.trim()) || ($.email = 'Enter a valid email address.');
    return $;
  };
  const A = (event) => {
    const { name, value } = event.target;
    const M = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setForm((P) => ({
      ...P,
      [name]: M,
    }));
    if (errors[name]) {
      setErrors((P) => ({
        ...P,
        [name]: undefined,
      }));
    }
    if (status === 'error') {
      setStatus('idle');
    }
  };
  const E = async (event) => {
    if ((event.preventDefault(), ref2.current)) return;
    const $ = S(form);
    if (Object.keys($).length > 0) {
      setErrors($);
      document.getElementById(`${formId}-${Object.keys($)[0]}`)?.focus();
      return;
    }
    ref2.current = true;
    setStatus('loading');
    setServerError('');
    try {
      await submitInquiry({
        fullName: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        courseInterest: ref.current || T,
        message: `Call-back request from the ${T} landing page (${sourceNote}).`,
      });
      setStatus('success');
      setForm(EMPTY_LEAD);
      setErrors({});
      ref3.current = setTimeout(() => setStatus('idle'), 6e3);
    } catch (error) {
      setStatus('error');
      setServerError(error?.message || 'Network error. Please check your connection and try again.');
    } finally {
      ref2.current = false;
    }
  };
  const L = variant === 'hero';
  const I = 'block text-[0.64rem] font-extrabold uppercase tracking-[0.19em] text-[var(--theme-brown-soft)] mb-1.5';
  const te =
    'w-full rounded-[7px] border px-4 py-3 text-[0.92rem] bg-[var(--theme-surface-soft)] text-[var(--theme-text)] placeholder:text-[#b39aa2] transition-colors duration-200 focus:outline-none focus:bg-white focus:border-[var(--theme-primary-soft)] focus:ring-[3px] focus:ring-[var(--theme-primary)]/10';
  const G = withExtras(siteText('programme/LeadForm', 'G'), [{ type: 'text', inputMode: undefined }, { type: 'tel' }, { type: 'email' }]);
  return (
    <form onSubmit={E} noValidate aria-busy={status === 'loading'}>
      {G.map((item) => {
        const $ = !!errors[item.name];
        return (
          <div key={item.name} className="mb-4">
            <label htmlFor={`${formId}-${item.name}`} className={I}>
              {item.label}
            </label>
            <input
              id={`${formId}-${item.name}`}
              name={item.name}
              type={item.type}
              inputMode={item.inputMode}
              autoComplete={item.autoComplete}
              placeholder={item.placeholder}
              maxLength={item.maxLength}
              value={form[item.name]}
              onChange={A}
              aria-invalid={$}
              aria-describedby={$ ? `${formId}-${item.name}-error` : undefined}
              className={`${te} ${$ ? 'border-[#c4515c] bg-[#fff8f8]' : 'border-[var(--theme-border)]'}`}
            />
            {$ && (
              <span
                id={`${formId}-${item.name}-error`}
                className="mt-1.5 block text-[0.72rem] font-semibold text-[#a3222f]"
              >
                {errors[item.name]}
              </span>
            )}
          </div>
        );
      })}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[var(--theme-primary)] px-6 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_rgba(90,16,35,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--theme-primary-dark)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {status === 'loading' ? (
          <>
            <LoaderCircle size={15} className="animate-spin" aria-hidden />{siteText('programme/LeadForm', 'sending')}</>
        ) : (
          submitLabel
        )}
      </button>
      <div role={siteText('programme/LeadForm', 'status')} aria-live="polite">
        {status === 'success' && (
          <div className="mt-3.5 flex items-center gap-2.5 rounded-[7px] border border-[#cbe2d0] bg-[#f0f7f1] px-3.5 py-3 text-[0.8rem] font-semibold text-[#276b39]">
            <CircleCheck size={16} className="shrink-0" aria-hidden />
            <span>{siteText('programme/LeadForm', 'thank_you_our_academic_advisor')}</span>
          </div>
        )}
        {status === 'error' && (
          <div className="mt-3.5 flex items-center gap-2.5 rounded-[7px] border border-[#f0ccd0] bg-[#fdf1f2] px-3.5 py-3 text-[0.8rem] font-semibold text-[#a3222f]">
            <CircleAlert size={16} className="shrink-0" aria-hidden />
            <span>{serverError}</span>
          </div>
        )}
      </div>
      <p className="mt-3.5 text-center text-[0.71rem] leading-relaxed text-[var(--theme-brown-soft)]">
        {L ? (
          <>{siteText('programme/LeadForm', 'open_to')}{' '}
            <strong className="text-[var(--theme-primary)]">{siteText('programme/LeadForm', 'doctors_dentists_nurses_and_medical')}</strong>{siteText('programme/LeadForm', 'we_never_share_your_details')}</>
        ) : (
          <>{siteText('programme/LeadForm', 'sent_to_the_same_enquiry')}{' '}
            <strong className="text-[var(--theme-primary)]">{siteText('programme/LeadForm', 'aestheticinstituteindia_com')}</strong>.
          </>
        )}
      </p>
    </form>
  );
};
