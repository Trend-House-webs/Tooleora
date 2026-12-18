import React from 'react';
import { Link } from '../context/RouterContext';

export function renderFormattedText(text: string): React.ReactNode {
  if (!text) return text;
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  const parts: (string | React.ReactNode)[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const linkText = match[1].replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
      const linkHref = match[2];
      if (linkHref.startsWith('/')) {
        parts.push(
          <Link
            key={`${linkHref}-${match.index}`}
            to={linkHref}
            className="font-semibold text-[#0866FF] hover:underline underline-offset-2 transition-colors"
          >
            {linkText}
          </Link>
        );
      } else {
        parts.push(
          <a
            key={`${linkHref}-${match.index}`}
            href={linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0866FF] hover:underline underline-offset-2 transition-colors"
          >
            {linkText}
          </a>
        );
      }
    } else if (match[3] !== undefined) {
      const innerBold = match[3].replace(/`([^`]+)`/g, '$1');
      parts.push(
        <strong key={`bold-${match.index}`} className="font-semibold text-[#111111]">
          {innerBold}
        </strong>
      );
    } else if (match[4] !== undefined) {
      parts.push(
        <code
          key={`code-${match.index}`}
          className="px-1.5 py-0.5 rounded bg-[#F7F9FC] border border-[#E5E7EB] font-mono text-[0.9em] text-[#111111]"
        >
          {match[4]}
        </code>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
