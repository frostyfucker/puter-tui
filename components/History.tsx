import React from 'react';
import type { HistoryEntry } from '../types';

interface HistoryProps {
  history: HistoryEntry[];
}

const History: React.FC<HistoryProps> = ({ history }) => {
  return (
    <div>
      {history.map((entry, index) => {
        switch (entry.type) {
          case 'command':
            return (
              <div key={index} className="flex items-center">
                <span className="text-purple-400 mr-2 drop-shadow-[0_0_4px_rgba(192,132,252,0.7)]">
                  {'>'}
                </span>
                <span className="flex-1 text-gray-300">{entry.content}</span>
              </div>
            );
          case 'response':
            return (
              <pre key={index} className="whitespace-pre-wrap text-green-400 mb-2 drop-shadow-[0_0_4px_rgba(74,222,128,0.6)]">
                {entry.content}
              </pre>
            );
          case 'system':
             return (
              <pre key={index} className="whitespace-pre-wrap text-gray-500 mb-4">
                {entry.content}
              </pre>
            );
          case 'achievement':
            return (
              <pre key={index} className="whitespace-pre-wrap text-purple-400 mb-2 drop-shadow-[0_0_5px_rgba(192,132,252,0.8)] animate-pulse">
                {entry.content}
              </pre>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};

export default History;
