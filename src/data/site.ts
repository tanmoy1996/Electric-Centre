import {
  FaBolt,
  FaBuildingShield,
  FaHelmetSafety,
  FaScrewdriverWrench,
  FaTowerBroadcast,
} from 'react-icons/fa6';
import { FaDraftingCompass } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export type ServiceItem = {
  title: string;
  description: string;
  icon: IconType;
};

export type StatItem = {
  value: number;
  suffix: string;
  label: string;
};

export type ProjectItem = {
  title: string;
  category: 'Government' | 'Consulate' | 'Education' | 'Industrial' | 'Infrastructure';
  location: string;
  summary: string;
};

export const siteConfig = {
  company: 'Electric Center',
  tagline: 'Powering Infrastructure. Delivering Trust Since 1989.',
  founded: '1989',
  founder: 'Tapan Kumar Barash',
  address: '13B, Dhirendranath Ghosh Road, Kolkata - 700025',
  email: 'electriccentre.tapan@gmail.com',
  phone: '+91 9331026716',
  phoneHref: 'tel:+919331026716',
  whatsappHref: 'https://wa.me/919331026716',
  gstin: '19AFOPB0369Q1ZU',
  pan: 'AFOPB0369Q',
  serviceAreas: ['Kolkata', 'West Bengal', 'Odisha', 'Jharkhand', 'Bihar', 'Sikkim'],
  websiteUrl: 'https://electric-center.netlify.app',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export const services: ServiceItem[] = [
  {
    title: 'High Tension Systems',
    description: 'Execution of HT infrastructure, substation coordination, and power distribution systems for critical facilities.',
    icon: FaTowerBroadcast,
  },
  {
    title: 'Low Tension Systems',
    description: 'Reliable LT networks, distribution boards, cabling, and end-point power systems built for operational continuity.',
    icon: FaBolt,
  },
  {
    title: 'Panel Design & Engineering',
    description: 'Custom-engineered electrical panels designed for safety, maintainability, and project-specific performance.',
    icon: FaDraftingCompass,
  },
  {
    title: 'Electrical Installation',
    description: 'End-to-end installations for commercial, institutional, industrial, and public-sector infrastructure projects.',
    icon: FaScrewdriverWrench,
  },
  {
    title: 'Electrical Planning & Design',
    description: 'Front-loaded design support, load planning, and implementation strategy aligned with codes and delivery timelines.',
    icon: FaBuildingShield,
  },
  {
    title: 'Maintenance & Project Management',
    description: 'Preventive maintenance, operational support, vendor coordination, and disciplined project management oversight.',
    icon: FaHelmetSafety,
  },
];

export const stats: StatItem[] = [
  { value: 35, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '+', label: 'Clients Served' },
  { value: 1, suffix: '', label: 'Government Licensed Contractor' },
];

export const clients = [
  'American Consulate Kolkata',
  'British Deputy High Commission',
  'British Council',
  'Consulate General of Japan',
  'Australian Consulate',
  'CESC',
  'WBSEDCL',
  'Bharat Petroleum',
  'Kolkata Metro Railway',
  'Kolkata Municipal Corporation',
  'IMI Kolkata',
  'Sri Sri Academy',
  'RAWMET',
];

export const whyChooseUs = [
  'Government licensed and compliance-focused execution for regulated environments.',
  'Trusted by consulates, public infrastructure bodies, and institutional stakeholders.',
  '35+ years of delivery discipline across design, installation, maintenance, and upgrades.',
  'Field teams aligned to safety, documentation rigor, and schedule accountability.',
];

export const safetyPoints = [
  'Execution aligned with standard electrical safety practices and site-specific permit workflows.',
  'Documentation-driven handover process with coordination support for inspections and approvals.',
  'Preventive planning to reduce downtime, rework, and on-site risk exposure.',
];

export const projects: ProjectItem[] = [
  {
    title: 'Diplomatic Infrastructure Upgrades',
    category: 'Consulate',
    location: 'Kolkata',
    summary: 'Power system upgrades, internal distribution enhancements, and lifecycle support for diplomatic premises.',
  },
  {
    title: 'Transit Electrical Systems',
    category: 'Infrastructure',
    location: 'Kolkata Metro Railway',
    summary: 'Installation and coordination for mission-critical electrical systems supporting transit infrastructure.',
  },
  {
    title: 'Campus Power Modernization',
    category: 'Education',
    location: 'IMI Kolkata & Sri Sri Academy',
    summary: 'Electrical planning, panel work, and safe implementation for educational campuses and facilities.',
  },
  {
    title: 'Industrial Utility Execution',
    category: 'Industrial',
    location: 'Eastern India',
    summary: 'Maintenance-led execution and distribution works for industrial power continuity and expansion projects.',
  },
  {
    title: 'Municipal Services Support',
    category: 'Government',
    location: 'Kolkata Municipal Corporation',
    summary: 'Structured electrical work packages delivered for public-facing civic infrastructure environments.',
  },
  {
    title: 'Energy Distribution Coordination',
    category: 'Government',
    location: 'CESC & WBSEDCL',
    summary: 'Distribution-oriented electrical works delivered with compliance awareness and dependable field execution.',
  },
];

export const certifications = [
  'Government Licensed Electrical Contractor',
  '35+ years of continuously delivered electrical contracting services',
  'Experience serving public-sector, diplomatic, educational, and industrial stakeholders',
  'Operational focus on safety, execution quality, and code-conscious delivery',
];

export const testimonials = [
  {
    quote: 'Electric Center brings the confidence of an experienced contractor with the discipline expected on high-accountability sites.',
    name: 'Infrastructure Consultant',
    role: 'Public Sector Projects',
  },
  {
    quote: 'Their execution style is methodical, responsive, and aligned with the realities of institutional operations.',
    name: 'Facilities Administrator',
    role: 'Educational Client',
  },
  {
    quote: 'The team demonstrates strong field coordination and dependable delivery under practical project constraints.',
    name: 'Engineering Partner',
    role: 'Industrial Projects',
  },
];

export const faqs = [
  {
    question: 'What kinds of clients does Electric Center typically serve?',
    answer:
      'Electric Center works with government organizations, consulates, educational institutions, industrial facilities, and commercial infrastructure stakeholders.',
  },
  {
    question: 'Which regions does the company serve?',
    answer:
      'The company serves Kolkata and projects across West Bengal, Odisha, Jharkhand, Bihar, and Sikkim.',
  },
  {
    question: 'What services are available from project planning to execution?',
    answer:
      'Services span planning and design, panel engineering, high and low tension systems, installation, maintenance, and project management.',
  },
  {
    question: 'How can a project inquiry be submitted?',
    answer:
      'You can call directly, send an email, message on WhatsApp, or use the Netlify-powered contact form on the website.',
  },
];
