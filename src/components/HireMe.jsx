import React, { useState } from 'react';
import { Check, X, Copy } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';

export default function HireMe() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roles: '',
    projectDetails: '',
  });

  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const generateDraft = () => {
    const subject = `Propuesta de Contratación: ${formData.name || 'Nuevo Proyecto'}${formData.roles ? ' - ' + formData.roles : ''}`;
    const body = `Hola Simon,

Me pongo en contacto a través de tu portfolio para presentarte una propuesta laboral / proyecto.

📋 DATOS DE CONTACTO:
• Nombre / Empresa: ${formData.name}
• Email de respuesta: ${formData.email}
• Teléfono: ${formData.phone || 'No especificado'}
• Rol / Servicio de interés: ${formData.roles || 'Desarrollo Full Stack'}

📝 DETALLES DEL PROYECTO / REQUERIMIENTO:
${formData.projectDetails}

---------------------------------------
Enviado desde el portfolio de Simon Flomenboim.`;

    return { subject, body };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.projectDetails.trim()) {
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
      }, 3500);
      return;
    }

    try {
      const { subject, body } = generateDraft();
      const mailtoLink = `mailto:${portfolioConfig.contactEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;
      setStatus('sent');

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
      }, 3500);
    }
  };

  const copyDraftToClipboard = () => {
    const { subject, body } = generateDraft();
    const fullText = `Asunto: ${subject}\n\n${body}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hire-me" className="py-24 relative bg-[#0b0d12] border-t border-white/5">
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Hire Me
          </h2>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Name or company name <span className="text-blue-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej. Acme Corp o Juan Pérez"
                className="w-full bg-transparent border-b border-white/20 pb-3 pt-1 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-base"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Email <span className="text-blue-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="ejemplo@correo.com"
                className="w-full bg-transparent border-b border-white/20 pb-3 pt-1 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-2">
              <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+54 9 11 ..."
                className="w-full bg-transparent border-b border-white/20 pb-3 pt-1 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-base"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="roles" className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Role/s in question, Service of interest
              </label>
              <input
                type="text"
                id="roles"
                name="roles"
                value={formData.roles}
                onChange={handleChange}
                placeholder="Frontend, Backend, Full Stack, Game Dev..."
                className="w-full bg-transparent border-b border-white/20 pb-3 pt-1 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="projectDetails" className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">
              Project details, Work related issues, etc. <span className="text-blue-500">*</span>
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              rows={5}
              required
              value={formData.projectDetails}
              onChange={handleChange}
              placeholder="Describí los requerimientos del proyecto, objetivos, plazos estimados o cualquier consulta..."
              className="w-full bg-transparent border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-base resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <button
              type="button"
              onClick={copyDraftToClipboard}
              className="text-xs text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors order-2 sm:order-1"
            >
              <Copy size={14} />
              <span>{copied ? '¡Borrador copiado al portapapeles!' : 'Copiar borrador de contratación'}</span>
            </button>

            <div className="w-full sm:w-auto flex justify-end order-1 sm:order-2">
              {status === 'idle' && (
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-bold text-sm rounded-lg hover:bg-gray-200 transition-all duration-200 shadow-md hover:scale-105"
                >
                  Send
                </button>
              )}

              {status === 'error' && (
                <div
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#e11d48] text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 shadow-lg animate-shake"
                >
                  <span>Error Sending</span>
                  <X size={18} className="stroke-[3]" />
                </div>
              )}

              {status === 'sent' && (
                <div
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#16a34a] text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Sent</span>
                  <Check size={18} className="stroke-[3]" />
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
