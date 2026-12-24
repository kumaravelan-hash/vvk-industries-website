import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  Upload,
  Send,
  Mail,
  UserCheck,
  Building2,
} from 'lucide-react';

interface SubmittedApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  resumeName: string;
  submittedAt: string;
}

export const CareersPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('2-5 years');
  const [availability, setAvailability] = useState('Immediate Joiner');
  const [notes, setNotes] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [applications, setApplications] = useState<SubmittedApplication[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resumeName = resumeFile ? resumeFile.name : 'Not attached';

    const newApp: SubmittedApplication = {
      id: `APP-${Date.now().toString().slice(-5)}`,
      name,
      email,
      phone,
      experience,
      resumeName,
      submittedAt: new Date().toLocaleString(),
    };
    setApplications((prev) => [newApp, ...prev]);
    setSubmitted(true);

    const subject = encodeURIComponent(
      `Job Application: VMC Programmer cum Operator - ${name}`
    );
    const body = encodeURIComponent(
      `Position: VMC Programmer cum Operator\n` +
        `Company: VVK INDUSTRIES PRIVATE LIMITED\n\n` +
        `Candidate Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Experience: ${experience}\n` +
        `Availability: ${availability}\n` +
        `Selected Resume File: ${resumeName}\n\n` +
        `Additional Notes:\n${notes || 'N/A'}\n\n` +
        `(Please ensure your resume file "${resumeName}" is attached before sending.)`
    );

    window.location.href = `mailto:hr@vvkindustries.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white dark:bg-[#000000] text-gray-900 dark:text-white transition-colors">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden px-4 text-center bg-neutral-950 text-white">
        <img
          src="/images/hero-building.jpg"
          alt="VVK Industries Careers in Chennai"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <span className="eyebrow inline-block font-mono font-semibold text-zinc-300 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full">
            Careers at VVK Industries Private Limited
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Build Precision Machinery With Us
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto">
            Join our Chennai (Madhavaram) manufacturing facility. Heritage since 1984, delivering Special Purpose Machines and precision engineering across India.
          </p>
          <div className="pt-2">
            <a
              href="#open-positions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-950 bg-white hover:bg-gray-100 shadow-lg transition"
            >
              View Open Position ↓
            </a>
          </div>
        </div>
      </section>

      {/* Open Position & Application */}
      <section id="open-positions" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Full Job Description */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="eyebrow font-mono font-semibold text-blue-600 dark:text-blue-400 block">
                Open Position • Manufacturing / Precision Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 dark:text-white">
                VMC Programmer cum Operator
              </h2>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-mono text-gray-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#141414] border border-gray-200 dark:border-white/10">
                  <Building2 className="w-3.5 h-3.5" /> VVK INDUSTRIES PRIVATE LIMITED
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#141414] border border-gray-200 dark:border-white/10">
                  <MapPin className="w-3.5 h-3.5" /> Chennai (Madhavaram)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#141414] border border-gray-200 dark:border-white/10">
                  <Clock className="w-3.5 h-3.5" /> Full Time
                </span>
              </div>
            </div>

            {/* Summary Table */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden bg-gray-50 dark:bg-[#111111]">
              <table className="w-full text-sm text-left">
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {[
                    ['Position', 'VMC Programmer cum Operator'],
                    ['Company', 'VVK INDUSTRIES PRIVATE LIMITED'],
                    ['Base Location', 'Chennai (Madhavaram)'],
                    ['Employment Type', 'Full Time'],
                    ['Package', 'Starts from 4 LPA (based on experience & skills)'],
                    ['Preferred Candidate', 'Immediate joiners with practical Mastercam & VMC experience'],
                  ].map(([label, val]) => (
                    <tr key={label}>
                      <th className="py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 w-44">
                        {label}
                      </th>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Job Summary */}
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">Job Summary</h3>
              <p className="text-gray-700 dark:text-zinc-300 leading-relaxed">
                We are looking for an experienced VMC Programmer cum Operator with good knowledge of Mastercam software, CNC programming, and machining operations. The candidate should be capable of creating CNC programs using Mastercam, setting up VMC machines, operating machines, and ensuring quality components as per engineering drawings.
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">Key Responsibilities</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                {[
                  'Create and modify CNC programs using Mastercam software.',
                  'Generate 2D and 3D toolpaths for VMC machining operations.',
                  'Set up and operate Vertical Machining Centre (VMC) machines.',
                  'Read and interpret engineering drawings and GD&T.',
                  'Select appropriate cutting tools, holders, and machining parameters.',
                  'Perform tool setting, workpiece setting, and work offset setting.',
                  'Understand CNC codes (G-code and M-code).',
                  'Conduct first-piece inspection and ensure dimensional accuracy.',
                  'Perform milling, drilling, tapping, boring, pocketing, and contouring operations.',
                  'Optimize machining cycles and reduce cycle time.',
                  'Inspect finished components using measuring instruments.',
                  'Troubleshoot machining and programming issues.',
                  'Maintain machine cleanliness and follow safety procedures.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Skills */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white">Required Skills</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                {[
                  'Good working knowledge of Mastercam software.',
                  'Experience in VMC programming and machine operation.',
                  'Knowledge of CNC controllers such as Fanuc / Siemens / Mitsubishi.',
                  'Knowledge of 2D and 3D machining.',
                  'Ability to read engineering drawings.',
                  'Knowledge of cutting tools, speeds, feeds, and machining processes.',
                  'Experience with vernier calipers, micrometers, bore gauges, and height gauges.',
                  'Knowledge of GD&T and tolerance requirements.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualification & Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-white/10 space-y-3">
                <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                  Qualification & Experience
                </h3>
                <ul className="space-y-1.5 text-sm text-gray-700 dark:text-zinc-300 list-disc pl-4">
                  <li>2–5 years of experience in VMC Programming and Operation.</li>
                  <li>Hands-on experience in Mastercam is preferred.</li>
                  <li>ITI / Diploma in Mechanical Engineering or equivalent.</li>
                  <li>Relevant experience in VMC programming and operation.</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-white/10 space-y-3">
                <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                  Benefits & Facilities
                </h3>
                <ul className="space-y-1.5 text-sm text-gray-700 dark:text-zinc-300 list-disc pl-4">
                  <li>Accommodation available & Food (Lunch).</li>
                  <li>Salary based on experience & skills (Package starts from 4 LPA).</li>
                  <li>Long-term growth opportunities.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Application Form -> hr@vvkindustries.com */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-white/10 shadow-lg space-y-5">
              <div className="space-y-1">
                <span className="eyebrow font-mono font-semibold text-blue-600 dark:text-blue-400 block">
                  Apply Now
                </span>
                <h3 className="text-2xl font-bold text-gray-950 dark:text-white">
                  Submit Your Application
                </h3>
                <p className="text-xs text-gray-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Applications go directly to{' '}
                  <span className="font-mono font-semibold text-gray-900 dark:text-white">
                    hr@vvkindustries.com
                  </span>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91-98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                      VMC Experience
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="2-3 years">2–3 years</option>
                      <option value="3-5 years">3–5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                      Availability
                    </label>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="Immediate Joiner">Immediate Joiner</option>
                      <option value="15 Days">15 Days</option>
                      <option value="30 Days">30 Days</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                    Attach Resume (PDF / DOC / DOCX) *
                  </label>
                  <label className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-dashed border-gray-300 dark:border-white/20 text-xs text-gray-600 dark:text-zinc-300 cursor-pointer hover:border-blue-500">
                    <span className="inline-flex items-center gap-2 truncate">
                      <Upload className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      {resumeFile ? resumeFile.name : 'Choose resume file...'}
                    </span>
                    <input
                      type="file"
                      required
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-700 dark:text-zinc-300">
                    Mastercam / Controller Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention controllers (Fanuc / Siemens / Mitsubishi) & Mastercam version..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#18181b] border border-gray-300 dark:border-white/15 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold uppercase tracking-wider shadow-md transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Application to HR</span>
                </button>

                {submitted && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    Application prepared for hr@vvkindustries.com. Please attach your selected resume file in your email client and click Send.
                  </p>
                )}
              </form>
            </div>

            {/* Application Receivers / Submitted Applications Log */}
            {applications.length > 0 && (
              <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold flex items-center gap-2 text-gray-950 dark:text-white">
                    <UserCheck className="w-4 h-4 text-emerald-500" />
                    Application Receivers Data ({applications.length})
                  </h4>
                  <span className="text-[11px] font-mono text-gray-500 dark:text-zinc-400">
                    hr@vvkindustries.com
                  </span>
                </div>
                <div className="space-y-2">
                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className="p-3 rounded-xl bg-white dark:bg-[#18181b] border border-gray-200 dark:border-white/10 text-xs space-y-1"
                    >
                      <div className="flex justify-between font-semibold text-gray-900 dark:text-white">
                        <span>{app.name}</span>
                        <span className="font-mono text-blue-600 dark:text-blue-400">{app.id}</span>
                      </div>
                      <div className="text-gray-600 dark:text-zinc-400 font-mono">
                        {app.email} • {app.phone}
                      </div>
                      <div className="text-gray-500 dark:text-zinc-400">
                        Exp: {app.experience} • Resume: {app.resumeName}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
