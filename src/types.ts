/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ViewType = 'home' | 'about' | 'programs' | 'admissions' | 'contact';

export interface EnrollmentApplication {
  id: string;
  studentName: string;
  studentAge: number;
  studentGender: 'wiil' | 'gabar' | 'other';
  gradeApplied: 'Primary - Grade 1' | 'Primary - Grade 2' | 'Primary - Grade 3' | 'Primary - Grade 4' | 'Primary - Grade 5' | 'Primary - Grade 6' | 'Intermediate - Grade 7' | 'Intermediate - Grade 8' | 'Intermediate - Grade 9';
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  previousSchool?: string;
  submittedAt: string;
  status: 'Pending Review' | 'Document Verification' | 'Assessment Scheduled' | 'Approved' | 'Declined';
  applicationNotes?: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  tag?: string;
  content: string;
}

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  image: string;
}
