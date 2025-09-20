import React, { forwardRef } from 'react';

interface PromptProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  isLoading: boolean;
  onSubmit: (event: React.FormEvent) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

const Prompt = forwardRef<HTMLInputElement, PromptProps>(({ inputValue, setInputValue, isLoading, onSubmit, onKeyDown }, ref) => {
  return (
    <form onSubmit={onSubmit} className="flex items-center mt-2 w-full">
      <span className="text-purple-400 mr-2 drop-shadow-[0_0_4px_rgba(192,132,252,0.7)]">
        {'>'}
      </span>
      <input
        ref={ref}
        id="prompt-input"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={isLoading}
        className="flex-1 bg-transparent border-none outline-none text-gray-300 caret-green-400"
        autoComplete="off"
        spellCheck="false"
      />
    </form>
  );
});

Prompt.displayName = 'Prompt';

export default Prompt;