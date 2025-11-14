import { JournalItem } from '../types';

/**
 * Helper to add a journal entry
 */
export function log(journal: JournalItem[], title: string, detail?: string): JournalItem[] {
  return [
    {
      ts: new Date().toISOString(),
      title,
      detail,
    },
    ...journal,
  ];
}

/**
 * Export journal and decision data as JSON
 */
export function exportData(journal: JournalItem[], decision: any) {
  const data = {
    exportedAt: new Date().toISOString(),
    journal,
    decision,
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dacc-export-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


