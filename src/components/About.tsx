import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';

const points = [
  'Conceptual clarity over rote memorization',
  'Individual progress tracking for every student',
  'Experienced faculty with subject expertise',
  'Regular assessments and parent feedback sessions',
  'Safe, structured, and encouraging learning environment',
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full tracking-wide uppercase mb-4">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">About Bright Classes</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
            A decade of trust, built on academic excellence and genuine care for every student's journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="reveal-left relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200">
              <img
                src="/sulekha.jpg"
                alt="Sulekha Verma, Founder of Bright Classes"
                className="w-full h-[460px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg">
                  <p className="font-bold text-slate-800 text-base">Sulekha Verma</p>
                  <p className="text-sm text-slate-500">Founder & Lead Educator, Bright Classes</p>
                </div>
              </div>
            </div>
            {/* decoration */}
            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-blue-100 rounded-3xl -z-10" />
            <div className="absolute -top-5 -left-5 w-20 h-20 bg-sky-100 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="reveal-right">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Transforming Learning Since 2017
            </h3>
            <p className="text-slate-500 text-base leading-relaxed mb-5">
              Bright Classes was founded by <strong className="text-slate-700">Sulekha Verma</strong> with a singular vision — to make quality education accessible and effective for every student. Since 2017, we have been a trusted name for families seeking academic excellence across CBSE, ICSE, IGCSE, and IB curricula.
            </p>
            <p className="text-slate-500 text-base leading-relaxed mb-8">
              Our approach goes beyond textbooks. We believe in building strong foundations through conceptual understanding, nurturing each child's unique strengths, and preparing them not just for exams but for lifelong learning.
            </p>

            <ul className="space-y-3 mb-8">
              {points.map(point => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
