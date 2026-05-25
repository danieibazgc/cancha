import React from 'react';

/**
 * Reusable AIFeedback component used to show AI recommendations and code suggestions.
 */
export const AIFeedback = ({
  title = 'Sugerencia IA',
  icon = 'auto_awesome',
  children,
  codeSnippet,
  language = 'javascript',
  className = ''
}) => {
  return (
    <div className={`border-l-4 border-primary bg-[#F0F4FF] p-4 rounded-r-lg soft-shadow ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
          {icon}
        </span>
        <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider">
          {title}
        </h4>
      </div>
      
      <div className="text-sm text-on-surface leading-relaxed mb-3">
        {children}
      </div>

      {codeSnippet && (
        <div className="mt-3 rounded-lg bg-secondary text-white p-3 font-mono text-xs overflow-x-auto shadow-inner border border-outline/20">
          <div className="flex justify-between items-center text-[10px] text-on-secondary-container/80 pb-1.5 mb-2 border-b border-outline/10 uppercase tracking-widest font-sans font-bold">
            <span>{language}</span>
            <span>Refactorizado</span>
          </div>
          <pre className="text-left font-mono">
            <code>{codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default AIFeedback;
