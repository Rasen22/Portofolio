// Footer Logic — Aligned with Real Contact Data
import React from 'react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';
import { CONTACT_INFO } from './Logic_contactPage';

export interface SocialLinkItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
  label: string;
}

export const socialLinks: SocialLinkItem[] = [
  { name: 'GitHub', icon: FaGithub, url: CONTACT_INFO.github, label: 'Visit GitHub profile' },
  { name: 'LinkedIn', icon: FaLinkedinIn, url: CONTACT_INFO.linkedin, label: 'Connect on LinkedIn' },
  { name: 'WhatsApp', icon: FaWhatsapp, url: CONTACT_INFO.whatsappUrl, label: 'Chat on WhatsApp' },
  { name: 'Instagram', icon: FaInstagram, url: CONTACT_INFO.instagram, label: 'Follow on Instagram' },
  { name: 'Email', icon: HiOutlineMail, url: `mailto:${CONTACT_INFO.email}`, label: 'Send an email' },
];

export const footerNavLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Experience', href: '/experience' },
  { name: 'Projects', href: '/project' },
  { name: 'Contact', href: '/contact' },
];

export const footerData = {
  socialTitle: "Let's Connect & Build Something Remarkable",
  copyrightName: 'Farhan Rasendriya',
};

export const useFooterLogic = () => {
  const currentYear = new Date().getFullYear();
  return {
    footerData,
    currentYear,
  };
};

const logicFooter = { footerData, socialLinks, footerNavLinks, useFooterLogic };

export default logicFooter;
