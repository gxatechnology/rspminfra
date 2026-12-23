import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageSquare, Send, CheckCircle2, AlertCircle, Shield } from "lucide-react";
import { companyConfig } from "../config/company";

export const enquiryTypes = [
  "Equipment Hire / Rental Enquiry",
  "Equipment Purchase Enquiry",
  "Shuttering Material Enquiry",
  "Building Material Enquiry",
  "Construction Service Enquiry",
  "General Enquiry"
] as const;

export const equipmentAndMaterialOptions = [
  "JCB / Backhoe Loader",
  "Welding Machine",
  "Cutting Machine",
  "Adjustable Steel Props",
  "Jack Munda / Prop Jacks",
  "Shuttering Support Pipes",
  "Construction Support Equipment",
  "Shuttering Work",
  "Shuttering Materials",
  "Shuttering Plywood",
  "Gitti / Aggregate",
  "Balu / Sand",
  "Morrum / Murum",
  "Residential Construction",
  "Commercial Construction",
  "Civil Construction",
  "Engineering Support",
  "General / Multiple Requirements"
] as const;

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  enquiryType: string;
  itemRequired: string;
  location: string;
  requiredDate: string;
  estimatedDuration: string;
  quantity: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  enquiryType?: string;
  itemRequired?: string;
  location?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get("enquiryType");
  const itemParam = searchParams.get("item") || searchParams.get("service");

  const resolveEnquiryType = (typeVal: string | null, itemVal: string | null): string => {
    if (typeVal) {
      const found = enquiryTypes.find((t) => t.toLowerCase() === typeVal.toLowerCase());
      if (found) return found;
    }
    if (itemVal) {
      const lower = itemVal.toLowerCase();
      if (lower.includes("jcb") || lower.includes("welding") || lower.includes("cutting") || lower.includes("equipment")) {
        return "Equipment Hire / Rental Enquiry";
      }
      if (lower.includes("shuttering") || lower.includes("prop") || lower.includes("munda")) {
        return "Shuttering Material Enquiry";
      }
      if (lower.includes("gitti") || lower.includes("balu") || lower.includes("morrum") || lower.includes("plywood")) {
        return "Building Material Enquiry";
      }
      if (lower.includes("construction") || lower.includes("engineering")) {
        return "Construction Service Enquiry";
      }
    }
    return "Equipment Hire / Rental Enquiry";
  };

  const resolveItem = (itemVal: string | null): string => {
    if (!itemVal) return "JCB / Backhoe Loader";
    const exact = equipmentAndMaterialOptions.find(
      (opt) => opt.toLowerCase() === itemVal.toLowerCase()
    );
    if (exact) return exact;
    const partial = equipmentAndMaterialOptions.find(
      (opt) =>
        itemVal.toLowerCase().includes(opt.toLowerCase()) ||
        opt.toLowerCase().includes(itemVal.toLowerCase())
    );
    return partial || itemVal;
  };

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    enquiryType: resolveEnquiryType(typeParam, itemParam),
    itemRequired: resolveItem(itemParam),
    location: "",
    requiredDate: "",
    estimatedDuration: "",
    quantity: "",
    message: ""
  });

  useEffect(() => {
    if (typeParam || itemParam) {
      setFormData((prev) => ({
        ...prev,
        enquiryType: resolveEnquiryType(typeParam, itemParam),
        itemRequired: itemParam ? resolveItem(itemParam) : prev.itemRequired
      }));
    }
  }, [typeParam, itemParam]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);

  const isRentalEnquiry = formData.enquiryType === "Equipment Hire / Rental Enquiry";
  const isMaterialOrPurchaseEnquiry =
    formData.enquiryType === "Building Material Enquiry" ||
    formData.enquiryType === "Shuttering Material Enquiry" ||
    formData.enquiryType === "Equipment Purchase Enquiry";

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

    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type.";
    }

    if (!formData.itemRequired) {
      newErrors.itemRequired = "Please select an equipment, material, or service.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Please enter your site or project location.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please provide your requirement details.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please share at least 10 characters describing your requirement.";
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

    const lines = [
      `*New Enquiry - RSPM Infrastructure Private Limited*`,
      ``,
      `*Customer Name:* ${formData.fullName.trim()}`,
      `*Customer Phone:* ${formData.phone.trim()}`,
      ...(formData.email.trim() ? [`*Email:* ${formData.email.trim()}`] : []),
      `*Enquiry Type:* ${formData.enquiryType}`,
      `*Selected Equipment / Material:* ${formData.itemRequired}`,
      `*Project Location:* ${formData.location.trim()}`,
      ...(formData.requiredDate.trim() ? [`*Required Date:* ${formData.requiredDate.trim()}`] : []),
      ...(isRentalEnquiry && formData.estimatedDuration.trim()
        ? [`*Estimated Duration:* ${formData.estimatedDuration.trim()}`]
        : []),
      ...(isMaterialOrPurchaseEnquiry && formData.quantity.trim()
        ? [`*Estimated Quantity:* ${formData.quantity.trim()}`]
        : []),
      ``,
      `*Additional Requirement:*`,
      formData.message.trim(),
      ``,
      `_Prepared via ${companyConfig.websiteDisplay} enquiry desk._`
    ];

    const encodedText = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `${companyConfig.whatsappLink}?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setOpenedWhatsApp(true);
  };

  const itemDropdownOptions: string[] = equipmentAndMaterialOptions.includes(
    formData.itemRequired as (typeof equipmentAndMaterialOptions)[number]
  )
    ? [...equipmentAndMaterialOptions]
    : [formData.itemRequired, ...equipmentAndMaterialOptions];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-9">
      <div className="mb-6">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#9A6E20] mb-1.5">
          Direct WhatsApp Enquiry Desk
        </span>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2D4A]">
          Equipment, Shuttering, Materials &amp; Construction Enquiry
        </h3>
        <p className="text-xs sm:text-sm text-[#526071] mt-1.5">
          Complete your enquiry details below. Submitting opens WhatsApp ({companyConfig.whatsappDisplay}) with your formatted message—please press <strong>Send</strong> inside WhatsApp to deliver your enquiry.
        </p>
      </div>

      {openedWhatsApp && (
        <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#9A6E20] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">WhatsApp Draft Ready — Press Send in WhatsApp</p>
            <p className="text-amber-900 mt-0.5 text-xs leading-relaxed">
              Your enquiry has been formatted into WhatsApp for {companyConfig.whatsappDisplay}. Please review the message and tap <strong>Send</strong> in WhatsApp to complete submission. No automated backend storage is used.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleWhatsAppSubmit} className="space-y-4 sm:space-y-5" noValidate>
        {/* Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Customer Name <span className="text-rose-600">*</span>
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
              Customer Phone <span className="text-rose-600">*</span>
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

        {/* Enquiry Type & Equipment / Material Required */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="enquiryType" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Enquiry Type <span className="text-rose-600">*</span>
            </label>
            <select
              id="enquiryType"
              name="enquiryType"
              value={formData.enquiryType}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D] bg-white text-[#0F2D4A]"
            >
              {enquiryTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="itemRequired" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Equipment or Material Required <span className="text-rose-600">*</span>
            </label>
            <select
              id="itemRequired"
              name="itemRequired"
              value={formData.itemRequired}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D] bg-white text-[#0F2D4A]"
            >
              {itemDropdownOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Location & Required Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="location" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Project Location <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Vasai, Thane, Maharashtra"
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                errors.location
                  ? "border-rose-400 bg-rose-50/30 focus-visible:ring-rose-500"
                  : "border-slate-300 focus-visible:border-[#B8862D] focus-visible:ring-[#B8862D]"
              }`}
            />
            {errors.location && (
              <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.location}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="requiredDate" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
              Required Date <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="date"
              id="requiredDate"
              name="requiredDate"
              value={formData.requiredDate}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D] bg-white text-[#0F2D4A]"
            />
          </div>
        </div>

        {/* Conditional Fields: Duration for Rental OR Quantity for Material / Shuttering / Purchase */}
        {(isRentalEnquiry || isMaterialOrPurchaseEnquiry) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {isRentalEnquiry && (
              <div>
                <label htmlFor="estimatedDuration" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
                  Estimated Duration <span className="text-slate-400 font-normal">(Hours / Days / Months)</span>
                </label>
                <input
                  type="text"
                  id="estimatedDuration"
                  name="estimatedDuration"
                  value={formData.estimatedDuration}
                  onChange={handleChange}
                  placeholder="e.g. 6 hours, 4 days, or 1 month"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D]"
                />
              </div>
            )}

            {isMaterialOrPurchaseEnquiry && (
              <div>
                <label htmlFor="quantity" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
                  Estimated Quantity <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 2 brass, 100 props, 40 sheets"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#B8862D] focus-visible:ring-2 focus-visible:ring-[#B8862D]"
                />
              </div>
            )}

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
          </div>
        )}

        {!isRentalEnquiry && !isMaterialOrPurchaseEnquiry && (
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
        )}

        {/* Additional Requirements */}
        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#0F2D4A] uppercase tracking-wider mb-1.5">
            Additional Requirements <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Share site access notes, work scope, shuttering specifications, or material details..."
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
            <strong>Availability &amp; Enquiry Notice:</strong> Equipment hire, shuttering availability, and building material supply are confirmed upon review by our team. Submitting opens WhatsApp ({companyConfig.whatsappDisplay}) where you must tap <strong>Send</strong>. For direct calls, dial {companyConfig.primaryPhoneDisplay}.
          </span>
        </div>

        <div>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-lg shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8862D]"
          >
            <MessageSquare className="w-4 h-4 text-[#4ADE80]" />
            <span>Open Enquiry in WhatsApp</span>
            <Send className="w-3.5 h-3.5 ml-1 text-[#E4C578]" />
          </button>
        </div>
      </form>
    </div>
  );
};
