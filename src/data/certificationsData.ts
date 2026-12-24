import certificationsContent from './content/certifications.json';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  iconType: string;
  url: string;
}

export const CERTIFICATIONS_DATA: CertificationItem[] = certificationsContent;
