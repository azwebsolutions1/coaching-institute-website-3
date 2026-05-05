import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Layers, GraduationCap, FlaskConical } from 'lucide-react';

const courses = [
  {
    icon: BookOpen,
    level: 'Primary',
    grades: 'Class 1st – 5th',
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
    iconBg: 'bg-sky-100',
    boards: ['CBSE', 'ICSE', 'IGCSE', 'IB'],
    desc: 'Building a love for learning through foundational concepts in English, Mathematics, EVS, and more. Small batches ensure every child gets the attention they deserve.',
    features: ['English & Math foundations', 'EVS & General Knowledge', 'Reading & writing skills', 'Activity-based learning'],
  },
  {
    icon: Layers,
    level: 'Middle School',
    grades: 'Class 6th – 8th',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    iconBg: 'bg-blue-100',
    boards: ['CBSE', 'ICSE', 'IGCSE', 'IB'],
    desc: 'Strengthening core subjects with in-depth conceptual teaching in Science, Mathematics, Social Studies, and Languages during the critical middle years.',
    features: ['Science & Mathematics', 'Social Studies & Languages', 'Conceptual problem solving', 'Regular test series'],
  },
  {
    icon: FlaskConical,
    level: 'Secondary',
    grades: 'Class 9th – 10th',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    iconBg: 'bg-emerald-100',
    boards: ['CBSE', 'ICSE', 'IGCSE', 'IB'],
    desc: 'Board exam-focused coaching with rigorous practice, previous year papers, and detailed feedback. Preparing students for confident board performance.',
    features: ['Board exam preparation', 'All core subjects', 'Previous year papers', 'Individual attention'],
  },
  {
    icon: GraduationCap,
    level: 'Senior Secondary',
    grades: 'Class 11th – 12th',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    iconBg: 'bg-amber-100',
    boards: ['CBSE', 'ICSE', 'IGCSE', 'IB'],
    desc: 'Advanced subject coaching for Science and Commerce streams. Aligned with board syllabi and competitive exams to set students up for top college admissions.',
    features: ['Science & Commerce streams', 'Competitive exam alignment', 'Project & practical guidance', 'University prep support'],
  },
];

const boardColors: Record<string, string> = {
  CBSE: 'bg-blue-100 text-blue-700',
  ICSE: 'bg-sky-100 text-sky-700',
  IGCSE: 'bg-teal-100 text-teal-700',
  IB: 'bg-violet-100 text-violet-700',
};

export default function Courses() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="courses" ref={ref} className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full tracking-wide uppercase mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Our Courses</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
            Tailored coaching for every grade level across CBSE, ICSE, IGCSE, and IB curricula — because every student deserves the best start.
          </p>
          {/* Board tags */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {['CBSE', 'ICSE', 'IGCSE', 'IB'].map(b => (
              <span key={b} className={`px-3 py-1 text-xs font-semibold rounded-full ${boardColors[b]}`}>{b}</span>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map(({ icon: Icon, level, grades, color, bg, border, iconBg, boards, desc, features }, i) => (
            <div
              key={level}
              className={`reveal group bg-white rounded-3xl border ${border} p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`w-12 h-12 ${iconBg} rounded-2xl flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{level}</h3>
              <p className={`text-sm font-semibold ${color} mb-3`}>{grades}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {boards.map(b => (
                  <span key={b} className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${boardColors[b]}`}>{b}</span>
                ))}
              </div>
              <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">{desc}</p>
              <ul className="space-y-1.5 mb-5">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                    <span className={`w-1.5 h-1.5 rounded-full ${bg.replace('bg-', 'bg-').replace('-50', '-400')} flex-shrink-0`} style={{ background: 'currentColor' }}>
                      <span className={`block w-1.5 h-1.5 rounded-full ${color.replace('text-', 'bg-').replace('-600', '-400')}`} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={scrollToContact}
                className={`mt-auto w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-xl ${bg} ${color} hover:shadow-sm active:scale-95 transition-all duration-200 group-hover:shadow-md`}
              >
                Enquire Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
