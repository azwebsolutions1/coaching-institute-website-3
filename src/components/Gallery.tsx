import { useEffect, useRef } from 'react';
import { Camera } from 'lucide-react';

const images = [
  { src: '/activity/2026-02-26 (5).jpg', alt: 'Bright Classes event outdoors', caption: 'Community & Events', span: 'col-span-2' },
  { src: '/activity/2026-02-26 (2).jpg', alt: 'Student writing on board', caption: 'Interactive Learning', span: 'col-span-1' },
  { src: '/activity/2026-02-26 (1).jpg', alt: 'Student solving math problem', caption: 'Problem Solving Session', span: 'col-span-1' },
  { src: '/activity/2026-02-26 (3).jpg', alt: 'Group activities', caption: 'Group Activities', span: 'col-span-2' },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full tracking-wide uppercase mb-4">
            Our Life at Bright Classes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Activity Gallery</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
            A glimpse into the vibrant learning environment we've created — classrooms full of curiosity, energy, and achievement.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 reveal" style={{ transitionDelay: '80ms' }}>
          {images.map(({ src, alt, caption, span }, i) => (
            <div
              key={i}
              className={`gallery-img relative rounded-3xl overflow-hidden bg-slate-100 cursor-pointer ${
                span === 'col-span-2' ? 'sm:col-span-2' : 'sm:col-span-1'
              } ${i === 0 ? 'h-72 sm:h-80' : i === 3 ? 'h-72 sm:h-80' : 'h-64'}`}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="overlay absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent flex flex-col justify-end p-5">
                <div className="flex items-center gap-2 mb-1">
                  <Camera className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-white text-xs font-medium opacity-80">Bright Classes</span>
                </div>
                <p className="text-white font-semibold text-sm leading-tight">{caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Extra row: single image centered */}
        <div className="mt-4 reveal" style={{ transitionDelay: '160ms' }}>
          <div className="gallery-img relative rounded-3xl overflow-hidden bg-slate-100 cursor-pointer h-72 max-w-md mx-auto">
            <img
              src="/activity/2026-03-08 (1).jpg"
              alt="Hands-on practice session"
              className="w-full h-full object-cover object-top"
            />
            <div className="overlay absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent flex flex-col justify-end p-5">
              <div className="flex items-center gap-2 mb-1">
                <Camera className="w-3.5 h-3.5 text-white/80" />
                <span className="text-white text-xs font-medium opacity-80">Bright Classes</span>
              </div>
              <p className="text-white font-semibold text-sm leading-tight">Conceptual Clarity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
