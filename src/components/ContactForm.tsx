import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageSquare, Send, CheckCircle2, AlertCircle, Shield } from "lucide-react";
import { companyConfig } from "../config/company";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requestedServiceParam = searchParams.get("service");

  const servicesOptions = [
    "Residential Construction",
    "Commercial Construction",
    "Civil Construction",
    "Shuttering Work",
    "Shuttering Materials",
    "Adjustable Steel Props",
    "Welding Machine",
    "Cutting Machine",
    "JCB / Site Equipment",
    "Gitti / Aggregate",
    "Balu / Sand",
    "Morrum / Murum",
    "Shuttering Plywood",
    "Engineering Support",
    "General Enquiry"
  ];

  const resolveInitialService = (param: string | null) => {
    if (!param) return "Residential Construction";
    const exact = servicesOptions.find((opt) => opt.toLowerCase() === param.toLowerCase());
    if (exact) return exact;
    const partial = servicesOptions.find(
      (opt) =>
        param.toLowerCase().includes(opt.toLowerCase()) ||
        opt.toLowerCase().includes(param.toLowerCase())
    );
    return partial || param;
  };

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    service: resolveInitialService(requestedServiceParam),
    location: "",
    message: ""
  });

  useEffect(() => {
    if (requestedServiceParam) {
      setFormData((prev) => ({
        ...prev,
        service: resolveInitialService(requestedServiceParam)
      }));
    }
  }, [requestedServiceParam]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsApp, setSubmittedWhatsApp] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters.";
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, "");
    const indianPhoneRegex = /^(\+91)?[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!indianPhoneRegex.test(cleanPhone)) {
      newErrors.phone = "Please enter a valid 10-digit Indian mobile number (e.g., 9823792699).";
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.service) {
      newErrors.service = "Please select an enquiry category.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe your project, equipment, or material requirement.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please provide at least 10 characters detailing your requirement.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedMessage =
      `*New Corporate Enquiry - RSPM Infrastructure*\n\n` +
      `*Client Name:* ${formData.fullName.trim()}\n` +
      `*Contact Phone:* ${formData.phone.trim()}\n` +
      (formData.email.trim() ? `*Email:* ${formData.email.trim()}\n` : "") +
      `*Enquiry Category:* ${formData.service}\n` +
      (formData.location.trim() ? `*Site / Project Location:* ${formData.location.trim()}\n` : "") +
      `\n*Requirement / Message:*\n${formData.message.trim()}\n\n` +
      `_Sent via official website enquiry desk (${companyConfig.websiteDisplay})._`;

    const encodedText = encodeURIComponent(formattedMessage);
    const whatsappUrl = `${companyConfig.whatsappLink}?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedWhatsApp(true);
  };

  const selectOptions = servicesOptions.includes(formData.service)
    ? servicesOptions
    : [formData.service, ...servicesOptions];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-9">
      <div className="mb-6">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#9A6E20] mb-1.5">
          Direct Enquiry Desk
        </span>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2D4A]">
          Send a Project, Shuttering or Material Enquiry
        </h3>
        <p className="text-xs sm:text-sm text-[#526071] mt-1.5">
          Select your requirement category below. Your enquiry will be formatted cleanly and sent directly to our official WhatsApp desk ({companyConfig.whatsappDisplay}).
        </p>
      </div>

      {submittedWhatsApp && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">WhatsApp Message Window Opened</p>
            <p className="text-emerald-800 mt-0.5 text-xs">
              Your enquiry has been formatted and opened in WhatsApp. Please tap "Send" in WhatsApp to deliver your message to RSPM Infrastructure ({companyConfig.whatsappDisplay}).
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleWhatsAppSubmit} className="space-y-4 sm:space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Rajesh Sharma"
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                errors.fullName
                  ? "border-rose-400 bg-rose-50/30 focus-visible:ring-rose-500"
                  : "border-slate-300 focus-visible:border-[#B8862D] focus-visible:ring-[#B8862D]"
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Phone Number <span className="text-rose-600">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98237 92699"
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                errors.phone
                  ? "border-rose-400 bg-rose-50/30 focus-visible:ring-rose-500"
                  : "border-slate-300 focus-visible:border-[#B8862D] focus-visible:ring-[#B8862D]"
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Email Address <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. name@company.com"
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                errors.email
                  ? "border-rose-400 bg-rose-50/30 focus-visible:ring-rose-500"
                  : "border-slate-300 focus-visible:border-[#B8862D] focus-visible:ring-[#B8862D]"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="service" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Enquiry Category <span className="text-rose-600">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D] bg-white text-[#0F2D4A]"
            >
              {selectOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
            Site / Project Location <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Vasai, Thane, Mumbai Metropolitan Region, or Maharashtra"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D]"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
            Requirement Details <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Share construction scope, shuttering or prop quantities, equipment enquiry details, material type (gitti, balu, morrum, plywood), or site location..."
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 resize-y ${
              errors.message
                ? "border-rose-400 bg-rose-50/30 focus-visible:ring-rose-500"
                : "border-slate-300 focus-visible:border-[#B8862D] focus-visible:ring-[#B8862D]"
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="p-3.5 bg-[#FAF9F6] border border-slate-200/80 rounded-xl text-[11px] text-[#526071] flex items-start gap-2.5 leading-relaxed">
          <Shield className="w-4 h-4 text-[#B8862D] shrink-0 mt-0.5" />
          <span>
            <strong>Transparency Notice:</strong> Submitting this form compiles your details into a structured message directed to RSPM Infrastructure's authorized WhatsApp business desk ({companyConfig.whatsappDisplay}). For voice calls, dial {companyConfig.primaryPhoneDisplay}.
          </span>
        </div>

        <div>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-lg shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8862D]"
          >
            <MessageSquare className="w-4 h-4 text-[#4ADE80]" />
            <span>Submit Enquiry via WhatsApp</span>
            <Send className="w-3.5 h-3.5 ml-1 text-[#E4C578]" />
          </button>
        </div>
      </form>
    </div>
  );
};
