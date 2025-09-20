import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { HistoryEntry } from '../types';
import { streamCommand } from '../services/geminiService';
import History from './History';
import Prompt from './Prompt';

const initialHistory: HistoryEntry[] = [
  {
    type: 'system',
    content: `Puter TUI [Version 1.0.0]
(c) Future Corp. All rights reserved.

Welcome to the future. Type 'help' for a list of available commands.`,
  },
];

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>(initialHistory);
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // State for command history navigation
  const [commandHistoryIndex, setCommandHistoryIndex] = useState<number | null>(null);
  const [inputBuffer, setInputBuffer] = useState<string>('');

  // State for achievements
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(new Set());
  const [hasUsedHistory, setHasUsedHistory] = useState<boolean>(false);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [history]);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, [isLoading]);

  const checkForAchievements = useCallback((command: string) => {
    const newAchievements: string[] = [];
    
    // Achievement: Historian (use command history)
    if (hasUsedHistory && !unlockedAchievements.has('historian')) {
        newAchievements.push('🏆 Achievement Unlocked: Historian - You traveled through time!');
        setUnlockedAchievements(prev => new Set(prev).add('historian'));
    }

    // Achievement: Explorer (find a hidden command)
    if (command.toLowerCase().trim() === 'matrix' && !unlockedAchievements.has('explorer')) {
        newAchievements.push('🏆 Achievement Unlocked: Explorer - You found a hidden command!');
        setUnlockedAchievements(prev => new Set(prev).add('explorer'));
    }
    
    if (newAchievements.length > 0) {
        setHistory(prev => [
            ...prev,
            ...newAchievements.map(content => ({ type: 'achievement', content } as HistoryEntry))
        ]);
    }
  }, [unlockedAchievements, hasUsedHistory]);

  const handleFormSubmit = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (isLoading || !inputValue.trim()) return;

    const command = inputValue.trim();
    
    // Check for achievements before processing the command
    checkForAchievements(command);

    setIsLoading(true);
    setInputValue('');
    setCommandHistoryIndex(null); // Reset history navigation
    setInputBuffer('');

    setHistory(prev => [
      ...prev,
      { type: 'command', content: command },
      { type: 'response', content: '' },
    ]);

    try {
      const stream = streamCommand(command);
      for await (const chunk of stream) {
        setHistory(prev => {
          const newHistory = [...prev];
          const lastEntry = newHistory[newHistory.length - 1];
          if (lastEntry.type === 'response') {
            lastEntry.content += chunk;
          }
          return newHistory;
        });
      }
    } catch (error) {
      console.error(error);
      setHistory(prev => {
        const newHistory = [...prev];
        const lastEntry = newHistory[newHistory.length - 1];
        if (lastEntry.type === 'response') {
            lastEntry.content = "An unexpected error occurred.";
        }
        return newHistory;
      });
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, inputValue, checkForAchievements]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    // Exit history navigation mode when user types
    setCommandHistoryIndex(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const commands = history.filter(h => h.type === 'command').map(h => h.content);

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (!hasUsedHistory) {
        setHasUsedHistory(true);
      }
    }

    if (event.key === 'ArrowUp') {
      if (commands.length === 0) return;
      event.preventDefault();

      let newIndex;
      if (commandHistoryIndex === null) {
        // Starting navigation from the current input
        setInputBuffer(inputValue);
        newIndex = commands.length - 1;
      } else {
        // Already navigating
        newIndex = Math.max(0, commandHistoryIndex - 1);
      }
      
      setCommandHistoryIndex(newIndex);
      setInputValue(commands[newIndex]);

    } else if (event.key === 'ArrowDown') {
      if (commandHistoryIndex === null) return; // Not in history navigation mode
      event.preventDefault();

      const newIndex = commandHistoryIndex + 1;
      if (newIndex >= commands.length) {
        // Reached end of history, restore original input
        setCommandHistoryIndex(null);
        setInputValue(inputBuffer);
      } else {
        // Move to the next command
        setCommandHistoryIndex(newIndex);
        setInputValue(commands[newIndex]);
      }
    }
  };


  return (
    <div className="h-full flex flex-col p-4 text-green-400" onClick={() => inputRef.current?.focus()}>
      <div className="flex-1 overflow-y-auto pr-2">
        <History history={history} />
        <div ref={endOfHistoryRef} />
      </div>
      <Prompt
        inputValue={inputValue}
        setInputValue={handleInputChange}
        isLoading={isLoading}
        onSubmit={handleFormSubmit}
        onKeyDown={handleKeyDown}
        ref={inputRef}
      />
    </div>
  );
};

export default Terminal;
