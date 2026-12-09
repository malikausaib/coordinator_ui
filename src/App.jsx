import React, { useState, useMemo, Component } from 'react';
import {
  LayoutDashboard, User, Briefcase, Award, FileText, Trophy,
  Bell, Palette, Settings, LogOut, Search, Menu, X,
  Upload, Send, Mail, Shield, Users, Info,
  Eye, EyeOff, Download, Plus, FileCheck, ChevronRight, Check, ArrowUpRight, Lock
} from 'lucide-react';

// Stable inline SVG icons (avoids breaking changes across lucide-react versions)
const BarChart3 = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </svg>
);

const Code2 = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);

const CheckCircle2 = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const AlertCircle = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Sliders = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="2" y1="14" x2="6" y2="14" />
    <line x1="10" y1="8" x2="14" y2="8" />
    <line x1="18" y1="16" x2="22" y2="16" />
  </svg>
);

const Github = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// 1. ARCHITECTURAL THEME SYSTEM (3 Standard + 5 Cinematic Superhero Worlds)
// ============================================================================
const THEMES = {
  normal: {
    id: 'normal',
    name: 'Normal',
    category: 'Standard',
    subtitle: 'Institutional Slate & Cobalt',
    isDark: false,
    isHero: false,
    canvas: 'bg-[#F8F9FB]',
    surface: 'bg-white',
    subtle: 'bg-[#F3F4F6]',
    hoverRow: 'hover:bg-[#F8FAFC]',
    border: 'border-[#E5E7EB]',
    textPrimary: 'text-[#0F172A]',
    textSecondary: 'text-[#475569]',
    textMuted: 'text-[#64748B]',
    btnPrimary: 'bg-[#0F172A] hover:bg-[#1E293B] text-white',
    btnAccent: 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white',
    accentText: 'text-[#1D4ED8]',
    activeNav: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    radius: 'rounded-lg',
    strokePrimary: '#1D4ED8',
    strokeSecondary: '#94A3B8',
    swatches: ['#F8F9FB', '#FFFFFF', '#1D4ED8', '#0F172A'],
    fontDisplay: '',
    cardClass: '',
    hudLabel: ''
  },
  light: {
    id: 'light',
    name: 'Light',
    category: 'Standard',
    subtitle: 'High-Clarity Pure White',
    isDark: false,
    isHero: false,
    canvas: 'bg-white',
    surface: 'bg-white',
    subtle: 'bg-[#F4F4F5]',
    hoverRow: 'hover:bg-[#FAFAFA]',
    border: 'border-[#E4E4E7]',
    textPrimary: 'text-[#09090B]',
    textSecondary: 'text-[#52525B]',
    textMuted: 'text-[#71717A]',
    btnPrimary: 'bg-[#18181B] hover:bg-[#27272A] text-white',
    btnAccent: 'bg-[#18181B] hover:bg-[#27272A] text-white',
    accentText: 'text-[#09090B]',
    activeNav: 'bg-[#F4F4F5] text-[#09090B] border-[#D4D4D8]',
    radius: 'rounded-md',
    strokePrimary: '#18181B',
    strokeSecondary: '#A1A1AA',
    swatches: ['#FFFFFF', '#F4F4F5', '#18181B', '#71717A'],
    fontDisplay: '',
    cardClass: '',
    hudLabel: ''
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    category: 'Standard',
    subtitle: 'Precision Carbon & Blue',
    isDark: true,
    isHero: false,
    canvas: 'bg-[#09090B]',
    surface: 'bg-[#111113]',
    subtle: 'bg-[#18181B]',
    hoverRow: 'hover:bg-[#18181B]',
    border: 'border-[#27272A]',
    textPrimary: 'text-[#FAFAFA]',
    textSecondary: 'text-[#A1A1AA]',
    textMuted: 'text-[#71717A]',
    btnPrimary: 'bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B]',
    btnAccent: 'bg-[#2563EB] hover:bg-[#3B82F6] text-white',
    accentText: 'text-[#60A5FA]',
    activeNav: 'bg-[#18181B] text-[#FAFAFA] border-[#3F3F46]',
    radius: 'rounded-lg',
    strokePrimary: '#3B82F6',
    strokeSecondary: '#52525B',
    swatches: ['#09090B', '#111113', '#3B82F6', '#FAFAFA'],
    fontDisplay: '',
    cardClass: '',
    hudLabel: ''
  },
  spiderman: {
    id: 'spiderman',
    name: 'Spider-Man',
    category: 'Superhero World',
    subtitle: 'Nocturnal Queens Rooftop & Web-Tech',
    isDark: true,
    isHero: true,
    canvas: 'bg-[#070B16]',
    surface: 'bg-[#0D1527]/90 backdrop-blur-md',
    subtle: 'bg-[#131F3A]/90',
    hoverRow: 'hover:bg-[#182647]/80',
    border: 'border-[#E11D2E]/40',
    textPrimary: 'text-[#F8FAFC]',
    textSecondary: 'text-[#CBD5E1]',
    textMuted: 'text-[#94A3B8]',
    btnPrimary: 'bg-[#E11D2E] hover:bg-[#BE123C] text-white shadow-[0_0_15px_rgba(225,29,46,0.35)]',
    btnAccent: 'bg-[#1D63ED] hover:bg-[#1D4ED8] text-white',
    accentText: 'text-[#F43F5E]',
    activeNav: 'bg-[#E11D2E]/20 text-[#FF4D5E] border-[#E11D2E]/70',
    radius: 'rounded-sm',
    strokePrimary: '#E11D2E',
    strokeSecondary: '#1D63ED',
    swatches: ['#070B16', '#E11D2E', '#1D63ED', '#F8FAFC'],
    fontDisplay: 'hero-font-spidey',
    cardClass: 'hero-card-spidey',
    hudLabel: 'SPIDER-NET // QUEENS GRID · SEC AO1'
  },
  ironman: {
    id: 'ironman',
    name: 'Iron Man',
    category: 'Superhero World',
    subtitle: 'J.A.R.V.I.S. / Stark Holographic HUD',
    isDark: true,
    isHero: true,
    canvas: 'bg-[#040810]',
    surface: 'bg-[#060F1C]/85 backdrop-blur-md',
    subtle: 'bg-[#0A192F]/85',
    hoverRow: 'hover:bg-[#0E2442]/80',
    border: 'border-[#00E5FF]/35',
    textPrimary: 'text-[#E6F9FF]',
    textSecondary: 'text-[#9ADBE8]',
    textMuted: 'text-[#5C93A6]',
    btnPrimary: 'bg-[#00E5FF] hover:bg-[#00B8D4] text-[#040810] font-bold shadow-[0_0_18px_rgba(0,229,255,0.4)]',
    btnAccent: 'bg-[#DC2626] hover:bg-[#B91C1C] text-white',
    accentText: 'text-[#00E5FF]',
    activeNav: 'bg-[#00E5FF]/15 text-[#00E5FF] border-[#00E5FF]/70',
    radius: 'rounded-none',
    strokePrimary: '#00E5FF',
    strokeSecondary: '#F5B041',
    swatches: ['#040810', '#00E5FF', '#DC2626', '#F5B041'],
    fontDisplay: 'hero-font-ironman',
    cardClass: 'hero-card-ironman',
    hudLabel: 'J.A.R.V.I.S. // MARK LXXXV HUD · SEC AO1'
  },
  strange: {
    id: 'strange',
    name: 'Doctor Strange',
    category: 'Superhero World',
    subtitle: 'Sanctum Sanctorum & Eldritch Arts',
    isDark: true,
    isHero: true,
    canvas: 'bg-[#090514]',
    surface: 'bg-[#130B24]/88 backdrop-blur-md',
    subtle: 'bg-[#1D1236]/88',
    hoverRow: 'hover:bg-[#261747]/80',
    border: 'border-[#FBBF24]/35',
    textPrimary: 'text-[#FEF3C7]',
    textSecondary: 'text-[#DDD6FE]',
    textMuted: 'text-[#A78BFA]',
    btnPrimary: 'bg-[#FF6B1A] hover:bg-[#EA580C] text-white shadow-[0_0_18px_rgba(255,107,26,0.4)]',
    btnAccent: 'bg-[#10B981] hover:bg-[#059669] text-white',
    accentText: 'text-[#FF8A3D]',
    activeNav: 'bg-[#FF6B1A]/20 text-[#FBBF24] border-[#FF6B1A]/75',
    radius: 'rounded-md',
    strokePrimary: '#FF6B1A',
    strokeSecondary: '#FBBF24',
    swatches: ['#090514', '#FF6B1A', '#FBBF24', '#10B981'],
    fontDisplay: 'hero-font-strange',
    cardClass: 'hero-card-strange',
    hudLabel: 'SANCTUM SANCTORUM // ASTRAL ARCHIVE · SEC AO1'
  },
  panther: {
    id: 'panther',
    name: 'Black Panther',
    category: 'Superhero World',
    subtitle: 'Wakanda Golden City & Vibranium OS',
    isDark: true,
    isHero: true,
    canvas: 'bg-[#05040A]',
    surface: 'bg-[#0F0B1A]/90 backdrop-blur-md',
    subtle: 'bg-[#181129]/90',
    hoverRow: 'hover:bg-[#22183A]/80',
    border: 'border-[#A855F7]/40',
    textPrimary: 'text-[#F5F3FF]',
    textSecondary: 'text-[#D8B4FE]',
    textMuted: 'text-[#9382B8]',
    btnPrimary: 'bg-[#9333EA] hover:bg-[#7E22CE] text-white shadow-[0_0_18px_rgba(168,85,247,0.45)]',
    btnAccent: 'bg-[#D4AF37] hover:bg-[#B5942B] text-[#05040A]',
    accentText: 'text-[#C084FC]',
    activeNav: 'bg-[#A855F7]/20 text-[#D8B4FE] border-[#A855F7]/80',
    radius: 'rounded-sm',
    strokePrimary: '#A855F7',
    strokeSecondary: '#D4AF37',
    swatches: ['#05040A', '#A855F7', '#D4AF37', '#100C1C'],
    fontDisplay: 'hero-font-panther',
    cardClass: 'hero-card-panther',
    hudLabel: 'SHURI LABS // KIMOYO VIBRANIUM OS · SEC AO1'
  },
  thor: {
    id: 'thor',
    name: 'Thor',
    category: 'Superhero World',
    subtitle: 'Asgardian Realm of Thunder & Bifrost',
    isDark: true,
    isHero: true,
    canvas: 'bg-[#040A17]',
    surface: 'bg-[#091326]/90 backdrop-blur-md',
    subtle: 'bg-[#10203E]/90',
    hoverRow: 'hover:bg-[#152B52]/80',
    border: 'border-[#38BDF8]/40',
    textPrimary: 'text-[#F0F9FF]',
    textSecondary: 'text-[#BAE6FD]',
    textMuted: 'text-[#7DD3FC]/70',
    btnPrimary: 'bg-[#00D4FF] hover:bg-[#0EA5E9] text-[#040A17] font-bold shadow-[0_0_18px_rgba(0,212,255,0.45)]',
    btnAccent: 'bg-[#EAB308] hover:bg-[#CA8A04] text-[#040A17]',
    accentText: 'text-[#38BDF8]',
    activeNav: 'bg-[#38BDF8]/20 text-[#7DD3FC] border-[#38BDF8]/80',
    radius: 'rounded-sm',
    strokePrimary: '#00D4FF',
    strokeSecondary: '#EAB308',
    swatches: ['#040A17', '#00D4FF', '#CBD5E1', '#EAB308'],
    fontDisplay: 'hero-font-thor',
    cardClass: 'hero-card-thor',
    hudLabel: 'ASGARD // BIFROST COMMAND · SEC AO1'
  }
};

// ============================================================================
// 2. DOMAIN DATA & AUTOMATED SCORING ENGINE (Section AO1 & Multi-Section)
// ============================================================================
const ROLE_META = {
  student: {
    label: 'Student',
    portalTitle: 'Student Placement Portal',
    badgeText: 'II Year · Section AO1',
    sessionId: 'RA2511026010905'
  },
  coordinator: {
    label: 'Placement Coordinator',
    portalTitle: 'Coordinator Verification Desk',
    badgeText: 'Section AO1 · Faculty Lead',
    sessionId: 'COORD-AO1-01'
  },
  admin: {
    label: 'Super Admin',
    portalTitle: 'Institutional Governance Console',
    badgeText: 'System Administrator',
    sessionId: 'ADMIN-01'
  }
};

