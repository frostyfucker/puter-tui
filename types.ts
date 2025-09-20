export interface HistoryEntry {
  type: 'command' | 'response' | 'system' | 'achievement';
  content: string;
}
