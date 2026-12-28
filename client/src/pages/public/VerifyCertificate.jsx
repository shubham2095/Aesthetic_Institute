import {
  Award,
  Calendar,
  CircleCheck,
  CircleX,
  Download,
  Hash,
  LoaderCircle,
  Lock,
  Search,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  EMPTY_CERTIFICATE_FORM,
  LOCK_MS,
  MAX_ATTEMPTS,
  downloadCertificate,
  findCertificateUrl,
  readAttempts,
  verifyCertificate,
  writeAttempts,
} from '@/services/certificates.js';
import { useEffect, useRef, useState } from 'react';
import { siteText, withExtras } from '@/context/content.js';
export const VerifyCertificatePage = () => {
  const [form, setForm] = useState(EMPTY_CERTIFICATE_FORM);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const { lockUntil } = readAttempts();
    if (lockUntil > Date.now()) {
      setLockSeconds(Math.ceil((lockUntil - Date.now()) / 1e3));
    }
  }, []);
  useEffect(() => {
    if (lockSeconds <= 0) {
      clearInterval(ref.current);
      return;
    }
    ref.current = setInterval(() => {
      setLockSeconds((G) => (G <= 1 ? 0 : G - 1));
    }, 1e3);
    return () => clearInterval(ref.current);
  }, [lockSeconds]);
  const C = (event) => {
    const { name, value } = event.target;
    setForm((_) => ({
      ..._,
      [name]: value,
    }));
  };
  const T = () => {
    const D = readAttempts().count + 1;
    if (D >= MAX_ATTEMPTS) {
      const $ = Date.now() + LOCK_MS;
      writeAttempts({
        count: 0,
        lockUntil: $,
      });
      setLockSeconds(Math.ceil(LOCK_MS / 1e3));
    } else
      writeAttempts({
        count: D,
        lockUntil: 0,
      });
  };
  const S = () =>
    writeAttempts({
      count: 0,
      lockUntil: 0,
    });
  const A = async (event) => {
    if ((event.preventDefault(), !(lockSeconds > 0 || status === 'loading'))) {
      if (form.website) {
        setStatus('error');
        setErrorMessage("We couldn't find a certificate matching these details. Please double-check and try again.");
        return;
      }
      if (!form.certificateNumber.trim() || !form.name.trim()) {
        setStatus('error');
        setErrorMessage('Please fill in the certificate number and full name.');
        return;
      }
      setStatus('loading');
      setErrorMessage('');
      setCertificate(null);
      setDownloadUrl(null);
      try {
        const D = await verifyCertificate({
          certificateNumber: form.certificateNumber,
          name: form.name,
        });
        const $ = D?.data || D?.certificate || D;
        const _ = findCertificateUrl(D);
        setCertificate($);
        setDownloadUrl(_);
        setStatus('success');
        S();
      } catch (error) {
        T();
        setStatus('error');
        setErrorMessage(error.message || 'Something went wrong. Please try again.');
      }
    }
  };
  const E = async () => {
    if (downloadUrl) {
      setIsDownloading(true);
      try {
        await downloadCertificate(downloadUrl, `Certificate-${form.certificateNumber.trim()}`);
      } catch {
        setErrorMessage('Unable to download the certificate right now. Please try again in a moment.');
      } finally {
        setIsDownloading(false);
      }
    }
  };
  const L = () => {
    setForm(EMPTY_CERTIFICATE_FORM);
    setStatus('idle');
    setCertificate(null);
    setDownloadUrl(null);
    setErrorMessage('');
  };
  const I = lockSeconds > 0;
  const te = certificate
    ? [
        {
          icon: <User size={15} />,
          label: 'Name',
          value: certificate.name || form.name,
        },
        {
          icon: <Hash size={15} />,
          label: siteText('pages/VerifyCertificate', 'certificate_no'),
          value: certificate.certificateNumber || form.certificateNumber,
        },
        ...(certificate.date
          ? withExtras(siteText('pages/VerifyCertificate', 'list_date'), [{ icon: <Calendar size={15} />, value: certificate.date }])
          : []),
        ...(certificate.courseName || certificate.course
          ? withExtras(siteText('pages/VerifyCertificate', 'list_course'), [{ icon: <Award size={15} />, value: certificate.courseName || certificate.course }])
          : []),
      ]
    : [];
  return (
    <div className="bg-(--theme-bg) overflow-x-hidden w-full">
      <section className="relative overflow-hidden bg-(--theme-bg)">
        <style>{`
          @keyframes certDrift { 0%, 100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(20px,-25px,0) scale(1.08); } }
          @keyframes certReveal { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
          .cert-drift { animation: certDrift 14s ease-in-out infinite; }
          .cert-reveal { opacity: 0; animation: certReveal 0.8s ease forwards; }
        `}</style>
        <div className="absolute inset-0 pointer-events-none">
          <div className="cert-drift absolute -top-24 -left-16 h-96 w-96 rounded-full bg-(--theme-primary)/5 blur-[120px]" />
          <div
            className="cert-drift absolute -bottom-24 -right-16 h-112 w-112 rounded-full bg-(--theme-primary-soft)/8 blur-[130px]"
            style={{
              animationDelay: '-6s',
            }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 md:py-28 text-center">
          <div className="cert-reveal inline-flex items-center gap-2 rounded-full border border-(--theme-border) bg-white/60 backdrop-blur-md px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.35em] text-(--theme-primary) shadow-sm">
            <ShieldCheck size={14} />{siteText('pages/VerifyCertificate', 'certificate_verification')}</div>
          <h1
            className="cert-reveal mt-8 text-4xl md:text-6xl font-black uppercase tracking-tight text-(--theme-text) leading-[1.05]"
            style={{
              animationDelay: '0.1s',
            }}
          >
            {siteText('pages/VerifyCertificate', 'verify_download')}{' '}
            <br />
            <span className="font-serif italic normal-case font-light text-(--theme-primary-soft)">{siteText('pages/VerifyCertificate', 'your_certificate')}</span>
          </h1>
          <p
            className="cert-reveal mt-6 max-w-xl mx-auto text-base md:text-lg text-(--theme-brown-soft) font-light leading-relaxed"
            style={{
              animationDelay: '0.2s',
            }}
          >{siteText('pages/VerifyCertificate', 'enter_the_exact_details_from')}</p>
        </div>
      </section>
      <section className="relative z-10 px-6 pb-24 md:px-16">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-[32px] border border-(--theme-border) bg-white p-8 md:p-12 shadow-[0_30px_70px_-25px_rgba(90,16,35,0.18)]">
            {status === 'success' && certificate ? (
              <div className="space-y-8 text-center">
                <CircleCheck className="mx-auto h-16 w-16 text-emerald-500" />
                <div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase text-(--theme-text)">{siteText('pages/VerifyCertificate', 'certificate_verified')}</h2>
                  <p className="mt-2 text-sm text-(--theme-brown-soft)">{siteText('pages/VerifyCertificate', 'this_certificate_is_authentic_and')}</p>
                </div>
                <div className="rounded-2xl border border-(--theme-border) bg-(--theme-surface)/40 p-6 text-left space-y-4">
                  {te.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-(--theme-border) text-(--theme-primary)">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-black uppercase tracking-widest text-(--theme-brown-soft)/50">
                          {item.label}
                        </p>
                        <p className="text-sm font-bold text-(--theme-text) break-words">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {downloadUrl ? (
                  <button
                    onClick={E}
                    disabled={isDownloading}
                    className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-(--theme-primary) text-white px-10 py-5 text-xs font-black uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(90,16,35,0.3)] transition-all hover:-translate-y-1 hover:bg-(--theme-primary-dark) disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isDownloading ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
                    )}
                    {isDownloading ? siteText('pages/VerifyCertificate', 'preparing_download') : siteText('pages/VerifyCertificate', 'download_certificate')}
                  </button>
                ) : (
                  <p className="text-xs text-(--theme-brown-soft)">{siteText('pages/VerifyCertificate', 'verified_but_no_downloadable_file')}</p>
                )}
                {errorMessage && <p className="text-xs font-medium text-rose-500">{errorMessage}</p>}
                <button
                  onClick={L}
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--theme-brown-soft) hover:text-(--theme-primary) transition"
                >{siteText('pages/VerifyCertificate', 'verify_another_certificate')}</button>
              </div>
            ) : (
              <form onSubmit={A} className="space-y-7" autoComplete="off">
                <div className="text-center mb-2">
                  <h2 className="text-2xl md:text-3xl font-black uppercase text-(--theme-text)">{siteText('pages/VerifyCertificate', 'enter_certificate_details')}</h2>
                  <p className="mt-2 text-sm text-(--theme-brown-soft)">{siteText('pages/VerifyCertificate', 'both_fields_must_match_your')}</p>
                </div>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">{siteText('pages/VerifyCertificate', 'leave_this_field_empty')}</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={C}
                  />
                </div>
                <div className="relative">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-(--theme-brown-soft)/60 mb-2">{siteText('pages/VerifyCertificate', 'certificate_number')}</label>
                  <div className="flex items-center gap-3 rounded-xl border border-(--theme-border) px-4 py-3.5 focus-within:border-(--theme-primary) transition-colors">
                    <Hash size={16} className="text-(--theme-primary)/70 shrink-0" />
                    <input
                      type="text"
                      name="certificateNumber"
                      value={form.certificateNumber}
                      onChange={C}
                      placeholder={siteText('pages/VerifyCertificate', 'e_g_aii_2024_001')}
                      maxLength={40}
                      required
                      className="w-full bg-transparent focus:outline-none text-sm text-(--theme-text) placeholder:text-(--theme-brown-soft)/40"
                    />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-(--theme-brown-soft)/60 mb-2">{siteText('pages/VerifyCertificate', 'full_name_as_on_certificate')}</label>
                  <div className="flex items-center gap-3 rounded-xl border border-(--theme-border) px-4 py-3.5 focus-within:border-(--theme-primary) transition-colors">
                    <User size={16} className="text-(--theme-primary)/70 shrink-0" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={C}
                      placeholder={siteText('pages/VerifyCertificate', 'e_g_dr_jane_smith')}
                      maxLength={100}
                      required
                      className="w-full bg-transparent focus:outline-none text-sm text-(--theme-text) placeholder:text-(--theme-brown-soft)/40"
                    />
                  </div>
                </div>
                {status === 'error' && (
                  <div className="flex items-center gap-3 text-rose-500 bg-rose-500/10 p-4 rounded-xl border border-rose-500/20">
                    <CircleX size={18} className="shrink-0" />
                    <span className="text-sm font-medium">{errorMessage}</span>
                  </div>
                )}
                {I && (
                  <div className="flex items-center gap-3 text-amber-600 bg-amber-500/10 p-4 rounded-xl border border-amber-500/20">
                    <Lock size={18} className="shrink-0" />
                    <span className="text-sm font-medium">
                      {siteText('pages/VerifyCertificate', 'too_many_attempts_please_wait')}{' '}
                      {lockSeconds}{siteText('pages/VerifyCertificate', 's_before_trying_again')}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading' || I}
                  className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-(--theme-primary) text-white px-10 py-5 text-xs font-black uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(90,16,35,0.3)] transition-all hover:-translate-y-1 hover:bg-(--theme-primary-dark) disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === 'loading' ? <LoaderCircle size={16} className="animate-spin" /> : <Search size={16} />}
                  {status === 'loading' ? 'Verifying…' : I ? `Locked (${lockSeconds}s)` : siteText('pages/VerifyCertificate', 'verify_certificate')}
                </button>
                <p className="text-center text-[11px] text-(--theme-brown-soft)/60 leading-relaxed">{siteText('pages/VerifyCertificate', 'for_your_security_the_certificate')}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