const DEVELOPERS = [
  {
    name: 'Malik Mohmmad Ausaib',
    initials: 'MA',
    role: 'Lead Developer & UI Architect',
    group: 'II Year · Section AO1',
    bio: 'Architected the Placement Metrics frontend, role-based analytics workflows, interactive visualizations, and the multi-world theme engine.',
    skills: ['React', 'Tailwind CSS', 'System Design', 'UI/UX', 'JavaScript'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    name: 'Y Harshitha',
    initials: 'YH',
    role: 'Developer & UX Systems',
    group: 'II Year · Section AO1',
    bio: 'Designed student placement analytics workflows, document verification queues, and automated missing-document reminder templates.',
    skills: ['Product Design', 'React', 'Analytics', 'Workflow UX', 'SQL'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    name: 'Vooka Sai Siddharth',
    initials: 'VS',
    role: 'Developer & Scoring Engine',
    group: 'II Year · Section AO1',
    bio: 'Engineered the automated scoring distribution model, leaderboard ranking logic, coding profile integrations, and audit tracking.',
    skills: ['Algorithms', 'Python', 'Scoring Logic', 'API Integration', 'Node.js'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  }
];

const INITIAL_WEIGHTS = {
  academics: 20,
  coding: 25,
  projects: 15,
  internships: 15,
  certifications: 10,
  skills: 15
};

const INITIAL_STUDENTS = [
  {
    id: 'STU-01',
    name: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    email: 'malik.ausaib@college.edu',
    phone: '+91 98765 43210',
    dept: 'B.Tech CSE (AI & ML)',
    year: 'II Year',
    section: 'AO1',
    cgpa: 8.85,
    codingSolved: 342,
    certsCount: 5,
    profileComplete: 92,
    missingDocs: ['Internship Certificate'],
    scores: { academics: 90, coding: 94, projects: 93, internships: 85, certifications: 92, skills: 91 }
  },
  {
    id: 'STU-02',
    name: 'Y Harshitha',
    regNo: 'RA2511026010901',
    email: 'y.harshitha@college.edu',
    phone: '+91 98765 43211',
    dept: 'B.Tech CSE (AI & ML)',
    year: 'II Year',
    section: 'AO1',
    cgpa: 9.12,
    codingSolved: 318,
    certsCount: 6,
    profileComplete: 96,
    missingDocs: [],
    scores: { academics: 93, coding: 91, projects: 92, internships: 88, certifications: 94, skills: 90 }
  },
  {
    id: 'STU-03',
    name: 'Vooka Sai Siddharth',
    regNo: 'RA2511026010902',
    email: 'vooka.siddharth@college.edu',
    phone: '+91 98765 43212',
    dept: 'B.Tech CSE (AI & ML)',
    year: 'II Year',
    section: 'AO1',
    cgpa: 8.94,
    codingSolved: 356,
    certsCount: 5,
    profileComplete: 94,
    missingDocs: [],
    scores: { academics: 91, coding: 95, projects: 90, internships: 86, certifications: 90, skills: 92 }
  },
  {
    id: 'STU-04',
    name: 'Ananya Deshmukh',
    regNo: 'RA2511026010912',
    email: 'ananya.d@college.edu',
    phone: '+91 98765 43213',
    dept: 'B.Tech CSE (AI & ML)',
    year: 'II Year',
    section: 'AO1',
    cgpa: 8.42,
    codingSolved: 248,
    certsCount: 4,
    profileComplete: 84,
    missingDocs: ['Resume', 'Academic Mark Sheets'],
    scores: { academics: 85, coding: 82, projects: 86, internships: 78, certifications: 84, skills: 83 }
  },
  {
    id: 'STU-05',
    name: 'Rohan Kulkarni',
    regNo: 'RA2511026010919',
    email: 'rohan.k@college.edu',
    phone: '+91 98765 43214',
    dept: 'B.Tech CSE (AI & ML)',
    year: 'II Year',
    section: 'AO1',
    cgpa: 8.15,
    codingSolved: 215,
    certsCount: 3,
    profileComplete: 78,
    missingDocs: ['Project Certificates'],
    scores: { academics: 82, coding: 79, projects: 81, internships: 74, certifications: 78, skills: 80 }
  },
  {
    id: 'STU-06',
    name: 'Meera Nair',
    regNo: 'RA2511026010944',
    email: 'meera.nair@college.edu',
    phone: '+91 98765 43215',
    dept: 'B.Tech CSE',
    year: 'II Year',
    section: 'AO2',
    cgpa: 8.76,
    codingSolved: 280,
    certsCount: 4,
    profileComplete: 88,
    missingDocs: ['Government/College ID'],
    scores: { academics: 88, coding: 86, projects: 84, internships: 82, certifications: 85, skills: 84 }
  },
  {
    id: 'STU-07',
    name: 'Karthik Subramanian',
    regNo: 'RA2511026010968',
    email: 'karthik.s@college.edu',
    phone: '+91 98765 43216',
    dept: 'B.Tech CSE',
    year: 'II Year',
    section: 'AO3',
    cgpa: 8.31,
    codingSolved: 194,
    certsCount: 3,
    profileComplete: 81,
    missingDocs: ['Resume'],
    scores: { academics: 83, coding: 77, projects: 80, internships: 76, certifications: 80, skills: 79 }
  }
];

const INITIAL_DOCUMENTS = [
  {
    id: 'DOC-101',
    studentId: 'STU-01',
    studentName: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    section: 'AO1',
    type: 'Resume',
    fileName: 'Malik_Ausaib_Resume_2026.pdf',
    status: 'Verified',
    date: '2026-12-01',
    feedback: 'Clean formatting and verified project links.'
  },
  {
    id: 'DOC-102',
    studentId: 'STU-01',
    studentName: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    section: 'AO1',
    type: 'Academic Mark Sheets',
    fileName: 'Sem1_to_Sem4_Transcripts.pdf',
    status: 'Verified',
    date: '2026-12-02',
    feedback: 'CGPA cross-checked against registrar records.'
  },
  {
    id: 'DOC-103',
    studentId: 'STU-01',
    studentName: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    section: 'AO1',
    type: 'Government/College ID',
    fileName: 'Student_ID_Card_AO1.pdf',
    status: 'Under Review',
    date: '2026-12-07',
    feedback: 'Awaiting coordinator verification.'
  },
  {
    id: 'DOC-104',
    studentId: 'STU-01',
    studentName: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    section: 'AO1',
    type: 'Internship Certificate',
    fileName: '',
    status: 'Not Submitted',
    date: '—',
    feedback: 'Upload signed completion letter before deadline.'
  },
  {
    id: 'DOC-105',
    studentId: 'STU-04',
    studentName: 'Ananya Deshmukh',
    regNo: 'RA2511026010912',
    section: 'AO1',
    type: 'Project Certificates',
    fileName: 'Hackathon_Project_Cert.pdf',
    status: 'Submitted',
    date: '2026-12-08',
    feedback: ''
  }
];

const INITIAL_EMAIL_HISTORY = [
  {
    id: 'EM-901',
    student: 'Ananya Deshmukh',
    regNo: 'RA2511026010912',
    document: 'Resume, Academic Mark Sheets',
    sentBy: 'Dr. Kavitha Raman',
    sentDate: '2026-12-06 10:15',
    emailStatus: 'Sent',
    deliveryStatus: 'Delivered',
    submissionStatus: 'Pending'
  },
  {
    id: 'EM-902',
    student: 'Malik Mohmmad Ausaib',
    regNo: 'RA2511026010905',
    document: 'Internship Certificate',
    sentBy: 'Dr. Kavitha Raman',
    sentDate: '2026-12-07 14:30',
    emailStatus: 'Sent',
    deliveryStatus: 'Delivered',
    submissionStatus: 'Pending'
  },
  {
    id: 'EM-903',
    student: 'Rohan Kulkarni',
    regNo: 'RA2511026010919',
    document: 'Project Certificates',
    sentBy: 'Super Admin',
    sentDate: '2026-12-05 09:45',
    emailStatus: 'Sent',
    deliveryStatus: 'Delivered',
    submissionStatus: 'Pending'
  }
];

const INITIAL_PROJECTS = [
  {
    id: 'PRJ-01',
    kind: 'project',
    title: 'Placement Metrics Analytics Platform',
    category: 'Full-Stack SaaS',
    company: 'Academic Capstone · AO1',
    tech: ['React', 'Tailwind CSS', 'Analytics', 'Role-Based Auth'],
    desc: 'Centralized placement readiness platform with automated scoring, document verification queues, email reminders, and multi-world theming.',
    date: 'Dec 2026',
    status: 'Verified'
  },
  {
    id: 'PRJ-02',
    kind: 'project',
    title: 'Real-Time Resume ATS Scorer',
    category: 'Applied AI / NLP',
    company: 'Personal Project',
    tech: ['Python', 'FastAPI', 'Transformers', 'React'],
    desc: 'Parses student resumes against target software engineering role rubrics and highlights missing technical keywords.',
    date: 'Oct 2026',
    status: 'Verified'
  },
  {
    id: 'INT-01',
    kind: 'internship',
    title: 'Frontend Engineering Intern',
    category: 'Remote Internship',
    company: 'CloudScale Systems',
    tech: ['TypeScript', 'React', 'REST APIs', 'Jest'],
    desc: 'Built reusable analytics tables and improved dashboard rendering latency by 34% across internal reporting tools.',
    date: 'Jun – Aug 2026',
    status: 'Verified'
  },
  {
    id: 'INT-02',
    kind: 'internship',
    title: 'AI Research Intern',
    category: 'Campus Lab',
    company: 'Applied ML Lab',
    tech: ['Python', 'PyTorch', 'Pandas'],
    desc: 'Evaluated lightweight document classification pipelines for automated student submission tagging.',
    date: 'Sep – Nov 2026',
    status: 'Pending'
  }
];

const INITIAL_CERTS = [
  {
    id: 'CRT-01',
    name: 'AWS Certified Cloud Practitioner',
    org: 'Amazon Web Services',
    certId: 'AWS-CP-882419',
    date: '2026-09-14',
    status: 'Verified'
  },
  {
    id: 'CRT-02',
    name: 'Meta Front-End Developer Specialization',
    org: 'Coursera / Meta',
    certId: 'META-FE-441022',
    date: '2026-07-22',
    status: 'Verified'
  },
  {
    id: 'CRT-03',
    name: 'Algorithms & Data Structures Mastery',
    org: 'NPTEL / IIT Madras',
    certId: 'NPTEL-26-CS409',
    date: '2026-10-30',
    status: 'Under Review'
  }
];

const INITIAL_ACHIEVEMENTS = [
  {
    id: 'ACH-01',
    title: '1st Place — Campus AI & FinTech Hackathon 2026',
    detail: 'Led a 3-member AO1 team to build an automated compliance verification dashboard in 36 hours.',
    category: 'Hackathon',
    date: 'Nov 2026'
  },
  {
    id: 'ACH-02',
    title: 'Top 5% — LeetCode Biweekly Contest #142',
    detail: 'Solved 4/4 problems with zero wrong submissions and achieved a contest rating of 1,785.',
    category: 'Coding Contest',
    date: 'Oct 2026'
  },
  {
    id: 'ACH-03',
    title: 'Best Paper Presentation — Student Tech Symposium',
    detail: 'Presented comparative benchmarks on transparent student placement readiness scoring models.',
    category: 'Paper Presentation',
    date: 'Sep 2026'
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'N-01',
    category: 'Documents',
    title: 'Missing Document Reminder: Internship Certificate',
    body: 'Dr. Kavitha Raman sent a reminder to upload your signed Internship Certificate before 2026-12-18.',
    time: '2h ago',
    unread: true
  },
  {
    id: 'N-02',
    category: 'Score Updates',
    title: 'Placement Score Updated (+2.4 pts)',
    body: 'Your verified LeetCode coding stats and Resume verification boosted your Section AO1 score.',
    time: '1d ago',
    unread: true
  },
  {
    id: 'N-03',
    category: 'Announcements',
    title: 'Section AO1 Mock Technical Interviews',
    body: 'Placement cell mock interviews are scheduled for 2026-12-21. Ensure all required documents are verified.',
    time: '3d ago',
    unread: false
  }
];

const INITIAL_COORDINATORS = [
  { id: 'CRD-01', name: 'Dr. Kavitha Raman', email: 'kavitha.r@college.edu', section: 'AO1', reviewsDone: 64, active: true },
  { id: 'CRD-02', name: 'Prof. Arvind Menon', email: 'arvind.m@college.edu', section: 'AO2', reviewsDone: 51, active: true },
  { id: 'CRD-03', name: 'Prof. Sneha Iyer', email: 'sneha.i@college.edu', section: 'AO3', reviewsDone: 47, active: true }
];

function computeScore(scores, weights) {
  const total =
    (scores.academics * weights.academics +
      scores.coding * weights.coding +
      scores.projects * weights.projects +
      scores.internships * weights.internships +
      scores.certifications * weights.certifications +
      scores.skills * weights.skills) /
    100;
  return Number(total.toFixed(1));
}

// ============================================================================
// 3. ERROR BOUNDARY & UI PRIMITIVES
// ============================================================================
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error && error.message ? String(error.message) : 'An unexpected rendering error occurred.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] text-[#0F172A] p-6">
          <div className="max-w-md w-full bg-white border border-[#E5E7EB] rounded-lg p-6 space-y-3">
            <h2 className="text-base font-semibold">Unable to render workspace</h2>
            <p className="text-xs text-[#475569]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-3.5 py-1.5 text-xs font-medium bg-[#0F172A] text-white rounded-md"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BrandLogo({ theme, subLabel = 'Section AO1' }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`w-7 h-7 ${theme.radius} flex items-center justify-center border ${theme.border} ${theme.isDark ? 'bg-[#18181B]' : 'bg-[#0F172A]'}`}>
        <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
          <rect x="2.5" y="10.5" width="3.5" height="7" rx="0.75" fill="#FFFFFF" opacity="0.65" />
          <rect x="8.25" y="6.5" width="3.5" height="11" rx="0.75" fill="#FFFFFF" opacity="0.85" />
          <rect x="14" y="2.5" width="3.5" height="15" rx="0.75" fill={theme.strokePrimary} />
        </svg>
      </div>
      <div className="leading-tight">
        <div className={`text-sm font-semibold tracking-tight ${theme.textPrimary}`}>Placement Metrics</div>
        <div className={`text-[10px] font-medium uppercase tracking-wider ${theme.textMuted}`}>{subLabel}</div>
      </div>
    </div>
  );
}

function WorldBackdrop({ theme, animationsEnabled }) {
  if (!theme.isHero) return null;
  const spin = animationsEnabled ? 'animate-spin-slow' : '';
  const spinRev = animationsEnabled ? 'animate-spin-reverse' : '';
  const kinetic = animationsEnabled ? 'animate-kinetic' : '';
  const lightning = animationsEnabled ? 'animate-lightning' : '';

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {theme.id === 'spiderman' && (
        <div
          className="w-full h-full relative"
          style={{
            background:
              'radial-gradient(circle at 80% 15%, rgba(225,29,46,0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(29,99,237,0.18), transparent 50%), linear-gradient(180deg, #070B16 0%, #0E1529 100%)'
          }}
        >
          <svg className="w-full h-full absolute inset-0" preserveAspectRatio="none" viewBox="0 0 1440 900">
            <defs>
              <pattern id="spidey-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#1D63ED" opacity="0.18" />
              </pattern>
            </defs>
            <rect width="1440" height="900" fill="url(#spidey-dots)" />
            <g stroke="#E11D2E" strokeOpacity="0.28" fill="none" strokeWidth="1.2">
              {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
                <line
                  key={deg}
                  x1="1440"
                  y1="0"
                  x2={1440 - Math.cos((deg * Math.PI) / 180) * 620}
                  y2={Math.sin((deg * Math.PI) / 180) * 620}
                />
              ))}
              {[90, 170, 260, 360, 470, 580].map((r) => (
                <circle key={r} cx="1440" cy="0" r={r} strokeDasharray="16 6" />
              ))}
            </g>
            <g stroke="#1D63ED" strokeOpacity="0.26" fill="none" strokeWidth="1.1">
              {[0, 25, 50, 75, 90].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="900"
                  x2={Math.cos((deg * Math.PI) / 180) * 480}
                  y2={900 - Math.sin((deg * Math.PI) / 180) * 480}
                />
              ))}
              {[100, 200, 310, 420].map((r) => (
                <circle key={r} cx="0" cy="900" r={r} />
              ))}
            </g>
            <path
              d="M0 900 L0 820 L40 820 L40 770 L95 770 L95 830 L130 830 L130 740 L175 740 L175 710 L195 710 L195 810 L250 810 L250 760 L320 760 L320 825 L380 825 L380 730 L430 730 L430 680 L450 680 L450 730 L490 730 L490 830 L560 830 L560 775 L640 775 L640 840 L720 840 L720 750 L790 750 L790 810 L860 810 L860 720 L920 720 L920 820 L1000 820 L1000 760 L1090 760 L1090 830 L1160 830 L1160 735 L1230 735 L1230 790 L1310 790 L1310 755 L1390 755 L1390 820 L1440 820 L1440 900 Z"
              fill="#040710"
              opacity="0.75"
            />
          </svg>
        </div>
      )}

      {theme.id === 'ironman' && (
        <div
          className="w-full h-full relative"
          style={{
            background:
              'radial-gradient(circle at 75% 35%, rgba(0,229,255,0.14), transparent 50%), radial-gradient(circle at 20% 80%, rgba(220,38,38,0.12), transparent 45%), #040810'
          }}
        >
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="jarvis-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00E5FF" strokeOpacity="0.09" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="1440" height="900" fill="url(#jarvis-grid)" />
            <g transform="translate(1160, 320)">
              <g className={spin}>
                <circle r="260" fill="none" stroke="#00E5FF" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="24 12 6 12" />
                <circle r="220" fill="none" stroke="#F5B041" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 10" />
              </g>
              <g className={spinRev}>
                <circle r="170" fill="none" stroke="#00E5FF" strokeOpacity="0.24" strokeWidth="2" strokeDasharray="48 24" />
                <circle r="110" fill="none" stroke="#DC2626" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="12 18" />
              </g>
              <line x1="-290" y1="0" x2="290" y2="0" stroke="#00E5FF" strokeOpacity="0.12" />
              <line x1="0" y1="-290" x2="0" y2="290" stroke="#00E5FF" strokeOpacity="0.12" />
            </g>
            {Array.from({ length: 24 }).map((_, i) => (
              <g key={i} stroke="#00E5FF" strokeOpacity="0.2">
                <line x1="12" y1={40 + i * 34} x2={i % 4 === 0 ? 28 : 20} y2={40 + i * 34} />
                <line x1="1428" y1={40 + i * 34} x2={i % 4 === 0 ? 1412 : 1420} y2={40 + i * 34} />
              </g>
            ))}
          </svg>
        </div>
      )}

      {theme.id === 'strange' && (
        <div
          className="w-full h-full relative"
          style={{
            background:
              'radial-gradient(circle at 78% 30%, rgba(255,107,26,0.16), transparent 50%), radial-gradient(circle at 20% 75%, rgba(124,58,237,0.18), transparent 50%), #090514'
          }}
        >
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <g stroke="#FBBF24" strokeOpacity="0.08" fill="none" strokeWidth="1">
              <polygon points="0,0 480,0 240,450 0,300" />
              <polygon points="1440,900 960,900 1200,450 1440,600" />
            </g>
            <g transform="translate(1140, 320)">
              <g className={spin}>
                <circle r="290" fill="none" stroke="#FF6B1A" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="18 8 4 8" />
                <circle r="255" fill="none" stroke="#FBBF24" strokeOpacity="0.22" strokeWidth="1.2" />
                <rect x="-180" y="-180" width="360" height="360" fill="none" stroke="#FF6B1A" strokeOpacity="0.2" strokeWidth="1.5" />
                <rect x="-180" y="-180" width="360" height="360" fill="none" stroke="#FBBF24" strokeOpacity="0.2" strokeWidth="1.5" transform="rotate(45)" />
              </g>
              <g className={spinRev}>
                <circle r="150" fill="none" stroke="#FF6B1A" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 10" />
                <polygon points="0,-140 121,70 -121,70" fill="none" stroke="#FBBF24" strokeOpacity="0.22" strokeWidth="1.2" />
                <polygon points="0,140 121,-70 -121,-70" fill="none" stroke="#FBBF24" strokeOpacity="0.22" strokeWidth="1.2" />
              </g>
            </g>
          </svg>
        </div>
      )}

      {theme.id === 'panther' && (
        <div
          className="w-full h-full relative"
          style={{
            background:
              'radial-gradient(circle at 82% 22%, rgba(168,85,247,0.2), transparent 48%), radial-gradient(circle at 18% 85%, rgba(212,175,55,0.1), transparent 45%), #05040A'
          }}
        >
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="wakanda-lattice" width="84" height="84" patternUnits="userSpaceOnUse">
                <polygon points="42,4 80,42 42,80 4,42" fill="none" stroke="#A855F7" strokeOpacity="0.12" strokeWidth="1" />
                <path d="M22 42 L42 22 L62 42" fill="none" stroke="#D4AF37" strokeOpacity="0.1" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="1440" height="900" fill="url(#wakanda-lattice)" />
            <g transform="translate(1200, 220)" className={kinetic}>
              {[90, 160, 240, 330, 430].map((r) => (
                <circle key={r} r={r} fill="none" stroke="#A855F7" strokeOpacity="0.22" strokeWidth="1.5" />
              ))}
            </g>
            <g stroke="#C084FC" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round">
              <line x1="1080" y1="620" x2="1320" y2="820" />
              <line x1="1120" y1="600" x2="1360" y2="800" />
              <line x1="1160" y1="580" x2="1400" y2="780" />
            </g>
          </svg>
        </div>
      )}

      {theme.id === 'thor' && (
        <div
          className="w-full h-full relative"
          style={{
            background:
              'radial-gradient(circle at 75% 15%, rgba(0,212,255,0.18), transparent 45%), radial-gradient(circle at 25% 85%, rgba(234,179,8,0.1), transparent 45%), linear-gradient(180deg, #040A17 0%, #08142B 100%)'
          }}
        >
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="bifrost-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D4FF" />
                <stop offset="50%" stopColor="#EAB308" />
                <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g opacity="0.12">
              <rect x="1180" y="0" width="36" height="900" fill="url(#bifrost-grad)" />
              <rect x="1230" y="0" width="14" height="900" fill="#EAB308" />
              <rect x="1156" y="0" width="10" height="900" fill="#38BDF8" />
            </g>
            <g className={lightning} fill="none" stroke="#00D4FF" strokeWidth="2.2" strokeLinejoin="round">
              <polyline points="1180,0 1140,85 1175,115 1110,235 1145,255 1070,390" />
              <polyline points="1140,85 1085,140 1105,165" strokeWidth="1.2" />
              <polyline points="220,0 250,70 225,95 270,185" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}

function WorldTransitionOverlay({ transitionTheme }) {
  if (!transitionTheme) return null;
  const flashBg = {
    spiderman: 'radial-gradient(circle, rgba(225,29,46,0.45) 0%, rgba(29,99,237,0.3) 55%, transparent 100%)',
    ironman: 'linear-gradient(180deg, transparent 0%, rgba(0,229,255,0.45) 50%, transparent 100%)',
    strange: 'radial-gradient(circle, transparent 30%, rgba(255,107,26,0.55) 52%, rgba(251,191,36,0.35) 60%, transparent 75%)',
    panther: 'radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(212,175,55,0.2) 55%, transparent 80%)',
    thor: 'radial-gradient(circle, rgba(0,212,255,0.6) 0%, rgba(255,255,255,0.35) 30%, transparent 75%)'
  }[transitionTheme.id];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center animate-world-flash"
      style={{ background: flashBg }}
    >
      <div className="px-5 py-2 rounded border border-white/30 bg-black/75 text-white text-xs font-semibold tracking-widest uppercase">
        {transitionTheme.hudLabel}
      </div>
    </div>
  );
}

