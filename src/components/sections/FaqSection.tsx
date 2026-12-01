import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What makes Nuvique different from traditional data integration platforms?',
    answer:
      'Nuvique focuses on intelligent data connectivity, streamlined processing and unified data management to simplify complex business operations.',
  },
  {
    question: 'What types of data sources can Nuvique connect?',
    answer:
      'The platform is designed to connect databases, business applications, cloud systems and other data sources through integration workflows.',
  },
  {
    question: 'Does Nuvique support real-time data processing?',
    answer:
      'Yes, its proposed platform capabilities focus on processing incoming data continuously and delivering updated information with minimal delay.',
  },
  {
    question: 'Can Nuvique automate data integration workflows?',
    answer:
      'Yes, automated workflows can help reduce repetitive tasks, simplify data transfers and improve operational efficiency.',
  },
  {
    question: 'Is Nuvique suitable for growing businesses and enterprises?',
    answer:
      'Yes, the platform is positioned to support businesses of different sizes with scalable data integration and processing requirements.',
  },
  {
    question: 'Can I customise Nuvique according to my business needs?',
    answer:
      'We can tailor custom integration options to specific data sources, workflow requirements, and business operations.',
  },
];

export const FaqSection: React.FC = () => {
  // Open the first item by default
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const yOffset = -90;
      const y = contactEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden"
    >
      {/* Subtle Background Architectural Blueprint Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="faqGridPattern" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#082052" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faqGridPattern)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ==================================================================== */}
        {/* SECTION HEADER (Unified design language)                             */}
        {/* ==================================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              Everything Starts with Clarity
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            Direct answers on how NuVique connects, automates, and optimizes your enterprise data environment.
          </p>
        </div>

        {/* ==================================================================== */}
        {/* FAQ ACCORDION LIST                                                   */}
        {/* ==================================================================== */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const num = (idx + 1).toString().padStart(2, '0');

            return (
              <div
                key={idx}
                className={`border-2 border-[#082052] transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#F8F0E5] shadow-[6px_6px_0px_#082052]'
                    : 'bg-[#F8F0E5] shadow-[4px_4px_0px_#082052] hover:shadow-[6px_6px_0px_#082052]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 focus:outline-none cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1">
                    {/* Index Badge */}
                    <span
                      className={`text-xs font-mono font-black px-2.5 py-1 border border-[#082052] shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#082052] text-[#F8F0E5]'
                          : 'bg-[#082052]/5 text-[#082052] group-hover:bg-[#082052] group-hover:text-[#F8F0E5]'
                      }`}
                    >
                      {num}
                    </span>

                    {/* Question Heading */}
                    <h3 className="text-base sm:text-lg font-bold text-[#082052] font-sans tracking-tight">
                      {item.question}
                    </h3>
                  </div>

                  {/* Toggle Arrow */}
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 border border-[#082052] flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? 'bg-[#082052] text-[#F8F0E5] rotate-180'
                        : 'bg-[#F8F0E5] text-[#082052] group-hover:bg-[#082052] group-hover:text-[#F8F0E5]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Collapsible Answer Body */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#082052]/15 text-[#082052]/85 text-sm sm:text-base leading-relaxed font-medium">
                    <p className="max-w-3xl">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ==================================================================== */}
        {/* BOTTOM HELP BANNER                                                   */}
        {/* ==================================================================== */}
        <div className="mt-14 p-6 sm:p-8 border-2 border-[#082052] bg-[#082052] text-[#F8F0E5] shadow-[6px_6px_0px_#082052] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-black font-sans uppercase tracking-tight">
              Still have questions about your architecture?
            </h4>
            <p className="text-xs sm:text-sm text-[#F8F0E5]/80 font-medium">
              Our engineering team is ready to review your data pipeline requirements.
            </p>
          </div>

          <ChevronButton
            href="#contact"
            onClick={handleContactClick}
            variant="cream"
            size="md"
            className="shrink-0"
          >
            Ask Our Engineers
          </ChevronButton>
        </div>
      </div>
    </section>
  );
};
