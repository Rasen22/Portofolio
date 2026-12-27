// Contact Page Logic — Real Contact Constants & WhatsApp Integration
'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ContactFormData, ContactFormState } from '@/types/contact';

export const CONTACT_INFO = {
  email: 'farhanrasendriya2204@gmail.com',
  whatsappDisplay: '+62 852-8280-8785',
  whatsappNumber: '6285282808785',
  whatsappUrl: 'https://wa.me/6285282808785',
  location: 'Jakarta Selatan, Indonesia',
  responseTime: 'Reply within 24 hours',
  availability: 'Open for Freelance & Full-Time',
  github: 'https://github.com/Rasen22',
  linkedin: 'https://www.linkedin.com/in/farhan-rasendriya-319718352',
  instagram: 'https://www.instagram.com/farhan_rasen22/',
  cvUrl: '/Assets/CV Farhan Rasendriya.pdf',
};

export const contactPageData = {
  index: '05',
  eyebrow: 'Get In Touch',
  title: "Let's Build Something",
  highlight: 'Extraordinary',
  subtitle:
    "Have a project idea, internship, or full-time role in mind? Drop a message below and let's turn your vision into a smooth digital experience.",
  formFields: [
    { id: 'fullName' as const, label: 'FULL NAME', placeholder: 'John Doe', type: 'text', required: true },
    { id: 'email' as const, label: 'EMAIL ADDRESS', placeholder: 'hello@example.com', type: 'email', required: true },
    { id: 'subject' as const, label: 'SUBJECT', placeholder: 'New Project Proposal', type: 'text', required: true },
    { id: 'message' as const, label: 'MESSAGE', placeholder: 'Tell me about your vision, timeline, and goals...', type: 'textarea', required: true },
  ],
  buttonText: 'Send via WhatsApp',
  helperText: 'Submitting opens WhatsApp with your formatted message ready to send.',
};

export const useContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formState, setFormState] = useState<ContactFormState>({
    isSubmitting: false,
    isSuccess: false,
    error: null,
  });

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (formState.error) {
        setFormState((prev) => ({ ...prev, error: null }));
      }
    },
    [formState.error]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
        setFormState({ isSubmitting: false, isSuccess: false, error: 'Please fill in all fields before sending.' });
        return;
      }

      setFormState({ isSubmitting: true, isSuccess: false, error: null });

      const message = encodeURIComponent(
        `Hi Farhan, I'm ${formData.fullName} (${formData.email}).\nSubject: ${formData.subject}\n\n${formData.message}`
      );
      const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${message}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      const t1 = setTimeout(() => {
        setFormState({ isSubmitting: false, isSuccess: true, error: null });
        setFormData({ fullName: '', email: '', subject: '', message: '' });
        const t2 = setTimeout(() => {
          setFormState((prev) => ({ ...prev, isSuccess: false }));
        }, 4000);
        timersRef.current.push(t2);
      }, 400);
      timersRef.current.push(t1);
    },
    [formData]
  );

  const isFormValid = Boolean(
    formData.fullName.trim() &&
      formData.email.trim() &&
      formData.subject.trim() &&
      formData.message.trim()
  );

  return {
    formData,
    formState,
    handleInputChange,
    handleSubmit,
    isFormValid,
    contactPageData,
  };
};
