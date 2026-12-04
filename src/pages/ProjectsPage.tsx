import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS_LIST } from '../data/companyData';

interface ProjectsPageProps {
  setTab: (tab: string) => void;
  onOpenQuoteModal: (product?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ setTab, onOpenQuoteModal }) => {
  const [activeModalProject, setActiveModalProject] = useState<typeof PROJECTS_LIST[0] | null>(null);

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">

      {/* =========================================================================
          HERO BANNER (Strictly matching Screenshot 4 layout)
          - Dark moody high-tech machine workshop with dramatic industrial lighting
          - Text: "Projects That Drive Industrial Excellence"
          - Subtext: "Explore our portfolio of precision-engineered machinery and successful installations delivered across diverse industries."
          - Button: "Contact Us ->"
         ========================================================================= */}
      <section className="relative min-h-[460px] lg:min-h-[520px] flex items-center justify-center overflow-hidden px-4 text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/project-hero.jpg"
            alt="VVK Industrial Machining Facility"
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Projects That Drive Industrial Excellence
          </h1>
          <p className="text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Explore our portfolio of precision-engineered machinery and successful installations delivered across diverse industries.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setTab('contact')}
              className="group inline-flex items-center gap-2.5 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-gray-950 bg-white hover:bg-gray-100 shadow-xl transition-all duration-200"
            >
              <span>Contact Us</span>
              <span className="text-blue-600 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DELIVERING RELIABLE ENGINEERING SOLUTIONS & PROJECT GALLERY
          (Strictly matching Screenshot 4 layout - Multi-theme Support)
          - Left: "Delivering Reliable Engineering Solutions"
          - Right: "Every project reflects our commitment to quality, innovation, and customer satisfaction..."
          - 3 Column Clean White cards below
         ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0b0f19] text-gray-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-gray-200 dark:border-white/10 pb-12">
            <div className="lg:col-span-5 space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
                Delivering Reliable Engineering Solutions
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                Every project reflects our commitment to quality, innovation, and customer satisfaction. From custom machine manufacturing to large-scale industrial installations, we deliver solutions that enhance productivity and ensure long-term performance.
              </p>
            </div>
          </div>

          {/* 3-Column Project Cards strictly matching Screenshot 4 layout with Clean White Theme */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS_LIST.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-[#121a30] rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-500/50 transition duration-300 group"
              >
                <div>
                  {/* Clean card image thumbnail */}
                  <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-semibold backdrop-blur-sm shadow-sm">
                      {project.client}
                    </span>
                    <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-sm">
                      {project.completionYear}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider font-semibold">
                      {project.category}
                    </div>

                    <h3 className="text-lg font-bold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
                      {project.title}
                    </h3>

                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-light line-clamp-3">
                      {project.description}
                    </p>

                    {/* Metric Pills */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 dark:border-white/10">
                      {project.metrics.map((m, mi) => (
                        <div key={mi} className="bg-gray-50 dark:bg-white/5 rounded-lg p-2 text-center border border-gray-100 dark:border-white/5">
                          <div className="text-sm font-bold text-gray-950 dark:text-white font-mono">{m.value}</div>
                          <div className="text-[9px] text-gray-500 dark:text-gray-400 truncate">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-6 pt-0 flex items-center justify-between border-t border-gray-100 dark:border-white/10 mt-4">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 font-semibold"
                  >
                    <span>View Technical Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(project.title)}
                    className="px-3.5 py-1.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-[11px] font-medium text-white transition shadow-sm"
                  >
                    Request Similar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Client Reference Strip */}
          <div className="pt-8 text-center text-xs font-mono text-gray-500 dark:text-gray-400">
            Approved Supplier for Tier-1 Manufacturers: <span className="text-gray-950 dark:text-white font-semibold">MRF Tyres Limited • Apollo Tyres Ltd • Chevron Oronite India</span>
          </div>

        </div>
      </section>

      {/* Technical Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#0e162a] border border-gray-200 dark:border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 text-gray-900 dark:text-white overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center text-gray-700 dark:text-white transition"
            >
              ✕
            </button>

            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              Project Specification
            </span>
            <h2 className="text-2xl font-bold text-gray-950 dark:text-white mt-1 mb-2">
              {activeModalProject.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-mono mb-6">
              <span>Client: {activeModalProject.client}</span>
              <span>•</span>
              <span>Year: {activeModalProject.completionYear}</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {activeModalProject.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                  Key Technical Highlights
                </h4>
                <div className="space-y-2">
                  {activeModalProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4">
                {activeModalProject.metrics.map((m, i) => (
                  <div key={i} className="bg-gray-50 dark:bg-white/5 p-3 rounded-xl border border-gray-200 dark:border-white/10 text-center">
                    <div className="text-lg font-black text-blue-700 dark:text-blue-400 font-mono">{m.value}</div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-6 flex justify-end gap-3 border-t border-gray-200 dark:border-white/10">
                <button
                  onClick={() => {
                    const title = activeModalProject.title;
                    setActiveModalProject(null);
                    onOpenQuoteModal(title);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0e172e] hover:bg-[#162347] text-white text-xs font-semibold uppercase tracking-wider shadow-md transition"
                >
                  Consult on Similar Machine
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