function WorldHudStrip({ theme }) {
  if (!theme.isHero) return null;
  return (
    <div className={`mb-4 px-3.5 py-2 border ${theme.border} ${theme.surface} ${theme.radius} flex items-center justify-between text-[11px] font-medium tracking-wider`}>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.strokePrimary, boxShadow: `0 0 8px ${theme.strokePrimary}` }} />
        <span className={theme.accentText}>{theme.hudLabel}</span>
      </div>
      <span className={`hidden sm:inline tabular-nums ${theme.textMuted}`}>STATUS: ONLINE · WORLD ACTIVE</span>
    </div>
  );
}

function StatusBadge({ status, theme }) {
  const dotColors = {
    Verified: 'bg-emerald-500',
    Delivered: 'bg-emerald-500',
    Submitted: 'bg-blue-500',
    Sent: 'bg-blue-500',
    'Under Review': 'bg-amber-500',
    Pending: 'bg-amber-500',
    'Resubmission Required': 'bg-orange-500',
    Rejected: 'bg-rose-500',
    Failed: 'bg-rose-500',
    Bounced: 'bg-rose-500',
    'Not Submitted': 'bg-slate-400',
    Unknown: 'bg-slate-400'
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium border ${theme.border} ${theme.subtle} ${theme.textPrimary} rounded`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[status] || 'bg-slate-400'}`} />
      {theme.id === 'ironman' ? `[${status.toUpperCase()}]` : status}
    </span>
  );
}

function ScoreRing({ score, theme, size = 76 }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, score)) / 100) * c;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 68 68">
        {theme.id === 'spiderman' && (
          <g stroke="#1D63ED" strokeOpacity="0.45" strokeWidth="0.75">
            {[0, 45, 90, 135].map((a) => (
              <line key={a} x1="34" y1="6" x2="34" y2="62" transform={`rotate(${a} 34 34)`} />
            ))}
            <circle cx="34" cy="34" r="19" fill="none" stroke="#E11D2E" strokeOpacity="0.4" />
          </g>
        )}

        {theme.id === 'ironman' && (
          <g>
            <circle cx="34" cy="34" r="32" fill="none" stroke="#F5B041" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
            <circle cx="34" cy="34" r="21" fill="none" stroke="#00E5FF" strokeWidth="2" strokeDasharray="5 3" opacity="0.75" />
            <circle cx="34" cy="34" r="15" fill="#00E5FF" fillOpacity="0.14" />
          </g>
        )}

        {theme.id === 'strange' && (
          <g>
            <circle cx="34" cy="34" r="32" fill="none" stroke="#FBBF24" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.8" />
            <rect x="20" y="20" width="28" height="28" fill="none" stroke="#FF6B1A" strokeWidth="0.9" opacity="0.55" transform="rotate(45 34 34)" />
          </g>
        )}

        {theme.id === 'panther' && (
          <g>
            <circle cx="34" cy="34" r="32" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="1 5" opacity="0.85" />
            <circle cx="34" cy="34" r="21" fill="#A855F7" fillOpacity="0.14" stroke="#A855F7" strokeWidth="1" />
          </g>
        )}

        {theme.id === 'thor' && (
          <g>
            <circle cx="34" cy="34" r="32" fill="none" stroke="#EAB308" strokeWidth="1.2" opacity="0.7" />
            <circle cx="34" cy="34" r="21" fill="#00D4FF" fillOpacity="0.12" stroke="#CBD5E1" strokeWidth="0.9" strokeDasharray="3 3" />
          </g>
        )}

        <circle cx="34" cy="34" r={r} fill="none" stroke={theme.isDark ? '#27272A' : '#E5E7EB'} strokeWidth="4.5" />
        <circle
          cx="34"
          cy="34"
          r={r}
          fill="none"
          stroke={theme.strokePrimary}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
        <span className={`text-sm font-semibold leading-none ${theme.textPrimary}`}>{score}</span>
        <span className={`text-[9px] mt-0.5 ${theme.textMuted}`}>/100</span>
      </div>
    </div>
  );
}

function Card({ theme, className = '', children }) {
  return (
    <div className={`relative border ${theme.border} ${theme.surface} ${theme.radius} ${theme.cardClass} ${className}`}>
      {theme.id === 'ironman' && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#F5B041]" />
          <span className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#F5B041]" />
          <span className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#00E5FF]" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00E5FF]" />
        </>
      )}
      {theme.id === 'spiderman' && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 w-3 h-0.5 bg-[#E11D2E]" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-0.5 bg-[#1D63ED]" />
        </>
      )}
      {theme.id === 'strange' && (
        <>
          <span className="pointer-events-none absolute top-1 left-1 w-1.5 h-1.5 rotate-45 bg-[#FBBF24]/70" />
          <span className="pointer-events-none absolute bottom-1 right-1 w-1.5 h-1.5 rotate-45 bg-[#FF6B1A]/70" />
        </>
      )}
      {children}
    </div>
  );
}

