import { API_URL } from '@/config';
import { CITIES, EMPTY_ENROLL_FORM, QUALIFICATIONS } from '@/data/courses.js';
import {
  CircleCheck,
  GraduationCap,
  LoaderCircle,
  Mail,
  MapPin,
  Navigation as NavigationIcon,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteText } from '@/context/content.js';
export const EnrollModal = ({ open, onClose }) => {
  const [form, setForm] = useState(EMPTY_ENROLL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const ref = useRef(null);
  const ref2 = useRef(null);
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => ref2.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  useEffect(() => {
    open ||
      setTimeout(() => {
        setForm(EMPTY_ENROLL_FORM);
        setErrors({});
        setStatus('idle');
      }, 300);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const j = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', j);
    return () => window.removeEventListener('keydown', j);
  }, [open, onClose]);
  const g = () => {
    const j = {};
    form.name.trim() || (j.name = 'Full name is required');
    if (form.email.trim()) {
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || (j.email = 'Enter a valid email address');
    } else {
      j.email = 'Email address is required';
    }
    if (form.phone.trim()) {
      /^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, '')) || (j.phone = 'Enter a valid 10-digit Indian mobile number');
    } else {
      j.phone = 'Phone number is required';
    }
    form.qualification || (j.qualification = 'Please select your qualification');
    form.address.trim() || (j.address = 'Address is required');
    form.location || (j.location = 'Please select your city / location');
    return j;
  };
  const v = (event) => {
    const { name, value } = event.target;
    setForm((S) => ({
      ...S,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((S) => ({
        ...S,
        [name]: undefined,
      }));
    }
  };
  const y = async (event) => {
    event.preventDefault();
    const C = g();
    if (Object.keys(C).length > 0) {
      setErrors(C);
      const T = Object.keys(C)[0];
      document.getElementById(`enroll-${T}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return;
    }
    setStatus('submitting');
    try {
      const T = API_URL;
      const response = await fetch(`${T}/enrollments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          qualification: form.qualification,
          city: form.location,
          address: form.address,
        }),
      });
      if (!response.ok) {
        const A = await response.json().catch(() => ({}));
        throw new Error(A.message || 'Failed to submit enrollment. Please try again.');
      }
      setStatus('success');
    } catch (error) {
      console.error('Enrollment submission error:', error);
      setErrors({
        submit: error.message,
      });
      setStatus('idle');
      alert(error.message || 'An error occurred while submitting. Please try again.');
    }
  };
  const w = (event) => {
    if (event.target === ref.current) {
      onClose();
    }
  };
  return open ? (
    <div
      ref={ref}
      onClick={w}
      className="fixed inset-0 z-999 flex items-center justify-center p-4"
      style={{
        background: 'rgba(30, 6, 14, 0.72)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        animation: 'enrollFadeIn 0.25s ease',
      }}
      aria-modal="true"
      role={siteText('enroll/EnrollModal', 'dialog')}
      aria-label={siteText('enroll/EnrollModal', 'enrollment_form')}
    >
      <style>{`
        @keyframes enrollFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes enrollSlideUp {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
        .enroll-modal-panel {
          animation: enrollSlideUp 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .enroll-field input,
        .enroll-field select,
        .enroll-field textarea {
          width: 100%;
          background: #fff;
          border: 1.5px solid var(--theme-border);
          border-radius: 10px;
          padding: 13px 16px 13px 44px;
          font-size: 0.875rem;
          color: var(--theme-text);
          font-family: inherit;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
        }
        .enroll-field textarea {
          padding-left: 44px;
          resize: none;
          min-height: 80px;
        }
        .enroll-field input:focus,
        .enroll-field select:focus,
        .enroll-field textarea:focus {
          border-color: var(--theme-primary);
          box-shadow: 0 0 0 3px rgba(90, 16, 35, 0.10);
        }
        .enroll-field.has-error input,
        .enroll-field.has-error select,
        .enroll-field.has-error textarea {
          border-color: #e53e3e;
          box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.10);
        }
        .enroll-field select option {
          color: var(--theme-text);
        }
        .enroll-modal-scroll::-webkit-scrollbar { width: 4px; }
        .enroll-modal-scroll::-webkit-scrollbar-track { background: transparent; }
        .enroll-modal-scroll::-webkit-scrollbar-thumb { background: var(--theme-border); border-radius: 10px; }
      `}</style>
      <div
        className="enroll-modal-panel relative w-full max-w-140 bg-white rounded-2xl shadow-[0_40px_80px_-12px_rgba(90,16,35,0.28)] overflow-hidden flex flex-col max-h-[92vh]"
        style={{
          border: '1px solid var(--theme-border)',
        }}
      >
        <div
          className="relative px-7 pt-8 pb-6 shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--theme-primary) 0%, var(--theme-primary-dark) 100%)',
          }}
        >
          <span
            className="absolute right-4 bottom-0 translate-y-1/3 font-serif italic select-none pointer-events-none"
            style={{
              fontSize: '6rem',
              color: 'rgba(255,255,255,0.06)',
              lineHeight: 1,
            }}
          >{siteText('enroll/EnrollModal', 'aii')}</span>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/15 transition-all duration-200"
            aria-label={siteText('enroll/EnrollModal', 'close_enrollment_form')}
          >
            <X size={20} strokeWidth={2.5} />
          </button>
          <p className="text-[10px] font-black tracking-[0.35em] uppercase text-white/60 mb-2">{siteText('enroll/EnrollModal', 'aesthetic_institute_of_india')}</p>
          <h2 className="text-2xl md:text-3xl font-extralight text-white leading-tight">{siteText('enroll/EnrollModal', 'begin_your')}{' '}
            <span
              className="font-serif italic"
              style={{
                color: 'rgba(255,220,230,0.95)',
              }}
            >{siteText('enroll/EnrollModal', 'aesthetic_journey')}</span>
          </h2>
          <p className="text-white/60 text-xs mt-2 font-medium">{siteText('enroll/EnrollModal', 'fill_in_your_details_and')}</p>
        </div>
        <div className="enroll-modal-scroll overflow-y-auto flex-1">
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-16 px-8 text-center gap-5">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
                style={{
                  background: 'var(--theme-surface)',
                }}
              >
                <CircleCheck
                  size={40}
                  style={{
                    color: 'var(--theme-primary)',
                  }}
                  strokeWidth={1.5}
                />
              </div>
              <h3
                className="text-2xl font-light"
                style={{
                  color: 'var(--theme-text)',
                }}
              >{siteText('enroll/EnrollModal', 'thank_you')}{' '}
                <span
                  className="font-serif italic"
                  style={{
                    color: 'var(--theme-primary)',
                  }}
                >
                  {form.name.split(' ')[0]}!
                </span>
              </h3>
              <p
                className="text-sm leading-relaxed max-w-xs"
                style={{
                  color: 'var(--theme-brown-soft)',
                }}
              >
                {siteText('enroll/EnrollModal', 'your_enrollment_inquiry_has_been')}{' '}
                <strong>{siteText('enroll/EnrollModal', '24_48_hours')}</strong>.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-8 py-3 rounded-full text-xs font-black tracking-[0.2em] uppercase text-white transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                style={{
                  background: 'var(--theme-primary)',
                }}
              >{siteText('enroll/EnrollModal', 'close')}</button>
            </div>
          ) : (
            <form onSubmit={y} noValidate className="px-7 py-6 space-y-4">
              <EnrollField id="enroll-name" label={siteText('enroll/EnrollModal', 'full_name')} error={errors.name} icon={<User size={16} />}>
                <input
                  ref={ref2}
                  id="enroll-name"
                  name="name"
                  type="text"
                  placeholder={siteText('enroll/EnrollModal', 'dr_mr_ms_your_name')}
                  value={form.name}
                  onChange={v}
                  autoComplete="name"
                />
              </EnrollField>
              <EnrollField id="enroll-email" label={siteText('enroll/EnrollModal', 'email_address')} error={errors.email} icon={<Mail size={16} />}>
                <input
                  id="enroll-email"
                  name="email"
                  type="email"
                  placeholder={siteText('enroll/EnrollModal', 'you_example_com')}
                  value={form.email}
                  onChange={v}
                  autoComplete="email"
                />
              </EnrollField>
              <EnrollField id="enroll-phone" label={siteText('enroll/EnrollModal', 'phone_number')} error={errors.phone} icon={<Phone size={16} />}>
                <input
                  id="enroll-phone"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={v}
                  maxLength={10}
                  autoComplete="tel"
                />
              </EnrollField>
              <EnrollField
                id="enroll-qualification"
                label={siteText('enroll/EnrollModal', 'qualification')}
                error={errors.qualification}
                icon={<GraduationCap size={16} />}
              >
                <select id="enroll-qualification" name="qualification" value={form.qualification} onChange={v}>
                  <option value="">{siteText('enroll/EnrollModal', 'select_your_qualification')}</option>
                  {QUALIFICATIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </EnrollField>
              <EnrollField
                id="enroll-location"
                label={siteText('enroll/EnrollModal', 'city_location')}
                error={errors.location}
                icon={<NavigationIcon size={16} />}
              >
                <select id="enroll-location" name="location" value={form.location} onChange={v}>
                  <option value="">{siteText('enroll/EnrollModal', 'select_your_city')}</option>
                  {CITIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </EnrollField>
              <EnrollField
                id="enroll-address"
                label={siteText('enroll/EnrollModal', 'address')}
                error={errors.address}
                icon={<MapPin size={16} />}
                isTextarea
              >
                <textarea
                  id="enroll-address"
                  name="address"
                  placeholder={siteText('enroll/EnrollModal', 'your_full_address_clinic_residence')}
                  value={form.address}
                  onChange={v}
                  rows={3}
                />
              </EnrollField>
              <div className="pt-2 pb-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full h-13 flex items-center justify-center gap-3 rounded-xl text-xs font-black tracking-[0.25em] uppercase text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(90,16,35,0.30)] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(135deg, var(--theme-primary) 0%, var(--theme-primary-dark) 100%)',
                    height: '52px',
                  }}
                >
                  {status === 'submitting' ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />{siteText('enroll/EnrollModal', 'submitting')}</>
                  ) : (
                    <>
                      <Send size={15} strokeWidth={2.5} />{siteText('enroll/EnrollModal', 'submit_enrollment')}</>
                  )}
                </button>
                <p
                  className="text-center text-[10px] mt-3"
                  style={{
                    color: 'var(--theme-brown-soft)',
                  }}
                >{siteText('enroll/EnrollModal', 'by_submitting_you_agree_to')}{' '}
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    className="underline underline-offset-2"
                    style={{
                      color: 'var(--theme-primary)',
                    }}
                  >{siteText('enroll/EnrollModal', 'privacy_policy')}</a>{siteText('enroll/EnrollModal', 'we_never_share_your_data')}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  ) : null;
};
export const EnrollField = ({ id: id2, label, error, icon, children, isTextarea }) => (
  <div className={`enroll-field${error ? ' has-error' : ''}`}>
    <label
      htmlFor={id2}
      className="block text-[11px] font-black tracking-[0.18em] uppercase mb-1.5"
      style={{
        color: 'var(--theme-primary)',
      }}
    >
      {label}
    </label>
    <div className="relative">
      <span
        className="absolute left-3.5 pointer-events-none"
        style={{
          top: isTextarea ? '14px' : '50%',
          transform: isTextarea ? 'none' : 'translateY(-50%)',
          color: error ? '#e53e3e' : 'var(--theme-primary)',
          opacity: 0.7,
        }}
      >
        {icon}
      </span>
      {children}
    </div>
    {error && (
      <p
        className="mt-1 text-[11px] font-semibold"
        style={{
          color: '#e53e3e',
        }}
      >
        {error}
      </p>
    )}
  </div>
);
