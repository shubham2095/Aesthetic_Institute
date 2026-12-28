import { API_URL } from '@/config';
import { CircleAlert, CircleCheck, GraduationCap, LoaderCircle, Mail, MapPin, Phone, Send, Users } from 'lucide-react';
import { Facebook, Instagram, Youtube } from '@/components/icons/brand';
import { cloneElement, useEffect, useState } from 'react';
import { friendlyError } from '@/lib/errors.js';
import { loadCourses } from '@/lib/courses.js';
export const InquiryForm = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    courseInterest: '',
    message: '',
  });
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  useEffect(() => {
    (async () => {
      try {
        const v = await loadCourses();
        setCourses(v || []);
      } catch (error) {
        console.error('Error loading courses for contact form:', error);
      }
    })();
  }, []);
  const h = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  const x = async (event) => {
    if (
      (event.preventDefault(), !form.fullName || !form.email || !form.phone || !form.courseInterest || !form.message)
    ) {
      setStatus('error');
      setErrorMessage('Please fill in all fields.');
      return;
    }
    setStatus('loading');
    setErrorMessage('');
    try {
      const data = await (
        await fetch(`${API_URL}/inquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        })
      ).json();
      if (data.success) {
        setStatus('success');
        setForm({
          fullName: '',
          email: '',
          phone: '',
          courseInterest: '',
          message: '',
        });
        setTimeout(() => setStatus('idle'), 5e3);
      } else {
        setStatus('error');
        setErrorMessage(friendlyError(data.message));
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection.');
      console.error('Submission error:', error);
    }
  };
  return (
    <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-(--theme-surface)/10 -z-10 hidden lg:block" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-(--theme-primary)/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-(--theme-primary-soft)/10 rounded-full blur-[100px] -z-10" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-12">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-(--theme-primary) font-bold text-xs tracking-[0.5em] uppercase">
                Connect With Us
              </span>
              <h2 className="text-5xl md:text-6xl font-extralight text-(--theme-text) leading-tight">
                {'Begin Your '}
                <br />
                <span className="font-serif italic text-(--theme-primary-soft)">Mastership</span>
              </h2>
              <p className="text-(--theme-brown-soft) text-lg font-light leading-relaxed max-w-md mx-auto lg:mx-0">
                Have questions about our curriculum or enrollment? Our academic advisors are here to guide your
                professional transition.
              </p>
            </div>
            <div className="space-y-8">
              {[
                {
                  icon: <Phone size={20} />,
                  label: 'Call Us',
                  val: '+91-9953-931-000',
                },
                {
                  icon: <Mail size={20} />,
                  label: 'Email Support',
                  val: 'aestheticinstituteindia@gmail.com',
                },
                {
                  icon: <MapPin size={20} />,
                  label: 'Headquarters',
                  val: 'AE-192, Shalimar Bagh Delhi-110088',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-6 group justify-center lg:justify-start">
                  <div className="w-12 h-12 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center text-(--theme-primary) group-hover:bg-(--theme-primary) group-hover:text-white transition-all duration-500 shadow-lg">
                    {item.icon}
                  </div>
                  <div className="text-left min-w-0">
                    <p className="text-[10px] font-black tracking-widest text-(--theme-brown-soft)/40 uppercase">
                      {item.label}
                    </p>
                    <p className="text-base md:text-lg font-serif text-(--theme-text) break-all md:break-normal">
                      {item.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-6 justify-center lg:justify-start pt-6">
              {[
                {
                  icon: <Instagram />,
                  href: 'https://www.instagram.com/aestheticinstitute_mridu/?hl=en',
                },
                {
                  icon: <Facebook />,
                  href: 'https://www.facebook.com/aestheticinstituteofindia',
                },
                {
                  icon: <Youtube />,
                  href: 'https://www.youtube.com/@dr.mridumiglani7593',
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--theme-brown-soft)/40 hover:text-(--theme-primary) transition-colors duration-300"
                >
                  {cloneElement(item.icon, {
                    size: 20,
                  })}
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white/5 backdrop-blur-2xl p-8 md:p-16 rounded-3xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] border border-white/10 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-(--theme-primary)/10 rounded-full blur-3xl pointer-events-none" />
              <form onSubmit={x} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={h}
                      placeholder="Full Name"
                      className="w-full border-b border-(--theme-border) py-3 focus:outline-none focus:border-(--theme-primary) bg-transparent text-(--theme-text) transition-colors placeholder:text-(--theme-brown-soft)/40 placeholder:text-xs placeholder:uppercase placeholder:tracking-widest"
                      required
                    />
                  </div>
                  <div className="relative group">
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={h}
                      placeholder="Email Address"
                      className="w-full border-b border-(--theme-border) py-3 focus:outline-none focus:border-(--theme-primary) bg-transparent text-(--theme-text) transition-colors placeholder:text-(--theme-brown-soft)/40 placeholder:text-xs placeholder:uppercase placeholder:tracking-widest"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={h}
                      placeholder="Phone Number"
                      className="w-full border-b border-(--theme-border) py-3 focus:outline-none focus:border-(--theme-primary) bg-transparent text-(--theme-text) transition-colors placeholder:text-(--theme-brown-soft)/40 placeholder:text-xs placeholder:uppercase placeholder:tracking-widest"
                      required
                    />
                  </div>
                  <div className="relative group">
                    <select
                      name="courseInterest"
                      value={form.courseInterest}
                      onChange={h}
                      className="w-full border-b border-(--theme-border) py-3 focus:outline-none focus:border-(--theme-primary) bg-transparent text-(--theme-text) text-xs uppercase tracking-widest transition-colors cursor-pointer appearance-none"
                      required
                    >
                      <option value="" className="bg-(--theme-bg) text-(--theme-brown-soft)">
                        Select Course Interest
                      </option>
                      {courses.map((item) => (
                        <option key={item._id} value={item._id} className="bg-(--theme-bg) text-(--theme-text)">
                          {item.course_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="relative group">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={h}
                    rows="4"
                    placeholder="Your Inquiry Details"
                    className="w-full border-b border-(--theme-border) py-3 focus:outline-none focus:border-(--theme-primary) bg-transparent text-(--theme-text) transition-colors placeholder:text-(--theme-brown-soft)/40 placeholder:text-xs placeholder:uppercase placeholder:tracking-widest resize-none"
                    required
                  />
                </div>
                {status === 'success' && (
                  <div className="flex items-center gap-3 text-emerald-500 bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 animate-in fade-in slide-in-from-top-1">
                    <CircleCheck size={18} />
                    <span className="text-sm font-medium">Thank you! Your message has been sent successfully.</span>
                  </div>
                )}
                {status === 'error' && (
                  <div className="flex items-center gap-3 text-rose-500 bg-rose-500/10 p-4 rounded-xl border border-rose-500/20 animate-in fade-in slide-in-from-top-1">
                    <CircleAlert size={18} />
                    <span className="text-sm font-medium">{errorMessage}</span>
                  </div>
                )}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group w-full md:w-auto bg-(--theme-primary) text-white px-12 py-5 rounded-full text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-4 hover:bg-(--theme-primary-dark) transition-all hover:shadow-2xl active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
                  >
                    <span>{status === 'loading' ? 'Sending Inquiry...' : 'Send Message'}</span>
                    {status === 'loading' ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <Send
                        size={16}
                        className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    )}
                  </button>
                </div>
              </form>
              <div className="absolute bottom-0 right-0 p-4 opacity-5 pointer-events-none">
                <h4 className="text-8xl font-black text-(--theme-primary) italic">AII</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export const INQUIRY_HIGHLIGHTS = [
  {
    icon: <GraduationCap size={18} />,
    label: '5000+ Certified Graduates',
  },
  {
    icon: <MapPin size={18} />,
    label: 'Alumni Across 20+ Cities',
  },
  {
    icon: <Users size={18} />,
    label: 'Thriving Professional Community',
  },
];
