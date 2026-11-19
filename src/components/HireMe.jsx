import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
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
    const subject = `Propuesta de Contratación: ${formData.name || 'Nuevo Proyecto'}${
      formData.roles ? ' - ' + formData.roles : ''
    }`;
    const body = `Hola Simon,

Me pongo en contacto a través de tu portfolio para presentarte una propuesta laboral / proyecto.

DATOS DE CONTACTO:
• Nombre / Empresa: ${formData.name}
• Email de respuesta: ${formData.email}
• Teléfono: ${formData.phone || 'No especificado'}
• Rol / Servicio de interés: ${formData.roles || 'Desarrollo Full Stack'}

DETALLES DEL PROYECTO / REQUERIMIENTO:
${formData.projectDetails}

---------------------------------------
Enviado desde el portfolio de Simon Flomenboim.`;

    return { subject, body };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.projectDetails.trim()
    ) {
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

  return (
    <section id="hire-me" className="hire-me">
      <div className="hire-me__container">
        <div className="hire-me__header">
          <h2 className="hire-me__title">Hire Me</h2>
        </div>

        <form onSubmit={handleSubmit} className="hire-me__form" noValidate>
          <div className="hire-me__form-grid">
            <div className="hire-me__form-group">
              <label htmlFor="name" className="hire-me__label">
                Name or company name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name or company name"
                autoComplete="name"
                className="hire-me__input"
              />
            </div>

            <div className="hire-me__form-group">
              <label htmlFor="email" className="hire-me__label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                autoComplete="email"
                className="hire-me__input"
              />
            </div>
          </div>

          <div className="hire-me__form-grid">
            <div className="hire-me__form-group">
              <label htmlFor="phone" className="hire-me__label">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                autoComplete="tel"
                className="hire-me__input"
              />
            </div>

            <div className="hire-me__form-group">
              <label htmlFor="roles" className="hire-me__label">
                Role/s in question, Service of interest
              </label>
              <input
                type="text"
                id="roles"
                name="roles"
                value={formData.roles}
                onChange={handleChange}
                placeholder="Role/s in question, Service of interest"
                className="hire-me__input"
              />
            </div>
          </div>

          <div className="hire-me__form-group">
            <label htmlFor="projectDetails" className="hire-me__label">
              Project details, Work related issues, etc.
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              rows={6}
              value={formData.projectDetails}
              onChange={handleChange}
              placeholder="Project details, Work related issues, etc."
              className="hire-me__textarea"
            />
          </div>

          <div className="hire-me__actions">
            <div className="hire-me__submit">
              {status === 'idle' && (
                <button type="submit" className="hire-me__submit-button">
                  Send
                </button>
              )}

              {status === 'error' && (
                <div className="hire-me__error" role="alert">
                  <span>Error Sending</span>
                  <X size={18} />
                </div>
              )}

              {status === 'sent' && (
                <div className="hire-me__success" role="status">
                  <span>Sent</span>
                  <Check size={18} />
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
