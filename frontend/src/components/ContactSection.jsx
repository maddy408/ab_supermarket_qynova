// frontend/src/components/ContactSection.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageSquare, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { submitContactEnquiry } from '../services/api';
import { ShinyButton } from '@/components/ui/shiny-button';

const ContactSection = ({ prefilledSubject = '' }) => {
  const { settings } = useSettings();

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    consent: false,
  });

  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({
        ...prev,
        subject: prefilledSubject,
      }));
    }
  }, [prefilledSubject]);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successResult, setSuccessResult] = useState(null);
  const [apiError, setApiError] = useState(null);

  const validate = () => {
    const errs = {};

    const trimmedName = formData.full_name.trim();
    if (!trimmedName) {
      errs.full_name = 'Full Name is required.';
    } else if (trimmedName.length < 2) {
      errs.full_name = 'Full Name must be at least 2 characters.';
    }

    const trimmedPhone = formData.phone.trim();
    const cleanPhone = trimmedPhone.replace(/[\s\-()]/g, '');
    if (!trimmedPhone) {
      errs.phone = 'Phone number is required.';
    } else if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = 'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errs.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Subject is required.';
    } else if (formData.subject.trim().length < 3) {
      errs.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      errs.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }

    if (!formData.consent) {
      errs.consent = 'You must agree to the privacy policy to submit an enquiry.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (apiError) setApiError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    setApiError(null);
    setSuccessResult(null);

    try {
      const payload = {
        full_name: formData.full_name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || null,
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        consent: true,
      };

      const res = await submitContactEnquiry(payload);

      if (res && res.success) {
        setSuccessResult({
          message: res.message || 'Thank you for contacting AB Super Market! Your enquiry has been submitted successfully.',
          enquiryNumber: res.data?.enquiry_number,
        });

        setFormData({
          full_name: '',
          phone: '',
          email: '',
          subject: '',
          message: '',
          consent: false,
        });
        setErrors({});
      } else {
        setApiError(res.message || 'Unable to submit enquiry. Please try again.');
      }
    } catch (err) {
      console.error('Contact Form Error:', err);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
      setApiError(
        err.response?.data?.message ||
        'Network error or database unreachable. Please check your connection or contact us via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#EDF4EC] text-[#454B46] relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E56A22]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E56A22] text-white text-xs font-extrabold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CUSTOMER ENQUIRIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#173F35] tracking-tight">
            We'd Love to Welcome You!
          </h2>
          <p className="text-[#454B46] text-base sm:text-lg">
            Have questions about product availability, bulk grocery requirements, or visiting our store? Reach out below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Official Contact Details (White Cards on Light Green) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#E56A22]">
                DIRECT STORE CONNECT
              </span>
              <h3 className="text-3xl font-black text-[#173F35] tracking-tight">
                {settings.business_name}
              </h3>
              <p className="text-[#454B46] text-sm leading-relaxed">
                Connect directly with store management or send us an enquiry. We respond promptly to every customer enquiry.
              </p>
            </div>

            {/* Contact Actions Cards */}
            <div className="space-y-4">
              
              {/* Phone Action */}
              <a
                href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#173F35]/10 hover:border-[#2E7658] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#173F35] text-white flex items-center justify-center shrink-0 group-hover:bg-[#2E7658] group-hover:scale-105 transition-all shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-[#454B46] uppercase font-semibold">Call Store Directly</span>
                  <p className="text-base font-bold text-[#173F35] group-hover:text-[#E56A22] transition-colors">
                    {settings.phone}
                  </p>
                </div>
              </a>

              {/* WhatsApp Action */}
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20AB%20Super%20Market,%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#173F35]/10 hover:border-[#2E7658] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2E7658] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-[#454B46] uppercase font-semibold">WhatsApp Message</span>
                  <p className="text-base font-bold text-[#173F35] group-hover:text-[#2E7658] transition-colors">
                    {settings.whatsapp}
                  </p>
                </div>
              </a>

              {/* Email Action */}
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#173F35]/10 hover:border-[#E56A22] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E56A22] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-xs text-[#454B46] uppercase font-semibold">Official Email</span>
                  <p className="text-base font-bold text-[#173F35] group-hover:text-[#E56A22] transition-colors truncate">
                    {settings.email}
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#173F35]/10 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#F7F4EA] text-[#173F35] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#E56A22]" />
                </div>
                <div>
                  <span className="text-xs text-[#454B46] uppercase font-semibold">Postal Address</span>
                  <p className="text-sm font-semibold text-[#173F35] mt-0.5 leading-snug">
                    {settings.address}
                  </p>
                  <p className="text-xs text-[#454B46] mt-1">Proprietor: {settings.owner_name}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column - White Integrated Contact Form Card */}
          <div className="lg:col-span-7 bg-[#FFFFFF] text-[#454B46] rounded-3xl p-8 sm:p-10 shadow-xl border border-[#173F35]/10">
            
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E56A22]">
                Send an Online Message
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#173F35] mt-1">
                Customer Enquiry Form
              </h3>
              <p className="text-xs sm:text-sm text-[#454B46] mt-1">
                Send us your enquiry and our store team at AB Super Market will get back to you promptly.
              </p>
            </div>

            {/* Success Banner */}
            {successResult && (
              <div className="mb-6 p-5 rounded-2xl bg-[#EDF4EC] border border-[#2E7658]/30 text-[#173F35]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2E7658] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-[#173F35]">Submission Successful!</h4>
                    <p className="text-sm text-[#454B46] leading-relaxed">
                      {successResult.message}
                    </p>
                    {successResult.enquiryNumber && (
                      <p className="text-xs font-mono font-bold text-[#173F35] bg-white inline-block px-2.5 py-1 rounded-md mt-2 border border-[#2E7658]/20">
                        Tracking Reference: {successResult.enquiryNumber}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Error Banner */}
            {apiError && (
              <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm font-semibold">{apiError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              
              {/* Full Name & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="full_name" className="block text-xs font-bold uppercase tracking-wider text-[#173F35] mb-1.5">
                    Full Name <span className="text-[#E56A22]">*</span>
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="e.g. Bala Subramaniyam"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-[#173F35] transition-all outline-none ${
                      errors.full_name
                        ? 'border-red-500 bg-red-50/50 focus:ring-2 focus:ring-red-200'
                        : 'border-[#173F35]/20 focus:border-[#2E7658] focus:ring-2 focus:ring-[#2E7658]/20 bg-[#F7F4EA]/50 focus:bg-white'
                    }`}
                  />
                  {errors.full_name && (
                    <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.full_name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#173F35] mb-1.5">
                    Phone Number <span className="text-[#E56A22]">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9791914224"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-[#173F35] transition-all outline-none ${
                      errors.phone
                        ? 'border-red-500 bg-red-50/50 focus:ring-2 focus:ring-red-200'
                        : 'border-[#173F35]/20 focus:border-[#2E7658] focus:ring-2 focus:ring-[#2E7658]/20 bg-[#F7F4EA]/50 focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Email & Subject Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#173F35] mb-1.5">
                    Email Address <span className="text-xs text-[#454B46]/70 font-normal lowercase">(optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="yourname@gmail.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-[#173F35] transition-all outline-none ${
                      errors.email
                        ? 'border-red-500 bg-red-50/50 focus:ring-2 focus:ring-red-200'
                        : 'border-[#173F35]/20 focus:border-[#2E7658] focus:ring-2 focus:ring-[#2E7658]/20 bg-[#F7F4EA]/50 focus:bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-[#173F35] mb-1.5">
                    Subject <span className="text-[#E56A22]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Bulk Grocery or Product Availability"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-[#173F35] transition-all outline-none ${
                      errors.subject
                        ? 'border-red-500 bg-red-50/50 focus:ring-2 focus:ring-red-200'
                        : 'border-[#173F35]/20 focus:border-[#2E7658] focus:ring-2 focus:ring-[#2E7658]/20 bg-[#F7F4EA]/50 focus:bg-white'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#173F35] mb-1.5">
                  Message / Enquiry Details <span className="text-[#E56A22]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you are looking for or any questions about visiting AB Super Market..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-[#173F35] transition-all outline-none resize-none ${
                    errors.message
                      ? 'border-red-500 bg-red-50/50 focus:ring-2 focus:ring-red-200'
                      : 'border-[#173F35]/20 focus:border-[#2E7658] focus:ring-2 focus:ring-[#2E7658]/20 bg-[#F7F4EA]/50 focus:bg-white'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Consent Checkbox */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded text-[#173F35] focus:ring-[#2E7658] border-[#173F35]/30 cursor-pointer accent-[#173F35]"
                  />
                  <span className="text-xs text-[#454B46] leading-normal">
                    I consent to having AB Super Market process my contact details to respond to this customer enquiry in accordance with the store privacy policy. <span className="text-[#E56A22]">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-xs text-red-600 mt-1 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.consent}
                  </p>
                )}
              </div>

              {/* Submit Button (Shiny Forest Green #173F35 -> Hover Fresh Green #2E7658) */}
              <div className="pt-2">
                <ShinyButton
                  type="submit"
                  disabled={submitting}
                  className="w-full px-8 py-4 rounded-2xl text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-[#E56A22]" />
                      <span>Submit Customer Enquiry</span>
                    </>
                  )}
                </ShinyButton>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#454B46] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#2E7658]" />
                <span>Your contact details are kept private and used only to reply to your store enquiry.</span>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