// ============================================================================
// 4. MAIN APPLICATION WORKSPACE (ROLE-LOCKED SESSIONS)
// ============================================================================
function PlacementMetricsApp() {
  // Session state: once entered into a role, the user stays in that role until Sign Out
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('student');
  const [sessionUserId, setSessionUserId] = useState('RA2511026010905');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [themeId, setThemeId] = useState('normal');
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [worldTransition, setWorldTransition] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Welcome & Auth state
  const [authRoleTab, setAuthRoleTab] = useState('student');
  const [authMode, setAuthMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loginId, setLoginId] = useState('RA2511026010905');
  const [loginPass, setLoginPass] = useState('••••••••••••');
  const [showWelcomeAbout, setShowWelcomeAbout] = useState(false);

  // Domain State
  const [weights, setWeights] = useState(INITIAL_WEIGHTS);
  const [draftWeights, setDraftWeights] = useState(INITIAL_WEIGHTS);
  const [auditLogs, setAuditLogs] = useState([
    { date: '2026-11-01 09:00', actor: 'Super Admin', action: 'Initialized institutional scoring weights (Total: 100%).' },
    { date: '2026-12-06 10:15', actor: 'Dr. Kavitha Raman', action: 'Dispatched missing document reminder to RA2511026010912.' }
  ]);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [emailHistory, setEmailHistory] = useState(INITIAL_EMAIL_HISTORY);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [certs] = useState(INITIAL_CERTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [coordinators, setCoordinators] = useState(INITIAL_COORDINATORS);

  // Interactive UI States
  const [hoverMonthIdx, setHoverMonthIdx] = useState(null);
  const [projectTab, setProjectTab] = useState('project');
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({ kind: 'project', title: '', company: '', tech: '', desc: '' });
  const [previewCert, setPreviewCert] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [uploadingDocType, setUploadingDocType] = useState('Internship Certificate');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [leaderboardCat, setLeaderboardCat] = useState('overall');
  const [leaderboardSearch, setLeaderboardSearch] = useState('');
  const [notifFilter, setNotifFilter] = useState('All');
  const [selectedStudentDetail, setSelectedStudentDetail] = useState(null);

  // Coordinator Missing Docs & Email Composer
  const [missingSearch, setMissingSearch] = useState('');
  const [missingSectionFilter, setMissingSectionFilter] = useState('ALL');
  const [missingDocFilter, setMissingDocFilter] = useState('ALL');
  const [selectedMissingIds, setSelectedMissingIds] = useState(['STU-04']);
  const [emailDeadline, setEmailDeadline] = useState('2026-12-18');
  const [emailCustomMsg, setEmailCustomMsg] = useState('Please ensure uploaded PDFs are legible and carry required signatures.');
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [verifyFeedback, setVerifyFeedback] = useState({});

  const theme = THEMES[themeId] || THEMES.normal;
  const roleMeta = ROLE_META[role] || ROLE_META.student;

  const switchTheme = (nextId) => {
    setThemeId(nextId);
    const nextTheme = THEMES[nextId];
    if (animationsEnabled && nextTheme && nextTheme.isHero) {
      setWorldTransition(nextTheme);
      setTimeout(() => setWorldTransition(null), 550);
    }
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const rankedStudents = useMemo(() => {
    return students
      .map((s) => ({ ...s, overallScore: computeScore(s.scores, weights) }))
      .sort((a, b) => {
        if (leaderboardCat === 'overall') return b.overallScore - a.overallScore;
        return (b.scores[leaderboardCat] || 0) - (a.scores[leaderboardCat] || 0);
      });
  }, [students, weights, leaderboardCat]);

  const sectionAO1Students = useMemo(
    () => rankedStudents.filter((s) => s.section === 'AO1'),
    [rankedStudents]
  );

  const currentStudent = rankedStudents.find((s) => s.id === 'STU-01') || rankedStudents[0];
  const currentAO1Rank = sectionAO1Students.findIndex((s) => s.id === 'STU-01') + 1;
  const unreadCount = notifications.filter((n) => n.unread).length;

  // Starts an isolated session for a single role. Switching roles requires signing out first.
  const startRoleSession = (targetRole, customId) => {
    setRole(targetRole);
    setSessionUserId(customId || ROLE_META[targetRole].sessionId);
    setIsAuthenticated(true);
    setSidebarOpen(false);
    setActiveTab(
      targetRole === 'student'
        ? 'dashboard'
        : targetRole === 'coordinator'
        ? 'coord_dashboard'
        : 'admin_dashboard'
    );
    notify(`Signed in to ${ROLE_META[targetRole].portalTitle}.`);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setSidebarOpen(false);
    setSelectedStudentDetail(null);
    setShowEmailPreview(false);
    setShowAddProject(false);
    setAuthRoleTab(role);
    setLoginId(ROLE_META[role].sessionId);
  };

  const handleSimulatedUpload = () => {
    setUploadProgress(20);
    const timer = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setDocuments((docs) => {
            const existing = docs.find((d) => d.studentId === 'STU-01' && d.type === uploadingDocType);
            if (existing) {
              return docs.map((d) =>
                d.id === existing.id
                  ? { ...d, fileName: `${uploadingDocType.replace(/[\s/]+/g, '_')}_Malik.pdf`, status: 'Submitted', date: '2026-12-09' }
                  : d
              );
            }
            return [
              {
                id: `DOC-${Date.now()}`,
                studentId: 'STU-01',
                studentName: 'Malik Mohmmad Ausaib',
                regNo: 'RA2511026010905',
                section: 'AO1',
                type: uploadingDocType,
                fileName: `${uploadingDocType.replace(/[\s/]+/g, '_')}_Malik.pdf`,
                status: 'Submitted',
                date: '2026-12-09',
                feedback: ''
              },
              ...docs
            ];
          });
          setStudents((prev) =>
            prev.map((s) =>
              s.id === 'STU-01'
                ? { ...s, missingDocs: s.missingDocs.filter((m) => m !== uploadingDocType) }
                : s
            )
          );
          notify(`${uploadingDocType} uploaded and queued for verification.`);
          setTimeout(() => setUploadProgress(0), 500);
          return 100;
        }
        return p + 20;
      });
    }, 150);
  };

  const handleDocumentDecision = (docId, status) => {
    const note = verifyFeedback[docId] || (status === 'Verified' ? 'Verified by Placement Coordinator.' : 'Please review and resubmit.');
    setDocuments((prev) => prev.map((d) => (d.id === docId ? { ...d, status, feedback: note } : d)));
    notify(`Document status updated to ${status}.`);
  };

  const handleSendReminders = () => {
    const targets = students.filter((s) => selectedMissingIds.includes(s.id) && s.missingDocs.length > 0);
    if (targets.length === 0) {
      notify('Select at least one student with missing documents.');
      return;
    }
    const sender = role === 'admin' ? 'Super Admin' : 'Dr. Kavitha Raman';
    const newLogs = targets.map((s, idx) => ({
      id: `EM-${Date.now() + idx}`,
      student: s.name,
      regNo: s.regNo,
      document: s.missingDocs.join(', '),
      sentBy: sender,
      sentDate: '2026-12-09 18:05',
      emailStatus: 'Sent',
      deliveryStatus: 'Delivered',
      submissionStatus: 'Pending'
    }));
    setEmailHistory((prev) => [...newLogs, ...prev]);
    setNotifications((prev) => [
      {
        id: `N-${Date.now()}`,
        category: 'Documents',
        title: `Missing Document Reminder (${targets.length})`,
        body: `Email reminder dispatched with deadline ${emailDeadline}.`,
        time: 'Just now',
        unread: true
      },
      ...prev
    ]);
    setAuditLogs((prev) => [
      { date: '2026-12-09 18:05', actor: sender, action: `Dispatched ${targets.length} missing document reminder(s).` },
      ...prev
    ]);
    setShowEmailPreview(false);
    notify(`Dispatched ${targets.length} reminder email(s) and recorded in tracking log.`);
  };

  const draftWeightTotal = Object.values(draftWeights).reduce((acc, v) => acc + Number(v || 0), 0);
  const handleApplyWeights = () => {
    if (draftWeightTotal !== 100) return;
    setWeights(draftWeights);
    setAuditLogs((prev) => [
      {
        date: '2026-12-09 18:05',
        actor: 'Super Admin',
        action: `Updated scoring weights (Acad ${draftWeights.academics}%, Coding ${draftWeights.coding}%, Proj ${draftWeights.projects}%, Intern ${draftWeights.internships}%, Cert ${draftWeights.certifications}%, Skills ${draftWeights.skills}%).`
      },
      ...prev
    ]);
    notify('Scoring weights applied. All scores and rankings recalculated.');
  };

  const exportCSV = (filename, headers, rows) => {
    try {
      const csv = [headers.join(','), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
      notify(`Exported ${filename}`);
    } catch {
      notify('Unable to export CSV in this browser.');
    }
  };

  const navItems = useMemo(() => {
    if (role === 'student') {
      return [
        { id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'analytics', label: 'My Score Analytics', icon: BarChart3 },
        { id: 'coding', label: 'Coding Profiles', icon: Code2 },
        { id: 'projects', label: 'Projects & Internships', icon: Briefcase },
        { id: 'certifications', label: 'Certifications', icon: Award },
        { id: 'documents', label: 'Document Submission', icon: FileText },
        { id: 'leaderboard', label: 'AO1 Leaderboard', icon: Trophy },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
        { id: 'themes', label: 'Themes & Settings', icon: Palette }
      ];
    }
    if (role === 'coordinator') {
      return [
        { id: 'coord_dashboard', label: 'Coordinator Desk', icon: LayoutDashboard },
        { id: 'coord_verify', label: 'Verify Documents', icon: FileCheck },
        { id: 'coord_missing', label: 'Missing Docs & Email', icon: Mail },
        { id: 'coord_students', label: 'AO1 Student Roster', icon: Users },
        { id: 'coord_performance', label: 'Section Reports', icon: BarChart3 },
        { id: 'notifications', label: 'Alerts', icon: Bell, badge: unreadCount },
        { id: 'themes', label: 'Workspace Theme', icon: Palette }
      ];
    }
    return [
      { id: 'admin_dashboard', label: 'Governance Overview', icon: LayoutDashboard },
      { id: 'admin_scoring', label: 'Scoring Weights', icon: Sliders },
      { id: 'admin_users', label: 'Coordinators & Access', icon: Shield },
      { id: 'coord_students', label: 'All Sections Roster', icon: Users },
      { id: 'coord_missing', label: 'Compliance Audit', icon: Mail },
      { id: 'coord_performance', label: 'Institutional Exports', icon: BarChart3 },
      { id: 'admin_system', label: 'System & Audit Log', icon: Settings },
      { id: 'themes', label: 'Theme Studio', icon: Palette }
    ];
  }, [role, unreadCount]);

  const activeNavLabel =
    activeTab === 'about'
      ? 'About & Meet the Developers'
      : (navItems.find((n) => n.id === activeTab) || {}).label || 'Overview';

  // ============================================================================
  // 5. WELCOME & ROLE-BASED SIGN-IN GATE
  // ============================================================================
  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen flex flex-col justify-between relative ${theme.canvas} ${theme.textPrimary} ${theme.fontDisplay}`}>
        <WorldBackdrop theme={theme} animationsEnabled={animationsEnabled} />
        <WorldTransitionOverlay transitionTheme={worldTransition} />

        <header className={`relative z-10 h-14 border-b ${theme.border} ${theme.surface}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
            <BrandLogo theme={theme} />
            <div className="flex items-center gap-3">
              <select
                aria-label="Theme"
                value={themeId}
                onChange={(e) => switchTheme(e.target.value)}
                className={`text-xs font-medium px-2.5 py-1.5 border ${theme.border} ${theme.surface} ${theme.radius} focus:outline-none`}
              >
                {Object.values(THEMES).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.isHero ? `★ ${t.name} World` : t.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowWelcomeAbout(true)}
                className={`text-xs font-medium px-3 py-1.5 border ${theme.border} ${theme.subtle} ${theme.radius} hover:opacity-80`}
              >
                About Placement Metrics
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className={`inline-flex items-center gap-2 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider border ${theme.border} ${theme.surface} ${theme.radius} ${theme.textSecondary}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Institutional Placement Analytics · II Year · Section AO1
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
              Track Your Progress. Build Your Skills. Achieve Your Career Goals.
            </h1>
            <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${theme.textSecondary}`}>
              Choose a single role below to sign in to its dedicated interface. Each role opens its own separate workspace—switching to another role requires signing out first.
            </p>

            <div className={`grid sm:grid-cols-2 gap-3 pt-2 border-t ${theme.border}`}>
              {[
                { title: 'Student World', desc: 'Personal placement score, coding profiles, projects, certs & uploads.' },
                { title: 'Coordinator World', desc: 'Document verification queue, missing-doc emails & AO1 roster.' },
                { title: 'Super Admin World', desc: 'Live scoring weight sliders, coordinator access & system audit logs.' },
                { title: 'Isolated Role Sessions', desc: 'No mid-session role jumping; sign out to enter a different portal.' }
              ].map((item) => (
                <div key={item.title} className="pt-3">
                  <div className="text-xs font-semibold">{item.title}</div>
                  <div className={`text-xs mt-0.5 leading-relaxed ${theme.textMuted}`}>{item.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-2 text-xs font-medium">
              <button type="button" onClick={() => setShowWelcomeAbout(true)} className={`${theme.accentText} hover:underline flex items-center gap-1`}>
                About Placement Metrics <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <Card theme={theme} className="lg:col-span-5 p-6 sm:p-7">
            <div className={`grid grid-cols-3 p-1 border ${theme.border} ${theme.subtle} ${theme.radius} mb-6`}>
              {[
                { id: 'student', label: 'Student' },
                { id: 'coordinator', label: 'Coordinator' },
                { id: 'admin', label: 'Super Admin' }
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setAuthRoleTab(r.id);
                    setLoginId(ROLE_META[r.id].sessionId);
                  }}
                  className={`py-1.5 text-xs font-medium ${theme.radius} transition ${
                    authRoleTab === r.id ? `${theme.surface} ${theme.textPrimary} border ${theme.border}` : theme.textMuted
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="mb-5">
              <h2 className="text-base font-semibold tracking-tight">
                {authMode === 'login'
                  ? `${ROLE_META[authRoleTab].label} Sign In`
                  : authMode === 'register'
                  ? 'First-Time Registration'
                  : 'Reset Password'}
              </h2>
              <p className={`text-xs mt-1 ${theme.textMuted}`}>
                {authMode === 'login'
                  ? `Opens the isolated ${ROLE_META[authRoleTab].portalTitle}.`
                  : authMode === 'register'
                  ? 'Verify your college email address to create your password.'
                  : 'We will send a password reset link to your registered college email.'}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (authMode === 'login') {
                  startRoleSession(authRoleTab, loginId.trim() || ROLE_META[authRoleTab].sessionId);
                } else {
                  notify(authMode === 'register' ? 'Verification email sent to college inbox.' : 'Password reset link dispatched.');
                  setAuthMode('login');
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className={`block text-[11px] font-medium uppercase tracking-wider mb-1.5 ${theme.textSecondary}`}>
                  {authMode === 'register' ? 'College Email' : 'Registration Number / User ID'}
                </label>
                <input
                  type={authMode === 'register' ? 'email' : 'text'}
                  required
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  className={`w-full px-3 py-2 text-sm tabular-nums border ${theme.border} ${theme.surface} ${theme.radius} focus:outline-none focus:ring-1 focus:ring-blue-600`}
                />
              </div>

              {authMode !== 'forgot' && (
                <div>
                  <label className={`block text-[11px] font-medium uppercase tracking-wider mb-1.5 ${theme.textSecondary}`}>
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className={`w-full px-3 py-2 pr-9 text-sm border ${theme.border} ${theme.surface} ${theme.radius} focus:outline-none focus:ring-1 focus:ring-blue-600`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={`absolute right-2.5 top-2.5 ${theme.textMuted}`}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {authMode === 'login' && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span className={theme.textSecondary}>Remember me</span>
                  </label>
                  <button type="button" onClick={() => setAuthMode('forgot')} className={`font-medium ${theme.accentText} hover:underline`}>
                    Forgot password?
                  </button>
                </div>
              )}

              <button type="submit" className={`w-full py-2 text-xs font-semibold ${theme.radius} ${theme.btnPrimary}`}>
                {authMode === 'login'
                  ? `Enter ${ROLE_META[authRoleTab].label} World`
                  : authMode === 'register'
                  ? 'Verify College Email'
                  : 'Send Reset Link'}
              </button>
            </form>

            <div className={`mt-5 pt-4 border-t ${theme.border} space-y-2.5`}>
              <div className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>
                Launch Single Demo World
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'student', label: 'Student' },
                  { id: 'coordinator', label: 'Coordinator' },
                  { id: 'admin', label: 'Super Admin' }
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => startRoleSession(d.id)}
                    className={`py-1.5 text-xs font-medium border ${theme.border} ${theme.subtle} ${theme.radius} hover:opacity-80`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={`mt-4 pt-3 border-t ${theme.border} text-center text-xs ${theme.textMuted}`}>
              {authMode === 'login' ? (
                <>
                  New student?{' '}
                  <button type="button" onClick={() => setAuthMode('register')} className={`font-medium ${theme.accentText} hover:underline`}>
                    First-time registration
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => setAuthMode('login')} className={`font-medium ${theme.accentText} hover:underline`}>
                  Return to Sign In
                </button>
              )}
            </div>
          </Card>
        </main>

        <footer className={`relative z-10 border-t ${theme.border} ${theme.surface} py-4`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className={`font-medium ${theme.textSecondary}`}>© 2026 Placement Metrics</div>
            <div className={`flex flex-wrap items-center gap-4 ${theme.textMuted}`}>
              <button type="button" onClick={() => setShowWelcomeAbout(true)} className="hover:underline">About Us</button>
              <button type="button" onClick={() => setShowWelcomeAbout(true)} className="hover:underline">Features</button>
              <span>Contact</span>
              <span>Privacy Policy</span>
              <span>Terms & Conditions</span>
            </div>
          </div>
        </footer>

        {showWelcomeAbout && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <Card theme={theme} className="max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-inherit pb-4">
                <div>
                  <h3 className="text-base font-semibold">About Placement Metrics & Meet the Developers</h3>
                  <p className={`text-xs ${theme.textMuted}`}>The team behind Placement Metrics</p>
                </div>
                <button type="button" onClick={() => setShowWelcomeAbout(false)} className={`p-1.5 border ${theme.border} ${theme.radius}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                Placement Metrics is a centralized student placement tracking and performance analytics platform designed to help students monitor academic progress, coding achievements, technical skills, projects, internships, and certifications.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {DEVELOPERS.map((dev) => (
                  <div key={dev.name} className={`p-4 border ${theme.border} ${theme.subtle} ${theme.radius} flex flex-col justify-between space-y-3`}>
                    <div>
                      <div className={`w-10 h-10 ${theme.radius} border ${theme.border} ${theme.surface} font-semibold text-xs flex items-center justify-center mb-3`}>
                        {dev.initials}
                      </div>
                      <div className="text-sm font-semibold">{dev.name}</div>
                      <div className={`text-xs ${theme.accentText} font-medium`}>{dev.role}</div>
                      <div className={`text-[11px] mb-2 tabular-nums ${theme.textMuted}`}>{dev.group}</div>
                      <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>{dev.bio}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-2 border-t border-inherit">
                      {dev.skills.map((s) => (
                        <span key={s} className={`text-[10px] px-1.5 py-0.5 border ${theme.border} ${theme.surface} rounded`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // 6. ISOLATED ROLE APPLICATION SHELL
  // ============================================================================
  const filteredMissingStudents = students.filter((s) => {
    if (s.missingDocs.length === 0) return false;
    const q = missingSearch.toLowerCase();
    const matchQ = s.name.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q);
    const matchSec = missingSectionFilter === 'ALL' || s.section === missingSectionFilter;
    const matchDoc = missingDocFilter === 'ALL' || s.missingDocs.includes(missingDocFilter);
    return matchQ && matchSec && matchDoc;
  });

  const trendPoints = [
    { month: 'Jul', you: 76, avg: 71 },
    { month: 'Aug', you: 80, avg: 73 },
    { month: 'Sep', you: 83, avg: 75 },
    { month: 'Oct', you: 86, avg: 77 },
    { month: 'Nov', you: 89, avg: 79 },
    { month: 'Dec', you: currentStudent.overallScore, avg: 81 }
  ];

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-semibold tracking-tight">Welcome back, {currentStudent.name}</h1>
                  <span className={`text-[11px] font-medium px-2 py-0.5 border ${theme.border} ${theme.surface} rounded tabular-nums`}>
                    II Year · Section AO1
                  </span>
                </div>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Personal placement readiness summary, verified coding activity, and document status.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5 self-start`}
              >
                Full Analytics <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {currentStudent.missingDocs.length > 0 && (
              <div className={`px-4 py-3 border border-amber-500/40 bg-amber-500/5 ${theme.radius} flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs`}>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    <strong className="font-semibold">Pending Document:</strong> {currentStudent.missingDocs.join(', ')} required before{' '}
                    <span className="tabular-nums font-medium">2026-12-18</span>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('documents')}
                  className={`px-3 py-1 text-xs font-medium border ${theme.border} ${theme.surface} ${theme.radius} shrink-0`}
                >
                  Upload Document
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <Card theme={theme} className="p-4 flex items-center justify-between">
                <div>
                  <div className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Placement Score</div>
                  <div className="text-2xl font-semibold tabular-nums mt-1">{currentStudent.overallScore}</div>
                  <div className="text-[11px] text-emerald-600 font-medium mt-1 tabular-nums">+2.4 vs last month</div>
                </div>
                <ScoreRing score={currentStudent.overallScore} theme={theme} />
              </Card>

              <Card theme={theme} className="p-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Class Rank (AO1)</span>
                  <Trophy className={`w-4 h-4 ${theme.textMuted}`} />
                </div>
                <div className="text-2xl font-semibold tabular-nums mt-2">#{currentAO1Rank}</div>
                <div className={`text-[11px] mt-1 ${theme.textMuted}`}>of {sectionAO1Students.length} students in Section AO1</div>
              </Card>

              <Card theme={theme} className="p-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Coding Problems</span>
                  <Code2 className={`w-4 h-4 ${theme.textMuted}`} />
                </div>
                <div className="text-2xl font-semibold tabular-nums mt-2">{currentStudent.codingSolved}</div>
                <div className={`text-[11px] mt-1 ${theme.textMuted}`}>API Verified · LeetCode</div>
              </Card>

              <Card theme={theme} className="p-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Certifications</span>
                  <Award className={`w-4 h-4 ${theme.textMuted}`} />
                </div>
                <div className="text-2xl font-semibold tabular-nums mt-2">{currentStudent.certsCount}</div>
                <div className={`text-[11px] mt-1 ${theme.textMuted}`}>Verified institutional records</div>
              </Card>
            </div>

            <div className="grid lg:grid-cols-12 gap-4">
              <Card theme={theme} className="lg:col-span-7 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-semibold">Placement Performance Trend</h2>
                    <p className={`text-xs ${theme.textMuted}`}>Your score vs Section AO1 average (Jul – Dec 2026)</p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-0.5" style={{ backgroundColor: theme.strokePrimary }} /> You
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-0.5" style={{ backgroundColor: theme.strokeSecondary }} /> AO1 Avg
                    </span>
                  </div>
                </div>
                <svg viewBox="0 0 520 185" className="w-full h-48 overflow-visible">
                  {[25, 65, 105, 145].map((y, idx) => (
                    <g key={y}>
                      <line x1="28" y1={y} x2="505" y2={y} stroke={theme.isDark ? '#27272A' : '#E5E7EB'} strokeDasharray="3 3" />
                      <text x="0" y={y + 4} fontSize="10" fill={theme.isDark ? '#71717A' : '#94A3B8'} className="tabular-nums">
                        {100 - idx * 15}
                      </text>
                    </g>
                  ))}
                  <polyline
                    fill="none"
                    stroke={theme.strokeSecondary}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    points={trendPoints.map((p, i) => `${50 + i * 88},${165 - (p.avg - 55) * 3.1}`).join(' ')}
                  />
                  <polyline
                    fill="none"
                    stroke={theme.strokePrimary}
                    strokeWidth="2"
                    points={trendPoints.map((p, i) => `${50 + i * 88},${165 - (p.you - 55) * 3.1}`).join(' ')}
                  />
                  {trendPoints.map((p, i) => {
                    const cx = 50 + i * 88;
                    const cy = 165 - (p.you - 55) * 3.1;
                    return (
                      <g
                        key={p.month}
                        onMouseEnter={() => setHoverMonthIdx(i)}
                        onMouseLeave={() => setHoverMonthIdx(null)}
                        className="cursor-pointer"
                      >
                        <circle cx={cx} cy={cy} r={hoverMonthIdx === i ? 4.5 : 3} fill={theme.strokePrimary} />
                        {hoverMonthIdx === i && (
                          <g>
                            <rect x={cx - 34} y={cy - 28} width="68" height="20" rx="4" fill={theme.isDark ? '#FAFAFA' : '#0F172A'} />
                            <text x={cx} y={cy - 15} textAnchor="middle" fontSize="10" fontWeight="600" fill={theme.isDark ? '#09090B' : '#FFFFFF'}>
                              {p.you} / {p.avg}
                            </text>
                          </g>
                        )}
                        <text x={cx} y="180" textAnchor="middle" fontSize="10" fill={theme.isDark ? '#A1A1AA' : '#64748B'}>
                          {p.month}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </Card>

              <Card theme={theme} className="lg:col-span-5 p-5">
                <h2 className="text-sm font-semibold">Category Score Breakdown</h2>
                <p className={`text-xs mb-4 ${theme.textMuted}`}>Weighted according to active institutional configuration</p>
                <div className="space-y-3">
                  {[
                    { label: 'Academics', key: 'academics' },
                    { label: 'Coding Performance', key: 'coding' },
                    { label: 'Projects', key: 'projects' },
                    { label: 'Internships', key: 'internships' },
                    { label: 'Certifications', key: 'certifications' },
                    { label: 'Skills & Achievements', key: 'skills' }
                  ].map((c) => (
                    <div key={c.key}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium">
                          {c.label} <span className={`tabular-nums ${theme.textMuted}`}>({weights[c.key]}%)</span>
                        </span>
                        <span className="font-semibold tabular-nums">{currentStudent.scores[c.key]}/100</span>
                      </div>
                      <div className={`h-1.5 rounded-full overflow-hidden ${theme.subtle}`}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${currentStudent.scores[c.key]}%`, backgroundColor: theme.strokePrimary }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              <Card theme={theme} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Recent Projects & Internships</h2>
                  <button type="button" onClick={() => setActiveTab('projects')} className={`text-xs font-medium ${theme.accentText} hover:underline`}>
                    Manage all
                  </button>
                </div>
                <div className={`divide-y ${theme.border}`}>
                  {projects.slice(0, 3).map((p) => (
                    <div key={p.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{p.title}</div>
                        <div className={`text-[11px] ${theme.textMuted}`}>{p.company || p.category} · {p.date}</div>
                      </div>
                      <StatusBadge status={p.status} theme={theme} />
                    </div>
                  ))}
                </div>
              </Card>

              <Card theme={theme} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Recent Notifications & Deadlines</h2>
                  <button type="button" onClick={() => setActiveTab('notifications')} className={`text-xs font-medium ${theme.accentText} hover:underline`}>
                    View all
                  </button>
                </div>
                <div className={`divide-y ${theme.border}`}>
                  {notifications.slice(0, 3).map((n) => (
                    <div key={n.id} className="py-2.5 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold">{n.title}</div>
                        <div className={`text-[11px] mt-0.5 ${theme.textMuted}`}>{n.body}</div>
                      </div>
                      <span className={`text-[10px] shrink-0 tabular-nums ${theme.textMuted}`}>{n.time}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            <p className={`text-[11px] ${theme.textMuted}`}>
              Note: Scores, rankings, and counts displayed in this workspace are illustrative demonstration records.
            </p>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-5">
            <Card theme={theme} className="p-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b ${theme.border}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${theme.radius} border ${theme.border} ${theme.subtle} font-semibold text-lg flex items-center justify-center`}>
                    MA
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold">{currentStudent.name}</h1>
                    <div className={`text-xs tabular-nums ${theme.textSecondary}`}>
                      {currentStudent.regNo} · {currentStudent.dept}
                    </div>
                    <div className={`text-xs mt-0.5 font-medium ${theme.accentText}`}>
                      {currentStudent.year} · Section {currentStudent.section}
                    </div>
                  </div>
                </div>
                <div className="sm:w-56">
                  <div className="flex justify-between text-xs mb-1">
                    <span className={theme.textSecondary}>Profile Completion</span>
                    <span className="font-semibold tabular-nums">{currentStudent.profileComplete}%</span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${theme.subtle}`}>
                    <div className="h-full" style={{ width: `${currentStudent.profileComplete}%`, backgroundColor: theme.strokePrimary }} />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 pt-5 text-xs">
                <div className="space-y-2">
                  <div className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Personal Information</div>
                  <div><span className={theme.textMuted}>College Email:</span> {currentStudent.email}</div>
                  <div className="tabular-nums"><span className={theme.textMuted}>Phone:</span> {currentStudent.phone}</div>
                  <div><span className={theme.textMuted}>Department:</span> {currentStudent.dept}</div>
                </div>
                <div className="space-y-2">
                  <div className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Academic Standing</div>
                  <div className="tabular-nums"><span className={theme.textMuted}>CGPA:</span> <strong>{currentStudent.cgpa.toFixed(2)} / 10.00</strong></div>
                  <div><span className={theme.textMuted}>Academic Group:</span> II Year · Section AO1</div>
                  <div className="tabular-nums"><span className={theme.textMuted}>Active Backlogs:</span> 0</div>
                </div>
                <div className="space-y-2">
                  <div className={`text-[11px] font-medium uppercase tracking-wider ${theme.textMuted}`}>Faculty Advisor</div>
                  <div className="font-semibold">Dr. Kavitha Raman</div>
                  <div className={`tabular-nums ${theme.textMuted}`}>FAC-CSE-204 · Dept. of CSE</div>
                  <div className={theme.textMuted}>kavitha.r@college.edu</div>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              <Card theme={theme} className="p-5">
                <h2 className="text-sm font-semibold mb-3">Semester-Wise SGPA</h2>
                <table className="w-full text-xs text-left">
                  <thead className={`border-b ${theme.border} ${theme.textMuted}`}>
                    <tr>
                      <th className="py-2 font-medium">Semester</th>
                      <th className="py-2 font-medium text-right">Credits</th>
                      <th className="py-2 font-medium text-right">SGPA</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${theme.border} tabular-nums`}>
                    {[
                      { sem: 'Semester I', cr: 21, sgpa: '8.35' },
                      { sem: 'Semester II', cr: 22, sgpa: '8.52' },
                      { sem: 'Semester III', cr: 23, sgpa: '8.68' },
                      { sem: 'Semester IV', cr: 22, sgpa: '8.85' }
                    ].map((r) => (
                      <tr key={r.sem}>
                        <td className="py-2 font-medium">{r.sem}</td>
                        <td className="py-2 text-right">{r.cr}</td>
                        <td className="py-2 text-right font-semibold">{r.sgpa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>

              <Card theme={theme} className="p-5 space-y-4">
                <h2 className="text-sm font-semibold">Skills & Areas of Interest</h2>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className={`text-[11px] uppercase tracking-wider mb-1.5 ${theme.textMuted}`}>Programming & Technical</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['React', 'TypeScript', 'Python', 'Tailwind CSS', 'Node.js', 'SQL', 'PyTorch', 'Git'].map((s) => (
                        <span key={s} className={`px-2 py-0.5 border ${theme.border} ${theme.subtle} rounded`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className={`text-[11px] uppercase tracking-wider mb-1.5 ${theme.textMuted}`}>Soft Skills & Interests</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['System Design', 'Technical Writing', 'Team Leadership', 'Applied AI'].map((s) => (
                        <span key={s} className={`px-2 py-0.5 border ${theme.border} ${theme.subtle} rounded`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-5">
            <Card theme={theme} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-base font-semibold">Placement Analytics & Score Audit</h1>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Transparent score calculation based on verified student data and Section AO1 benchmarks.
                </p>
              </div>
              <ScoreRing score={currentStudent.overallScore} theme={theme} size={74} />
            </Card>

            <div className="grid lg:grid-cols-2 gap-4">
              <Card theme={theme} className="p-5">
                <h2 className="text-sm font-semibold mb-4">Category Comparison vs Section AO1 Average</h2>
                <div className="space-y-3.5 text-xs">
                  {[
                    { name: 'Academics', you: currentStudent.scores.academics, avg: 86 },
                    { name: 'Coding Performance', you: currentStudent.scores.coding, avg: 84 },
                    { name: 'Projects', you: currentStudent.scores.projects, avg: 85 },
                    { name: 'Internships', you: currentStudent.scores.internships, avg: 79 },
                    { name: 'Certifications', you: currentStudent.scores.certifications, avg: 84 },
                    { name: 'Skills & Achievements', you: currentStudent.scores.skills, avg: 83 }
                  ].map((r) => (
                    <div key={r.name} className="space-y-1">
                      <div className="flex justify-between tabular-nums">
                        <span className="font-medium">{r.name}</span>
                        <span>
                          You <strong>{r.you}</strong> · AO1 Avg {r.avg}
                        </span>
                      </div>
                      <div className={`h-1.5 rounded-full overflow-hidden ${theme.subtle}`}>
                        <div className="h-full" style={{ width: `${r.you}%`, backgroundColor: theme.strokePrimary }} />
                      </div>
                      <div className={`h-1 rounded-full overflow-hidden ${theme.subtle}`}>
                        <div className="h-full" style={{ width: `${r.avg}%`, backgroundColor: theme.strokeSecondary }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card theme={theme} className="p-5">
                <h2 className="text-sm font-semibold mb-4">Transparent Scoring Formula</h2>
                <table className="w-full text-xs text-left">
                  <thead className={`border-b ${theme.border} ${theme.textMuted}`}>
                    <tr>
                      <th className="py-2 font-medium">Category</th>
                      <th className="py-2 font-medium text-right">Weight</th>
                      <th className="py-2 font-medium text-right">Raw</th>
                      <th className="py-2 font-medium text-right">Weighted</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${theme.border} tabular-nums`}>
                    {Object.entries(weights).map(([k, w]) => (
                      <tr key={k}>
                        <td className="py-2 capitalize font-medium">{k}</td>
                        <td className="py-2 text-right">{w}%</td>
                        <td className="py-2 text-right">{currentStudent.scores[k]}</td>
                        <td className="py-2 text-right font-semibold">{((currentStudent.scores[k] * w) / 100).toFixed(1)}</td>
                      </tr>
                    ))}
                    <tr className={theme.subtle}>
                      <td className="py-2.5 font-semibold">Total Placement Score</td>
                      <td className="py-2.5 text-right font-semibold">100%</td>
                      <td className="py-2.5 text-right">—</td>
                      <td className="py-2.5 text-right font-semibold">{currentStudent.overallScore}</td>
                    </tr>
                  </tbody>
                </table>
              </Card>
            </div>
          </div>
        );

      case 'coding':
        return (
          <div className="grid lg:grid-cols-2 gap-4">
            <Card theme={theme} className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Github className="w-5 h-5" />
                  <div>
                    <h2 className="text-sm font-semibold">GitHub</h2>
                    <div className={`text-xs ${theme.textMuted}`}>github.com/malik-ausaib</div>
                  </div>
                </div>
                <StatusBadge status="Verified" theme={theme} />
              </div>

              <div className="grid grid-cols-3 gap-3 tabular-nums">
                {[
                  { label: 'Public Repos', val: '28' },
                  { label: 'Contributions', val: '614' },
                  { label: 'Stars', val: '94' }
                ].map((m) => (
                  <div key={m.label} className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                    <div className={`text-[10px] uppercase tracking-wider ${theme.textMuted}`}>{m.label}</div>
                    <div className="text-lg font-semibold mt-0.5">{m.val}</div>
                  </div>
                ))}
              </div>

              <div>
                <div className={`text-[11px] font-medium uppercase tracking-wider mb-2 ${theme.textMuted}`}>
                  26-Week Contribution Activity
                </div>
                <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(26, minmax(0, 1fr))' }}>
                  {Array.from({ length: 130 }).map((_, idx) => {
                    const lvl = (idx * 11 + 5) % 4;
                    const op = ['opacity-15', 'opacity-40', 'opacity-70', 'opacity-100'][lvl];
                    return (
                      <div
                        key={idx}
                        className={`h-2.5 rounded-[2px] ${op}`}
                        style={{ backgroundColor: theme.strokePrimary }}
                        title={`Day ${idx + 1}: ${lvl * 2} contributions`}
                      />
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card theme={theme} className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5" />
                  <div>
                    <h2 className="text-sm font-semibold">LeetCode</h2>
                    <div className={`text-xs tabular-nums ${theme.textMuted}`}>malik_ausaib · Contest Rating 1,785</div>
                  </div>
                </div>
                <StatusBadge status="Verified" theme={theme} />
              </div>

              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                  <div className="text-[10px] uppercase tracking-wider text-emerald-600 font-medium">Easy</div>
                  <div className="text-lg font-semibold mt-0.5">128</div>
                </div>
                <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                  <div className="text-[10px] uppercase tracking-wider text-amber-600 font-medium">Medium</div>
                  <div className="text-lg font-semibold mt-0.5">168</div>
                </div>
                <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                  <div className="text-[10px] uppercase tracking-wider text-rose-600 font-medium">Hard</div>
                  <div className="text-lg font-semibold mt-0.5">46</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                  <span className="font-medium">Total Verified Problems: 342</span>
                  <span className={theme.textMuted}>Self-Reported: 0</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden flex">
                  <div className="bg-emerald-500 h-full" style={{ width: '37%' }} />
                  <div className="bg-amber-500 h-full" style={{ width: '49%' }} />
                  <div className="bg-rose-500 h-full" style={{ width: '14%' }} />
                </div>
              </div>
            </Card>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className={`inline-flex p-1 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                {[
                  { id: 'project', label: 'Projects' },
                  { id: 'internship', label: 'Internships' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProjectTab(t.id)}
                    className={`px-3 py-1 text-xs font-medium ${theme.radius} ${
                      projectTab === t.id ? `${theme.surface} border ${theme.border}` : theme.textMuted
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowAddProject(true)}
                className={`px-3 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5`}
              >
                <Plus className="w-3.5 h-3.5" /> Add {projectTab === 'project' ? 'Project' : 'Internship'}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {projects
                .filter((p) => p.kind === projectTab)
                .map((p) => (
                  <Card key={p.id} theme={theme} className="p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div>
                          <h3 className="text-sm font-semibold">{p.title}</h3>
                          <div className={`text-xs ${theme.textMuted}`}>{p.company || p.category} · {p.date}</div>
                        </div>
                        <StatusBadge status={p.status} theme={theme} />
                      </div>
                      <p className={`text-xs leading-relaxed mt-2 ${theme.textSecondary}`}>{p.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-inherit">
                      {p.tech.map((t) => (
                        <span key={t} className={`text-[11px] px-2 py-0.5 border ${theme.border} ${theme.subtle} rounded`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        );

      case 'certifications':
        return (
          <div className="space-y-5">
            <Card theme={theme} className="overflow-x-auto">
              <div className={`px-5 py-3.5 border-b ${theme.border} flex items-center justify-between`}>
                <h2 className="text-sm font-semibold">Verified Certifications</h2>
                <span className={`text-xs tabular-nums ${theme.textMuted}`}>{certs.length} records</span>
              </div>
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Certification</th>
                    <th className="px-5 py-2.5 font-medium">Issuing Organization</th>
                    <th className="px-5 py-2.5 font-medium">Credential ID</th>
                    <th className="px-5 py-2.5 font-medium">Issue Date</th>
                    <th className="px-5 py-2.5 font-medium">Status</th>
                    <th className="px-5 py-2.5 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border}`}>
                  {certs.map((c) => (
                    <tr key={c.id} className={theme.hoverRow}>
                      <td className="px-5 py-3 font-medium">{c.name}</td>
                      <td className={`px-5 py-3 ${theme.textSecondary}`}>{c.org}</td>
                      <td className="px-5 py-3 tabular-nums">{c.certId}</td>
                      <td className="px-5 py-3 tabular-nums">{c.date}</td>
                      <td className="px-5 py-3"><StatusBadge status={c.status} theme={theme} /></td>
                      <td className="px-5 py-3 text-right">
                        <button type="button" onClick={() => setPreviewCert(c)} className={`font-medium ${theme.accentText} hover:underline`}>
                          Preview
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card theme={theme} className="p-5">
              <h2 className="text-sm font-semibold mb-3">Achievements & Competitions</h2>
              <div className={`divide-y ${theme.border}`}>
                {INITIAL_ACHIEVEMENTS.map((a) => (
                  <div key={a.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-semibold">{a.title}</div>
                      <div className={theme.textMuted}>{a.detail}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`px-2 py-0.5 border ${theme.border} ${theme.subtle} rounded`}>{a.category}</span>
                      <span className={`tabular-nums ${theme.textMuted}`}>{a.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-5">
            <Card theme={theme} className="p-5 border-dashed">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                    <Upload className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Upload or Replace Placement Document</div>
                    <div className={`text-xs ${theme.textMuted}`}>Supported formats: PDF, DOCX (Max 5 MB)</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={uploadingDocType}
                    onChange={(e) => setUploadingDocType(e.target.value)}
                    className={`px-2.5 py-1.5 text-xs border ${theme.border} ${theme.surface} ${theme.radius}`}
                  >
                    {['Resume', 'Academic Mark Sheets', 'Government/College ID', 'Internship Certificate', 'Project Certificates'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleSimulatedUpload}
                    className={`px-3.5 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary}`}
                  >
                    Browse & Upload
                  </button>
                </div>
              </div>
              {uploadProgress > 0 && (
                <div className="mt-4">
                  <div className={`h-1.5 rounded-full overflow-hidden ${theme.subtle}`}>
                    <div className="h-full" style={{ width: `${uploadProgress}%`, backgroundColor: theme.strokePrimary }} />
                  </div>
                  <div className={`text-[11px] mt-1 tabular-nums ${theme.textMuted}`}>Uploading... {uploadProgress}%</div>
                </div>
              )}
            </Card>

            <Card theme={theme} className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-5 py-3 font-medium">Document Type</th>
                    <th className="px-5 py-3 font-medium">File Name</th>
                    <th className="px-5 py-3 font-medium">Submitted</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Coordinator Feedback</th>
                    <th className="px-5 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border}`}>
                  {documents
                    .filter((d) => d.studentId === 'STU-01')
                    .map((d) => (
                      <tr key={d.id} className={theme.hoverRow}>
                        <td className="px-5 py-3 font-medium">{d.type}</td>
                        <td className={`px-5 py-3 ${theme.textSecondary}`}>{d.fileName || '—'}</td>
                        <td className="px-5 py-3 tabular-nums">{d.date}</td>
                        <td className="px-5 py-3"><StatusBadge status={d.status} theme={theme} /></td>
                        <td className={`px-5 py-3 ${theme.textMuted}`}>{d.feedback || '—'}</td>
                        <td className="px-5 py-3 text-right">
                          {d.fileName ? (
                            <button type="button" onClick={() => setPreviewDoc(d)} className={`font-medium ${theme.accentText} hover:underline`}>
                              Inspect
                            </button>
                          ) : (
                            <span className={theme.textMuted}>Pending</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </Card>
          </div>
        );

      case 'leaderboard': {
        const filtered = sectionAO1Students.filter(
          (s) =>
            s.name.toLowerCase().includes(leaderboardSearch.toLowerCase()) ||
            s.regNo.toLowerCase().includes(leaderboardSearch.toLowerCase())
        );
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-base font-semibold">Section AO1 Leaderboard</h1>
                <p className={`text-xs ${theme.textMuted}`}>Illustrative rankings computed live from institutional weights</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['overall', 'academics', 'coding', 'projects', 'certifications'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setLeaderboardCat(c)}
                    className={`px-2.5 py-1 text-xs font-medium capitalize border ${theme.radius} ${
                      leaderboardCat === c ? theme.activeNav : `${theme.border} ${theme.surface} ${theme.textSecondary}`
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {sectionAO1Students.slice(0, 3).map((s, idx) => {
                const rankColor =
                  idx === 0
                    ? 'text-amber-600 border-amber-500/40'
                    : idx === 1
                    ? 'text-slate-500 border-slate-400/40'
                    : 'text-orange-700 border-orange-600/40';
                return (
                  <Card key={s.id} theme={theme} className="p-4 flex items-center justify-between">
                    <div>
                      <span className={`inline-block text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 border rounded mb-1.5 ${rankColor}`}>
                        Rank #{idx + 1}
                      </span>
                      <div className="text-sm font-semibold">{s.name}</div>
                      <div className={`text-[11px] tabular-nums ${theme.textMuted}`}>{s.regNo} · AO1</div>
                    </div>
                    <div className="text-xl font-semibold tabular-nums">
                      {leaderboardCat === 'overall' ? s.overallScore : s.scores[leaderboardCat]}
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card theme={theme} className="overflow-x-auto">
              <div className={`p-3.5 border-b ${theme.border} flex items-center justify-between`}>
                <input
                  type="text"
                  value={leaderboardSearch}
                  onChange={(e) => setLeaderboardSearch(e.target.value)}
                  placeholder="Filter by name or registration number..."
                  className={`px-3 py-1.5 text-xs border ${theme.border} ${theme.subtle} ${theme.radius} w-64 focus:outline-none`}
                />
                <span className={`text-xs tabular-nums ${theme.textMuted}`}>{filtered.length} students</span>
              </div>
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Rank</th>
                    <th className="px-5 py-2.5 font-medium">Student</th>
                    <th className="px-5 py-2.5 font-medium">Reg. Number</th>
                    <th className="px-5 py-2.5 font-medium text-right">CGPA</th>
                    <th className="px-5 py-2.5 font-medium text-right">Coding</th>
                    <th className="px-5 py-2.5 font-medium text-right">Score</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border} tabular-nums`}>
                  {filtered.map((s, idx) => (
                    <tr key={s.id} className={s.id === 'STU-01' ? theme.activeNav : theme.hoverRow}>
                      <td className="px-5 py-3 font-semibold">#{idx + 1}</td>
                      <td className="px-5 py-3 font-medium">
                        {s.name} {s.id === 'STU-01' && <span className="text-[10px] opacity-75">(You)</span>}
                      </td>
                      <td className={`px-5 py-3 ${theme.textSecondary}`}>{s.regNo}</td>
                      <td className="px-5 py-3 text-right">{s.cgpa.toFixed(2)}</td>
                      <td className="px-5 py-3 text-right">{s.codingSolved}</td>
                      <td className="px-5 py-3 text-right font-semibold">
                        {leaderboardCat === 'overall' ? s.overallScore : s.scores[leaderboardCat]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        );
      }

      case 'notifications': {
        const list = notifications.filter((n) => {
          if (notifFilter === 'All') return true;
          if (notifFilter === 'Unread') return n.unread;
          return n.category === notifFilter;
        });
        return (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Unread', 'Documents', 'Score Updates', 'Announcements'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setNotifFilter(f)}
                    className={`px-2.5 py-1 text-xs font-medium border ${theme.radius} ${
                      notifFilter === f ? theme.activeNav : `${theme.border} ${theme.surface} ${theme.textSecondary}`
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                  notify('All notifications marked as read.');
                }}
                className={`text-xs font-medium ${theme.accentText} hover:underline`}
              >
                Mark all read
              </button>
            </div>
            <Card theme={theme} className={`divide-y ${theme.border}`}>
              {list.map((n) => (
                <div
                  key={n.id}
                  onClick={() => setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
                  className={`p-4 flex items-start justify-between gap-4 cursor-pointer ${theme.hoverRow}`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${n.unread ? 'bg-blue-600' : 'bg-transparent'}`} />
                    <div>
                      <div className="text-xs font-semibold">{n.title}</div>
                      <div className={`text-xs mt-0.5 ${theme.textSecondary}`}>{n.body}</div>
                    </div>
                  </div>
                  <span className={`text-[11px] shrink-0 tabular-nums ${theme.textMuted}`}>{n.time}</span>
                </div>
              ))}
            </Card>
          </div>
        );
      }

      case 'themes':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-base font-semibold">Themes & Workspace Settings</h1>
                <p className={`text-xs ${theme.textMuted}`}>Choose a Standard enterprise mode or enter one of five Superhero Worlds.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAnimationsEnabled(!animationsEnabled)}
                  className={`px-3 py-1.5 text-xs font-medium border ${theme.border} ${theme.surface} ${theme.radius}`}
                >
                  Animations: {animationsEnabled ? 'Enabled' : 'Disabled'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setThemeId('normal');
                    setAnimationsEnabled(true);
                    notify('Restored default theme.');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium border ${theme.border} ${theme.subtle} ${theme.radius}`}
                >
                  Restore Default
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {Object.values(THEMES).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    switchTheme(t.id);
                    notify(`Entered ${t.name}${t.isHero ? ' World' : ' Mode'}.`);
                  }}
                  className={`p-4 text-left border ${theme.radius} ${theme.surface} ${
                    themeId === t.id ? 'ring-1 ring-blue-600 border-blue-600' : theme.border
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-medium uppercase tracking-wider ${theme.textMuted}`}>{t.category}</span>
                    {themeId === t.id && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </div>
                  <div className="flex gap-1.5 mb-3">
                    {t.swatches.map((hex, i) => (
                      <span key={i} className="w-4 h-4 rounded-sm border border-black/15" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                  <div className="text-xs font-semibold">{t.name}</div>
                  <div className={`text-[11px] mt-0.5 ${theme.textMuted}`}>{t.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'coord_dashboard': {
        const pendingDocs = documents.filter((d) => d.status === 'Submitted' || d.status === 'Under Review').length;
        const verifiedDocs = documents.filter((d) => d.status === 'Verified').length;
        const missingCount = sectionAO1Students.reduce((acc, s) => acc + s.missingDocs.length, 0);
        const avgAO1 = (sectionAO1Students.reduce((acc, s) => acc + s.overallScore, 0) / sectionAO1Students.length).toFixed(1);
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-semibold tracking-tight">Coordinator Desk · Section AO1</h1>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Signed in as <strong>Dr. Kavitha Raman</strong> ({sessionUserId}) · Dedicated verification & compliance workflow.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('coord_verify')}
                className={`px-3 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5 self-start`}
              >
                Review Queue ({pendingDocs}) <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5 tabular-nums">
              {[
                { label: 'Students (AO1)', val: sectionAO1Students.length },
                { label: 'Profiles Ready', val: sectionAO1Students.filter((s) => s.profileComplete >= 85).length },
                { label: 'Pending Review', val: pendingDocs },
                { label: 'Verified Docs', val: verifiedDocs },
                { label: 'Missing Docs', val: missingCount },
                { label: 'AO1 Avg Score', val: avgAO1 }
              ].map((k) => (
                <Card key={k.label} theme={theme} className="p-4">
                  <div className={`text-[10px] font-medium uppercase tracking-wider ${theme.textMuted}`}>{k.label}</div>
                  <div className="text-xl font-semibold mt-1">{k.val}</div>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              <Card theme={theme} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Top Performers (Section AO1)</h2>
                  <button type="button" onClick={() => setActiveTab('coord_students')} className={`text-xs font-medium ${theme.accentText} hover:underline`}>
                    View roster
                  </button>
                </div>
                <div className={`divide-y ${theme.border} text-xs tabular-nums`}>
                  {sectionAO1Students.slice(0, 3).map((s, idx) => (
                    <div key={s.id} className="py-2.5 flex items-center justify-between">
                      <div>
                        <span className="font-semibold">#{idx + 1} {s.name}</span>
                        <span className={`ml-2 ${theme.textMuted}`}>{s.regNo}</span>
                      </div>
                      <span className="font-semibold">{s.overallScore}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card theme={theme} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">Coordinator Tasks</h2>
                  <button type="button" onClick={() => setActiveTab('coord_missing')} className={`text-xs font-medium ${theme.accentText} hover:underline`}>
                    Open Missing Docs
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <button type="button" onClick={() => setActiveTab('coord_verify')} className={`w-full text-left px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius} flex justify-between`}>
                    <span>Review pending document submissions</span>
                    <span className="font-semibold tabular-nums">{pendingDocs}</span>
                  </button>
                  <button type="button" onClick={() => setActiveTab('coord_missing')} className={`w-full text-left px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius} flex justify-between`}>
                    <span>Send missing-document email reminders</span>
                    <span className="font-semibold tabular-nums">{missingCount}</span>
                  </button>
                </div>
              </Card>
            </div>
          </div>
        );
      }

      case 'coord_students':
        return (
          <Card theme={theme} className="overflow-x-auto">
            <div className={`px-5 py-3.5 border-b ${theme.border} flex items-center justify-between`}>
              <h1 className="text-sm font-semibold">
                {role === 'admin' ? 'All Sections Student Directory' : 'Section AO1 Student Roster'}
              </h1>
              <span className={`text-xs tabular-nums ${theme.textMuted}`}>
                {(role === 'admin' ? rankedStudents : sectionAO1Students).length} students
              </span>
            </div>
            <table className="w-full text-xs text-left">
              <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                <tr>
                  <th className="px-5 py-2.5 font-medium">Student</th>
                  <th className="px-5 py-2.5 font-medium">Section</th>
                  <th className="px-5 py-2.5 font-medium text-right">CGPA</th>
                  <th className="px-5 py-2.5 font-medium text-right">Profile</th>
                  <th className="px-5 py-2.5 font-medium text-right">Score</th>
                  <th className="px-5 py-2.5 font-medium">Missing Docs</th>
                  <th className="px-5 py-2.5 font-medium text-right">Detail</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme.border} tabular-nums`}>
                {(role === 'admin' ? rankedStudents : sectionAO1Students).map((s) => (
                  <tr key={s.id} className={theme.hoverRow}>
                    <td className="px-5 py-3">
                      <div className="font-medium">{s.name}</div>
                      <div className={`text-[11px] ${theme.textMuted}`}>{s.regNo}</div>
                    </td>
                    <td className="px-5 py-3">{s.section}</td>
                    <td className="px-5 py-3 text-right">{s.cgpa.toFixed(2)}</td>
                    <td className="px-5 py-3 text-right">{s.profileComplete}%</td>
                    <td className="px-5 py-3 text-right font-semibold">{s.overallScore}</td>
                    <td className="px-5 py-3">
                      {s.missingDocs.length === 0 ? (
                        <StatusBadge status="Verified" theme={theme} />
                      ) : (
                        <span className="text-amber-600 font-medium">{s.missingDocs.join(', ')}</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button type="button" onClick={() => setSelectedStudentDetail(s)} className={`font-medium ${theme.accentText} hover:underline`}>
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        );

      case 'coord_verify':
        return (
          <Card theme={theme} className={`divide-y ${theme.border}`}>
            <div className="px-5 py-3.5 font-semibold text-sm">Document Verification Queue</div>
            {documents.map((d) => (
              <div key={d.id} className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">{d.studentName}</span>
                    <span className={`tabular-nums ${theme.textMuted}`}>{d.regNo} · {d.section}</span>
                    <StatusBadge status={d.status} theme={theme} />
                  </div>
                  <div className={`mt-1 ${theme.textMuted}`}>
                    {d.type} · {d.fileName || 'No file'} · <span className="tabular-nums">{d.date}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Feedback comment..."
                    value={verifyFeedback[d.id] || ''}
                    onChange={(e) => setVerifyFeedback({ ...verifyFeedback, [d.id]: e.target.value })}
                    className={`px-2.5 py-1.5 text-xs border ${theme.border} ${theme.subtle} ${theme.radius}`}
                  />
                  <button type="button" onClick={() => handleDocumentDecision(d.id, 'Verified')} className={`px-2.5 py-1.5 text-xs font-medium ${theme.radius} bg-emerald-600 text-white`}>
                    Verify
                  </button>
                  <button type="button" onClick={() => handleDocumentDecision(d.id, 'Resubmission Required')} className={`px-2.5 py-1.5 text-xs font-medium ${theme.radius} border ${theme.border} ${theme.subtle}`}>
                    Resubmit
                  </button>
                  <button type="button" onClick={() => handleDocumentDecision(d.id, 'Rejected')} className={`px-2.5 py-1.5 text-xs font-medium ${theme.radius} bg-rose-600 text-white`}>
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </Card>
        );

      case 'coord_missing':
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-base font-semibold">Missing Documents & Email Notification System</h1>
                <p className={`text-xs ${theme.textMuted}`}>Filter pending submissions, preview email templates, and audit delivery history.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEmailPreview(true)}
                  className={`px-3 py-1.5 text-xs font-medium border ${theme.border} ${theme.surface} ${theme.radius}`}
                >
                  Preview Email
                </button>
                <button
                  type="button"
                  onClick={handleSendReminders}
                  className={`px-3.5 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5`}
                >
                  <Send className="w-3.5 h-3.5" /> Send Reminder ({selectedMissingIds.length})
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Search student or Reg No..."
                value={missingSearch}
                onChange={(e) => setMissingSearch(e.target.value)}
                className={`px-3 py-1.5 text-xs border ${theme.border} ${theme.surface} ${theme.radius}`}
              />
              <select
                value={missingSectionFilter}
                onChange={(e) => setMissingSectionFilter(e.target.value)}
                className={`px-3 py-1.5 text-xs border ${theme.border} ${theme.surface} ${theme.radius}`}
              >
                <option value="ALL">All Sections</option>
                <option value="AO1">Section AO1</option>
                <option value="AO2">Section AO2</option>
                <option value="AO3">Section AO3</option>
              </select>
              <select
                value={missingDocFilter}
                onChange={(e) => setMissingDocFilter(e.target.value)}
                className={`px-3 py-1.5 text-xs border ${theme.border} ${theme.surface} ${theme.radius}`}
              >
                <option value="ALL">All Document Types</option>
                <option value="Resume">Resume</option>
                <option value="Academic Mark Sheets">Academic Mark Sheets</option>
                <option value="Internship Certificate">Internship Certificate</option>
                <option value="Project Certificates">Project Certificates</option>
                <option value="Government/College ID">Government/College ID</option>
              </select>
              <input
                type="date"
                value={emailDeadline}
                onChange={(e) => setEmailDeadline(e.target.value)}
                className={`px-3 py-1.5 text-xs tabular-nums border ${theme.border} ${theme.surface} ${theme.radius}`}
              />
            </div>

            <Card theme={theme} className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-4 py-2.5 w-10">Select</th>
                    <th className="px-4 py-2.5 font-medium">Student</th>
                    <th className="px-4 py-2.5 font-medium">Section</th>
                    <th className="px-4 py-2.5 font-medium">Missing Document(s)</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border}`}>
                  {filteredMissingStudents.map((s) => (
                    <tr key={s.id} className={theme.hoverRow}>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedMissingIds.includes(s.id)}
                          onChange={(e) =>
                            setSelectedMissingIds((prev) =>
                              e.target.checked ? [...prev, s.id] : prev.filter((id) => id !== s.id)
                            )
                          }
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{s.name}</div>
                        <div className={`text-[11px] tabular-nums ${theme.textMuted}`}>{s.regNo}</div>
                      </td>
                      <td className="px-4 py-3">{s.section}</td>
                      <td className="px-4 py-3 font-medium text-amber-600">{s.missingDocs.join(', ')}</td>
                      <td className="px-4 py-3"><StatusBadge status="Pending" theme={theme} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card theme={theme} className="overflow-x-auto">
              <div className={`px-5 py-3 border-b ${theme.border} text-xs font-semibold`}>Email Tracking & Audit History</div>
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Student</th>
                    <th className="px-4 py-2.5 font-medium">Document(s)</th>
                    <th className="px-4 py-2.5 font-medium">Sent By</th>
                    <th className="px-4 py-2.5 font-medium">Sent Date</th>
                    <th className="px-4 py-2.5 font-medium">Email</th>
                    <th className="px-4 py-2.5 font-medium">Delivery</th>
                    <th className="px-4 py-2.5 font-medium">Submission</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border} tabular-nums`}>
                  {emailHistory.map((h) => (
                    <tr key={h.id} className={theme.hoverRow}>
                      <td className="px-4 py-2.5">
                        <div className="font-medium">{h.student}</div>
                        <div className={`text-[10px] ${theme.textMuted}`}>{h.regNo}</div>
                      </td>
                      <td className="px-4 py-2.5">{h.document}</td>
                      <td className="px-4 py-2.5">{h.sentBy}</td>
                      <td className="px-4 py-2.5">{h.sentDate}</td>
                      <td className="px-4 py-2.5"><StatusBadge status={h.emailStatus} theme={theme} /></td>
                      <td className="px-4 py-2.5"><StatusBadge status={h.deliveryStatus} theme={theme} /></td>
                      <td className="px-4 py-2.5"><StatusBadge status={h.submissionStatus} theme={theme} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        );

      case 'coord_performance':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-base font-semibold">Performance Management & CSV Reports</h1>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    exportCSV(
                      'Placement_Metrics_Rankings.csv',
                      ['Rank', 'Name', 'RegNo', 'Section', 'CGPA', 'OverallScore'],
                      rankedStudents.map((s, i) => [i + 1, s.name, s.regNo, s.section, s.cgpa, s.overallScore])
                    )
                  }
                  className={`px-3 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5`}
                >
                  <Download className="w-3.5 h-3.5" /> Export Rankings CSV
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportCSV(
                      'Missing_Documents_Report.csv',
                      ['Name', 'RegNo', 'Section', 'MissingDocuments'],
                      students.filter((s) => s.missingDocs.length > 0).map((s) => [s.name, s.regNo, s.section, s.missingDocs.join('; ')])
                    )
                  }
                  className={`px-3 py-1.5 text-xs font-medium border ${theme.border} ${theme.surface} ${theme.radius} inline-flex items-center gap-1.5`}
                >
                  <Download className="w-3.5 h-3.5" /> Missing Docs CSV
                </button>
              </div>
            </div>

            <Card theme={theme} className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Rank</th>
                    <th className="px-5 py-2.5 font-medium">Student</th>
                    <th className="px-5 py-2.5 font-medium">Section</th>
                    <th className="px-5 py-2.5 font-medium text-right">Academics</th>
                    <th className="px-5 py-2.5 font-medium text-right">Coding</th>
                    <th className="px-5 py-2.5 font-medium text-right">Projects</th>
                    <th className="px-5 py-2.5 font-medium text-right">Overall</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border} tabular-nums`}>
                  {rankedStudents.map((s, i) => (
                    <tr key={s.id} className={theme.hoverRow}>
                      <td className="px-5 py-3 font-semibold">#{i + 1}</td>
                      <td className="px-5 py-3 font-medium">{s.name}</td>
                      <td className="px-5 py-3">{s.section}</td>
                      <td className="px-5 py-3 text-right">{s.scores.academics}</td>
                      <td className="px-5 py-3 text-right">{s.scores.coding}</td>
                      <td className="px-5 py-3 text-right">{s.scores.projects}</td>
                      <td className="px-5 py-3 text-right font-semibold">{s.overallScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        );

      case 'admin_dashboard':
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-semibold tracking-tight">Super Admin Governance Console</h1>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>
                  Signed in as <strong>Super Admin</strong> ({sessionUserId}) · Institutional weights, coordinator access & audit trail.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('admin_scoring')}
                className={`px-3 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary} inline-flex items-center gap-1.5 self-start`}
              >
                Scoring Weights <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
              {[
                { label: 'Active Sections', val: '3 (AO1, AO2, AO3)' },
                { label: 'Coordinators', val: coordinators.length },
                { label: 'Total Students', val: students.length },
                { label: 'Emails Logged', val: emailHistory.length }
              ].map((k) => (
                <Card key={k.label} theme={theme} className="p-4">
                  <div className={`text-[10px] font-medium uppercase tracking-wider ${theme.textMuted}`}>{k.label}</div>
                  <div className="text-xl font-semibold mt-1">{k.val}</div>
                </Card>
              ))}
            </div>
            <Card theme={theme} className="p-5">
              <h2 className="text-sm font-semibold mb-3">Section-by-Section Performance Summary</h2>
              <div className="grid md:grid-cols-3 gap-4 text-xs tabular-nums">
                {['AO1', 'AO2', 'AO3'].map((sec) => {
                  const list = rankedStudents.filter((s) => s.section === sec);
                  const avg = list.length ? (list.reduce((a, b) => a + b.overallScore, 0) / list.length).toFixed(1) : '—';
                  return (
                    <div key={sec} className={`p-4 border ${theme.border} ${theme.subtle} ${theme.radius}`}>
                      <div className="font-semibold">Section {sec}</div>
                      <div className={`mt-1 ${theme.textMuted}`}>Students: {list.length} · Avg Score: <strong>{avg}</strong></div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        );

      case 'admin_users':
        return (
          <Card theme={theme} className="overflow-x-auto">
            <div className={`px-5 py-3.5 border-b ${theme.border} text-sm font-semibold`}>Coordinator & Section Assignment</div>
            <table className="w-full text-xs text-left">
              <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                <tr>
                  <th className="px-5 py-2.5 font-medium">Coordinator</th>
                  <th className="px-5 py-2.5 font-medium">Assigned Section</th>
                  <th className="px-5 py-2.5 font-medium text-right">Reviews</th>
                  <th className="px-5 py-2.5 font-medium">Status</th>
                  <th className="px-5 py-2.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme.border} tabular-nums`}>
                {coordinators.map((c) => (
                  <tr key={c.id} className={theme.hoverRow}>
                    <td className="px-5 py-3">
                      <div className="font-medium">{c.name}</div>
                      <div className={`text-[11px] ${theme.textMuted}`}>{c.email}</div>
                    </td>
                    <td className="px-5 py-3 font-medium">Section {c.section}</td>
                    <td className="px-5 py-3 text-right">{c.reviewsDone}</td>
                    <td className="px-5 py-3"><StatusBadge status={c.active ? 'Verified' : 'Rejected'} theme={theme} /></td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setCoordinators((prev) => prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)));
                          notify(`Updated access for ${c.name}.`);
                        }}
                        className={`font-medium ${theme.accentText} hover:underline`}
                      >
                        {c.active ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        );

      case 'admin_scoring':
        return (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-base font-semibold">Automated Score Weight Configuration</h1>
                <p className={`text-xs ${theme.textMuted}`}>Weights must sum to 100%. Applying recalculates all scores and rankings live.</p>
              </div>
              <div className={`px-3 py-1.5 text-xs font-semibold tabular-nums border ${theme.radius} ${draftWeightTotal === 100 ? 'border-emerald-500/40 text-emerald-600' : 'border-rose-500/40 text-rose-600'}`}>
                Total: {draftWeightTotal} / 100%
              </div>
            </div>

            <Card theme={theme} className="p-5 space-y-4">
              {Object.entries(draftWeights).map(([k, v]) => (
                <div key={k} className="space-y-1">
                  <div className="flex justify-between text-xs tabular-nums">
                    <span className="capitalize font-medium">{k}</span>
                    <span className="font-semibold">{v}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={v}
                    onChange={(e) => setDraftWeights({ ...draftWeights, [k]: Number(e.target.value) })}
                    className="w-full accent-blue-600"
                  />
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleApplyWeights}
                  disabled={draftWeightTotal !== 100}
                  className={`px-4 py-2 text-xs font-medium ${theme.radius} ${theme.btnPrimary} disabled:opacity-40`}
                >
                  Apply & Recalculate
                </button>
                <button
                  type="button"
                  onClick={() => setDraftWeights(INITIAL_WEIGHTS)}
                  className={`px-4 py-2 text-xs font-medium border ${theme.border} ${theme.subtle} ${theme.radius}`}
                >
                  Reset Defaults
                </button>
              </div>
            </Card>
          </div>
        );

      case 'admin_system':
        return (
          <div className="space-y-5">
            <Card theme={theme} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold">Email Service Configuration</h2>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>Verified sender: placement-noreply@college.edu · Provider status: Operational</p>
              </div>
              <StatusBadge status="Verified" theme={theme} />
            </Card>

            <Card theme={theme} className="overflow-x-auto">
              <div className={`px-5 py-3 border-b ${theme.border} text-xs font-semibold`}>System Audit Log</div>
              <table className="w-full text-xs text-left">
                <thead className={`border-b ${theme.border} ${theme.subtle} ${theme.textMuted}`}>
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Timestamp</th>
                    <th className="px-5 py-2.5 font-medium">Actor</th>
                    <th className="px-5 py-2.5 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${theme.border} tabular-nums`}>
                  {auditLogs.map((l, i) => (
                    <tr key={i}>
                      <td className="px-5 py-2.5">{l.date}</td>
                      <td className="px-5 py-2.5 font-medium">{l.actor}</td>
                      <td className={`px-5 py-2.5 ${theme.textSecondary}`}>{l.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-6">
            <Card theme={theme} className="p-6 space-y-4">
              <h1 className="text-lg font-semibold">About Placement Metrics</h1>
              <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                Placement Metrics is a centralized student placement tracking and performance analytics platform designed to help students monitor academic progress, coding achievements, technical skills, projects, internships, and certifications. It equips coordinators and administrators with transparent scoring, rankings, and automated missing-document notifications.
              </p>
              <div className="grid sm:grid-cols-5 gap-2 pt-2">
                {[
                  '1. Student Uploads',
                  '2. System Checks',
                  '3. Missing Flagged',
                  '4. Reminder Sent',
                  '5. Verified & Scored'
                ].map((step) => (
                  <div key={step} className={`p-2.5 border ${theme.border} ${theme.subtle} ${theme.radius} text-[11px] font-medium text-center`}>
                    {step}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen flex relative ${theme.canvas} ${theme.textPrimary} ${theme.fontDisplay}`}>
      <WorldBackdrop theme={theme} animationsEnabled={animationsEnabled} />
      <WorldTransitionOverlay transitionTheme={worldTransition} />

      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-30 lg:hidden" />}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-60 border-r ${theme.border} ${theme.surface} flex flex-col justify-between transition-transform duration-150 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-3.5 overflow-y-auto">
          <div className="flex items-center justify-between px-1.5 pb-4 mb-3 border-b border-inherit">
            <BrandLogo theme={theme} subLabel={roleMeta.badgeText} />
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-medium border ${theme.radius} ${
                    active ? theme.activeNav : `border-transparent ${theme.textSecondary} ${theme.hoverRow}`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold tabular-nums rounded bg-blue-600 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className={`p-3 border-t ${theme.border} space-y-1`}>
          <button
            type="button"
            onClick={() => {
              setActiveTab('about');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium ${theme.radius} ${
              activeTab === 'about' ? theme.activeNav : `${theme.textSecondary} ${theme.hoverRow}`
            }`}
          >
            <Info className="w-3.5 h-3.5" /> About Placement Metrics
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium ${theme.radius} ${theme.textMuted} ${theme.hoverRow}`}
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <header className={`sticky top-0 z-20 h-14 border-b ${theme.border} ${theme.surface} px-4 sm:px-6 flex items-center justify-between gap-3`}>
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)} className={`lg:hidden p-1.5 border ${theme.border} ${theme.radius}`}>
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 text-xs truncate">
              <span className={`font-medium ${theme.accentText}`}>{roleMeta.label}</span>
              <ChevronRight className={`w-3.5 h-3.5 ${theme.textMuted}`} />
              <span className="font-medium truncate">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className={`hidden xl:flex items-center gap-2 px-2.5 py-1 border ${theme.border} ${theme.subtle} ${theme.radius} w-48`}>
              <Search className={`w-3.5 h-3.5 ${theme.textMuted}`} />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search..."
                className="bg-transparent text-xs w-full focus:outline-none"
              />
            </div>

            <span
              title="Role is locked for this session. Sign out to switch roles."
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border ${theme.border} ${theme.subtle} ${theme.radius} ${theme.textSecondary}`}
            >
              <Lock className="w-3 h-3" /> {roleMeta.label}
            </span>

            <select
              aria-label="Theme Selector"
              value={themeId}
              onChange={(e) => switchTheme(e.target.value)}
              className={`text-xs font-medium px-2 py-1 border ${theme.border} ${theme.surface} ${theme.radius}`}
            >
              {Object.values(THEMES).map((t) => (
                <option key={t.id} value={t.id}>{t.isHero ? `★ ${t.name} World` : t.name}</option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className={`relative p-1.5 border ${theme.border} ${theme.subtle} ${theme.radius}`}
            >
              <Bell className="w-3.5 h-3.5" />
              {unreadCount > 0 && <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-blue-600" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          <WorldHudStrip theme={theme} />
          {renderPage()}
        </main>

        <footer className={`border-t ${theme.border} ${theme.surface} px-6 py-3.5 text-xs flex flex-col sm:flex-row items-center justify-between gap-2`}>
          <div className={theme.textSecondary}>© 2026 Placement Metrics</div>
          <div className={`flex flex-wrap items-center gap-4 ${theme.textMuted}`}>
            <button type="button" onClick={() => setActiveTab('about')} className="hover:underline">About Us</button>
            <button type="button" onClick={() => setActiveTab('about')} className="hover:underline">Features</button>
            <span>Contact</span>
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
          </div>
        </footer>
      </div>

      {showEmailPreview && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card theme={theme} className="max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Email Reminder Preview</h3>
              <button type="button" onClick={() => setShowEmailPreview(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-2 text-xs">
              <label className={`block text-[11px] font-medium ${theme.textMuted}`}>Custom Message (Optional)</label>
              <input
                type="text"
                value={emailCustomMsg}
                onChange={(e) => setEmailCustomMsg(e.target.value)}
                className={`w-full px-3 py-1.5 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              />
            </div>
            <div className={`p-4 border ${theme.border} ${theme.subtle} ${theme.radius} text-xs space-y-2 leading-relaxed`}>
              <div><strong>Subject:</strong> Reminder: Pending Document Submission - Placement Metrics</div>
              <hr className={theme.border} />
              <p>Dear Student,</p>
              <p>This is a reminder that you have not yet submitted all the required documents on the Placement Metrics portal.</p>
              <p><strong>Pending Documents:</strong> [Selected Missing Document(s)] · <strong>Deadline:</strong> {emailDeadline}</p>
              <p>Kindly log in to your Placement Metrics account and upload the missing documents before the submission deadline.</p>
              {emailCustomMsg && <p className={theme.textMuted}>Note: {emailCustomMsg}</p>}
              <p>Please ignore this email if you have already submitted the required documents and they are awaiting verification.</p>
              <p>Regards,<br />Placement Coordinator<br />Placement Metrics Team</p>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowEmailPreview(false)} className={`px-3 py-1.5 text-xs border ${theme.border} ${theme.radius}`}>Close</button>
              <button type="button" onClick={handleSendReminders} className={`px-3.5 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary}`}>Send Reminder</button>
            </div>
          </Card>
        </div>
      )}

      {selectedStudentDetail && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card theme={theme} className="max-w-md w-full p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">{selectedStudentDetail.name}</h3>
                <div className={`tabular-nums ${theme.textMuted}`}>{selectedStudentDetail.regNo} · Section {selectedStudentDetail.section}</div>
              </div>
              <button type="button" onClick={() => setSelectedStudentDetail(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>CGPA: <strong>{selectedStudentDetail.cgpa.toFixed(2)}</strong></div>
              <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>Score: <strong>{selectedStudentDetail.overallScore}</strong></div>
              <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>Coding: <strong>{selectedStudentDetail.codingSolved}</strong></div>
              <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius}`}>Profile: <strong>{selectedStudentDetail.profileComplete}%</strong></div>
            </div>
            <div className="text-right">
              <button type="button" onClick={() => setSelectedStudentDetail(null)} className={`px-3.5 py-1.5 text-xs font-medium ${theme.radius} ${theme.btnPrimary}`}>Close</button>
            </div>
          </Card>
        </div>
      )}

      {previewCert && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card theme={theme} className="max-w-sm w-full p-6 space-y-3 text-xs">
            <div className="text-sm font-semibold">{previewCert.name}</div>
            <div className={theme.textMuted}>{previewCert.org} · Issued {previewCert.date}</div>
            <div className={`p-3 border ${theme.border} ${theme.subtle} ${theme.radius} tabular-nums`}>Credential ID: {previewCert.certId}</div>
            <button type="button" onClick={() => setPreviewCert(null)} className={`w-full py-2 text-xs font-medium ${theme.radius} ${theme.btnPrimary}`}>Close</button>
          </Card>
        </div>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card theme={theme} className="max-w-sm w-full p-6 space-y-3 text-xs">
            <div className="text-sm font-semibold">{previewDoc.type}</div>
            <div className={theme.textMuted}>File: {previewDoc.fileName}</div>
            <div><StatusBadge status={previewDoc.status} theme={theme} /></div>
            {previewDoc.feedback && <div className={theme.textSecondary}>Feedback: {previewDoc.feedback}</div>}
            <button type="button" onClick={() => setPreviewDoc(null)} className={`w-full py-2 text-xs font-medium ${theme.radius} ${theme.btnPrimary}`}>Close</button>
          </Card>
        </div>
      )}

      {showAddProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card theme={theme} className="max-w-md w-full p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setProjects((prev) => [
                  {
                    id: `PRJ-${Date.now()}`,
                    kind: newProject.kind,
                    title: newProject.title,
                    company: newProject.company || 'Academic Project',
                    category: 'Full-Stack',
                    tech: newProject.tech.split(',').map((t) => t.trim()).filter(Boolean),
                    desc: newProject.desc,
                    date: 'Dec 2026',
                    status: 'Pending'
                  },
                  ...prev
                ]);
                setShowAddProject(false);
                setNewProject({ kind: 'project', title: '', company: '', tech: '', desc: '' });
                notify('Entry submitted for coordinator verification.');
              }}
              className="space-y-3 text-xs"
            >
              <div className="text-sm font-semibold">Add Project / Internship</div>
              <select
                value={newProject.kind}
                onChange={(e) => setNewProject({ ...newProject, kind: e.target.value })}
                className={`w-full px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              >
                <option value="project">Project</option>
                <option value="internship">Internship</option>
              </select>
              <input
                required
                placeholder="Title / Role"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className={`w-full px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              />
              <input
                placeholder="Organization / Category"
                value={newProject.company}
                onChange={(e) => setNewProject({ ...newProject, company: e.target.value })}
                className={`w-full px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              />
              <input
                placeholder="Technologies (comma separated)"
                value={newProject.tech}
                onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                className={`w-full px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              />
              <textarea
                required
                rows={3}
                placeholder="Concise description..."
                value={newProject.desc}
                onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                className={`w-full px-3 py-2 border ${theme.border} ${theme.subtle} ${theme.radius}`}
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddProject(false)} className={`px-3 py-1.5 border ${theme.border} ${theme.radius}`}>Cancel</button>
                <button type="submit" className={`px-3.5 py-1.5 font-medium ${theme.radius} ${theme.btnPrimary}`}>Save</button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 px-3.5 py-2.5 text-xs font-medium bg-[#0F172A] text-white border border-[#334155] rounded-md flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PlacementMetricsApp />
    </ErrorBoundary>
  );
}