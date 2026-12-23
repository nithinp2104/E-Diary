import { Linking } from 'react-native';

import { env } from '@/config/env';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Full URL of a document served by the backend under `/files/`. */
export function documentUrl(pdfPath: string): string {
  return `${env.apiBaseUrl}${pdfPath}`;
}

/** Opens the PDF in the browser, which downloads it (the backend sends it as an attachment). */
export async function downloadDocument(pdfPath: string): Promise<void> {
  await Linking.openURL(documentUrl(pdfPath));
}

/** "2019-02-09" → "09 Feb 2019". */
export function formatDocDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
}
