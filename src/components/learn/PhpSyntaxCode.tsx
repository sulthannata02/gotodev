import React from "react";

interface PhpSyntaxToken {
  text: string;
  color: string;
  italic?: boolean;
  bold?: boolean;
}

const KEYWORDS = new Set([
  "function",
  "class",
  "extends",
  "implements",
  "interface",
  "public",
  "protected",
  "private",
  "static",
  "return",
  "if",
  "elseif",
  "else",
  "switch",
  "case",
  "default",
  "break",
  "continue",
  "for",
  "foreach",
  "while",
  "as",
  "new",
  "match",
  "fn",
  "use",
  "namespace",
  "require",
  "echo",
  "print",
  "true",
  "false",
  "null",
  "array",
  "string",
  "int",
  "float",
  "bool",
  "void",
  "self",
  "mixed",
  "isset",
  "empty",
]);

function tokenizeLine(line: string): PhpSyntaxToken[] {
  const tokens: PhpSyntaxToken[] = [];
  let i = 0;

  while (i < line.length) {
    // Comments // or #
    if (line.startsWith("//", i) || (line[i] === "#" && !line.startsWith("#[", i))) {
      tokens.push({ text: line.slice(i), color: "#7E89C9", italic: true });
      break;
    }

    // PHP / Blade tags
    if (line.startsWith("<?php", i) || line.startsWith("<?=", i)) {
      const tag = line.startsWith("<?php", i) ? "<?php" : "<?=";
      tokens.push({ text: tag, color: "#FF7E67", bold: true });
      i += tag.length;
      continue;
    }
    if (line.startsWith("?>", i)) {
      tokens.push({ text: "?>", color: "#FF7E67", bold: true });
      i += 2;
      continue;
    }

    // Blade directives @foreach, @csrf, @empty, etc.
    if (line[i] === "@" && /[a-zA-Z]/.test(line[i + 1] ?? "")) {
      let end = i + 1;
      while (end < line.length && /[a-zA-Z0-9_]/.test(line[end])) end++;
      tokens.push({ text: line.slice(i, end), color: "#FF7E67", bold: true });
      i = end;
      continue;
    }

    // Blade mustache {{ }}
    if (line.startsWith("{{", i) || line.startsWith("}}", i)) {
      tokens.push({ text: line.slice(i, i + 2), color: "#FF9F3F", bold: true });
      i += 2;
      continue;
    }

    // Strings '...' or "..."
    if (line[i] === '"' || line[i] === "'") {
      const q = line[i];
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === "\\" && end + 1 < line.length) {
          end += 2;
          continue;
        }
        if (line[end] === q) {
          end++;
          break;
        }
        end++;
      }
      tokens.push({ text: line.slice(i, end), color: "#FFC77D" });
      i = end;
      continue;
    }

    // Variables $name
    if (line[i] === "$" && /[a-zA-Z_]/.test(line[i + 1] ?? "")) {
      let end = i + 1;
      while (end < line.length && /[a-zA-Z0-9_]/.test(line[end])) end++;
      tokens.push({ text: line.slice(i, end), color: "#7DD3FC" });
      i = end;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
      let end = i + 1;
      while (end < line.length && /[0-9.]/.test(line[end])) end++;
      tokens.push({ text: line.slice(i, end), color: "#6EE7B7" });
      i = end;
      continue;
    }

    // Identifiers / keywords / function names
    if (/[a-zA-Z_]/.test(line[i])) {
      let end = i + 1;
      while (end < line.length && /[a-zA-Z0-9_]/.test(line[end])) end++;
      const word = line.slice(i, end);
      if (KEYWORDS.has(word.toLowerCase())) {
        tokens.push({ text: word, color: "#C4B5FD", bold: true });
      } else if (line[end] === "(") {
        tokens.push({ text: word, color: "#7DD3FC" });
      } else if (/^[A-Z]/.test(word)) {
        tokens.push({ text: word, color: "#FFC77D" });
      } else {
        tokens.push({ text: word, color: "#E6EBFF" });
      }
      i = end;
      continue;
    }

    // Operators / Punctuation
    tokens.push({ text: line[i], color: "#B8C0EB" });
    i++;
  }

  return tokens;
}

export function renderHighlightedLine(line: string): React.ReactNode {
  if (!line) return " ";
  return tokenizeLine(line).map((tok, idx) => (
    <span
      key={idx}
      style={{
        color: tok.color,
        fontStyle: tok.italic ? "italic" : undefined,
        fontWeight: tok.bold ? 600 : undefined,
      }}
    >
      {tok.text}
    </span>
  ));
}

interface PhpSyntaxCodeProps {
  code: string;
  className?: string;
}

export function PhpSyntaxCode({ code, className = "" }: PhpSyntaxCodeProps) {
  const lines = code.split(/\r?\n/);
  return (
    <pre className={`overflow-x-auto font-mono-code leading-relaxed ${className}`}>
      <code>
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            {renderHighlightedLine(line)}
          </div>
        ))}
      </code>
    </pre>
  );
}
