import { useEffect, useRef, useState } from "react";
import { Star, Users, Award, ChevronLeft, ChevronRight } from "lucide-react";

const carouselImages = [
  "/2024-02-28.jpg",
  "/2026-02-26 (4).jpg",
  "/2024-01-04.jpg"
];

const trustBadges = [
  {
    icon: Award,
    label: "Experienced Faculty",
    desc: "8+ years of teaching excellence",
  },
  {
    icon: Star,
    label: "Proven Results",
    desc: "Consistent top scores every year",
  },
  {
    icon: Users,
    label: "Personalized Attention",
    desc: "Small batch sizes for every student",
  },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("visible", e.isIntersecting),
        ),
      { threshold: 0.15 },
    );
    ref.current
      ?.querySelectorAll(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100dvh] flex items-center pt-24 pb-12 lg:pt-32 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-white"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-100/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 lg:order-1 pt-4 lg:pt-0">
            <div className="reveal" style={{ transitionDelay: "0ms" }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100/80 text-blue-700 text-xs font-semibold rounded-full mb-3 tracking-wide uppercase shadow-sm">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Est. 2017 · Trusted by hundreds of families
              </span>
            </div>
            <h1
              className="reveal text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 leading-tight mb-6"
              style={{ transitionDelay: "80ms" }}
            >
              Building { }
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Bright Futures</span>
              <br />
              Since 2017
            </h1>
            <p
              className="reveal text-lg text-slate-600 leading-relaxed mb-8 max-w-lg"
              style={{ transitionDelay: "160ms" }}
            >
              Expert coaching for CBSE, ICSE, IGCSE &amp; IB students from 1st
              to 12th grade. Guided by experienced faculty with a focus on
              conceptual clarity and lasting success.
            </p>
            <div
              className="reveal flex flex-col sm:flex-row flex-wrap gap-4 mb-12"
              style={{ transitionDelay: "240ms" }}
            >
              <button
                onClick={() => scrollTo("#courses")}
                className="px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-2xl hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-xl shadow-blue-200 hover:shadow-blue-300 text-[15px] flex-1 sm:flex-none text-center"
              >
                Explore Courses
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="px-8 py-3.5 bg-white text-slate-700 font-semibold rounded-2xl border border-slate-200 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 text-[15px] shadow-sm flex-1 sm:flex-none text-center"
              >
                Contact Us
              </button>
            </div>

            {/* Trust badges */}
            <div
              className="reveal grid grid-cols-1 sm:grid-cols-3 gap-4"
              style={{ transitionDelay: "320ms" }}
            >
              {trustBadges.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-3 bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-slate-800 leading-tight">
                      {label}
                    </p>
                    <p className="text-[12px] text-slate-500 mt-1 leading-snug hidden sm:block">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel */}
          <div
            className="reveal-right order-1 lg:order-2 relative h-[350px] sm:h-[450px] lg:h-[550px] w-full mt-4 lg:mt-0"
            style={{ transitionDelay: "100ms" }}
          >
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-blue-100/50 group">
              {carouselImages.map((img, idx) => (
                <div
                  key={img}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    idx === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={img}
                    alt="Bright Classes session"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
              ))}

              {/* Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/50"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/50"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
