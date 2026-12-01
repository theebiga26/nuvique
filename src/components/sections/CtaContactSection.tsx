import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';

/* ---------- Social Icons (Inline SVGs in Website Duotone Palette) ---------- */
const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PinterestIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12C24.017 5.367 18.644 0 12.017 0z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export const CtaContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header framed by top and bottom lines (exact design system) */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              GET IN TOUCH
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              CONNECT WITH OUR ARCHITECTURAL ADVISORY TEAM
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            Have questions about NuVique or need an architectural consultation? Reach out to our engineering specialists across our USA and Sri Lanka offices.
          </p>
        </div>

        {/* Main 2-Column Contact Card Container (Exact to Reference Image) */}
        <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          
          {/* ==================================================================== */}
          {/* LEFT COLUMN: FORM AREA (EXACT TO REFERENCE)                          */}
          {/* ==================================================================== */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Eyebrow: — CONTACT US */}
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-[#082052] rounded-full" />
              <span className="text-xs sm:text-sm font-mono font-black tracking-[0.25em] uppercase text-[#082052]">
                CONTACT US
              </span>
            </div>

            {/* Heading: Get Your Free Quote Today! (with accent script/serif style) */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-[#082052] font-sans leading-[1.15]">
              Get Your <span className="font-serif italic font-normal text-[#082052]">Free Quote Today!</span>
            </h2>

            {formSubmitted ? (
              <div className="py-12 px-6 chamfer-card-lg bg-[#082052]/5 border-2 border-[#082052] text-center space-y-4 shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#082052] text-[#F8F0E5] flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-7 h-7 text-[#F8F0E5]" />
                </div>
                <h3 className="text-2xl font-black text-[#082052]">Thank You for Contacting Us!</h3>
                <p className="text-sm text-[#082052]/80 max-w-md mx-auto font-medium">
                  We have received your message regarding <strong>{formData.subject || 'your enterprise data requirements'}</strong>. Our integration specialists will connect with you shortly.
                </p>
                <div className="pt-2">
                  <ChevronButton
                    type="button"
                    variant="cream"
                    size="sm"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </ChevronButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4.5 pt-1">
                
                {/* Row 1: Your Name * & Email * */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#082052] mb-1.5 font-sans">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 chamfer-card-sm bg-[#082052]/[0.04] border-2 border-[#082052]/20 text-[#082052] text-sm placeholder:text-[#082052]/40 focus:border-[#082052] focus:bg-[#082052]/[0.02] focus:outline-none transition-all font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#082052] mb-1.5 font-sans">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 chamfer-card-sm bg-[#082052]/[0.04] border-2 border-[#082052]/20 text-[#082052] text-sm placeholder:text-[#082052]/40 focus:border-[#082052] focus:bg-[#082052]/[0.02] focus:outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Row 2: Subject * */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-[#082052] mb-1.5 font-sans">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Enter your subject"
                    className="w-full px-4 py-3 chamfer-card-sm bg-[#082052]/[0.04] border-2 border-[#082052]/20 text-[#082052] text-sm placeholder:text-[#082052]/40 focus:border-[#082052] focus:bg-[#082052]/[0.02] focus:outline-none transition-all font-medium"
                  />
                </div>

                {/* Row 3: Your Message * */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-[#082052] mb-1.5 font-sans">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your message..."
                    className="w-full p-4 chamfer-card-sm bg-[#082052]/[0.04] border-2 border-[#082052]/20 text-[#082052] text-sm placeholder:text-[#082052]/40 focus:border-[#082052] focus:bg-[#082052]/[0.02] focus:outline-none transition-all resize-none font-medium"
                  />
                </div>

                {/* Row 4: Submit Button with Reference Chevron Style */}
                <div className="pt-2">
                  <ChevronButton
                    type="submit"
                    variant="cream"
                    size="md"
                  >
                    Send Message
                  </ChevronButton>
                </div>

              </form>
            )}

          </div>

          {/* ==================================================================== */}
          {/* RIGHT COLUMN: ENTERPRISE INFO CARD WITH HIGH-CONTRAST BACKING FRAME   */}
          {/* ==================================================================== */}
          <div className="lg:col-span-5 relative flex">
            {/* Architectural Offset Backing Frame: Differentiated color & texture behind blue card */}
            <div 
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 bg-[#F8F0E5] border-2 border-[#082052] bg-[radial-gradient(#082052_1px,transparent_1px)] [background-size:10px_10px] pointer-events-none z-0" 
              aria-hidden="true"
            />

            {/* Front Card: Deep Midnight Navy */}
            <div className="w-full bg-[#082052] text-[#F8F0E5] p-8 sm:p-10 lg:p-11 flex flex-col justify-between space-y-8 border-2 border-[#082052] relative z-10">

              {/* Company & Founder Identity */}
              <div className="space-y-1.5 pb-4 border-b border-[#F8F0E5]/15">
                <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-[#F8F0E5]/60 block">
                  GLOBAL DATA LABS
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#F8F0E5] font-sans">
                  Nuvique Digital Labs
                </h3>
                <p className="text-xs font-mono font-medium text-[#F8F0E5]/80">
                  <span className="text-[#F8F0E5] font-bold">Founder:</span> Pirasanth Vamadevan &bull; <span className="text-[#F8F0E5]/70">Founded: Aug 3, 2024</span>
                </p>
              </div>

              {/* Dual Regional Offices: USA & Sri Lanka */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                
                {/* 1. USA Office */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#F8F0E5]/10 text-[10px] font-mono font-black text-[#F8F0E5]">
                    <span>USA HEADQUARTERS</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-[#F8F0E5] leading-tight">
                    Nuvique Digital Labs LLC
                  </div>
                  <p className="text-[11px] text-[#F8F0E5]/75 leading-relaxed font-medium">
                    777 South Alameda Street,<br />
                    Los Angeles, CA 90021, USA
                  </p>
                  <p className="text-[11px] text-[#F8F0E5]/90 font-mono font-bold pt-0.5">
                    <span className="text-[#F8F0E5]/60">Tel:</span> +1 213 149 0226
                  </p>
                </div>

                {/* 2. Sri Lanka Office */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#F8F0E5]/10 text-[10px] font-mono font-black text-[#F8F0E5]">
                    <span>SRI LANKA OPERATIONS</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-[#F8F0E5] leading-tight">
                    Nuvique Digital Labs (Pvt) Ltd
                  </div>
                  <p className="text-[11px] text-[#F8F0E5]/75 leading-relaxed font-medium">
                    No. 39, Main Street,<br />
                    Vavuniya, Sri Lanka, 43000
                  </p>
                  <p className="text-[11px] text-[#F8F0E5]/90 font-mono font-bold pt-0.5">
                    <span className="text-[#F8F0E5]/60">Tel:</span> +94 24 027 0226
                  </p>
                </div>

              </div>

              {/* 3. Direct Contact & Support Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#F8F0E5]/15 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-black uppercase text-[#F8F0E5]/60 block">
                    Direct Email
                  </span>
                  <a href="mailto:help@nuvique.net" className="font-bold text-[#F8F0E5] hover:underline font-mono text-[11px] block">
                    help@nuvique.net
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-black uppercase text-[#F8F0E5]/60 block">
                    Operation Hours
                  </span>
                  <p className="text-[11px] font-mono text-[#F8F0E5]/80">
                    Mon - Fri: 10:00 - 20:00<br />
                    Sat - Sun: 11:00 - 18:00
                  </p>
                </div>
              </div>

              {/* 4. Stay Connected Block (Exact Circular Icons Row) */}
              <div className="space-y-3.5 pt-2 border-t border-[#F8F0E5]/15">
                <h3 className="text-lg sm:text-xl font-black text-[#F8F0E5] font-sans">
                  Stay Connected
                </h3>
                <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                  
                  {/* Icon 1: Facebook */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-[#F8F0E5] text-[#082052] flex items-center justify-center hover:scale-110 transition-transform shadow-md cursor-pointer group"
                  >
                    <FacebookIcon />
                  </a>

                  {/* Icon 2: Twitter / X */}
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter / X"
                    className="w-10 h-10 rounded-full bg-[#F8F0E5] text-[#082052] flex items-center justify-center hover:scale-110 transition-transform shadow-md cursor-pointer group"
                  >
                    <TwitterIcon />
                  </a>

                  {/* Icon 3: Pinterest */}
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Pinterest"
                    className="w-10 h-10 rounded-full bg-[#F8F0E5] text-[#082052] flex items-center justify-center hover:scale-110 transition-transform shadow-md cursor-pointer group"
                  >
                    <PinterestIcon />
                  </a>

                  {/* Icon 4: Instagram */}
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-[#F8F0E5] text-[#082052] flex items-center justify-center hover:scale-110 transition-transform shadow-md cursor-pointer group"
                  >
                    <InstagramIcon />
                  </a>

                  {/* Icon 5: YouTube */}
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-full bg-[#F8F0E5] text-[#082052] flex items-center justify-center hover:scale-110 transition-transform shadow-md cursor-pointer group"
                  >
                    <YoutubeIcon />
                  </a>

                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
