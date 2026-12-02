export type TokenType =
  | "HTML"
  | "PHP_OPEN"
  | "PHP_ECHO_OPEN"
  | "PHP_CLOSE"
  | "NUMBER"
  | "STRING"
  | "DOUBLE_STRING"
  | "VAR"
  | "IDENT"
  | "OP"
  | "PUNCT"
  | "EOF";

export interface Token {
  type: TokenType;
  value: string;
  line: number;
}

const MULTI_CHAR_OPS = [
  "===",
  "!==",
  "<=>",
  "??=",
  "??",
  "=>",
  "->",
  "::",
  "**",
  "++",
  "--",
  "&&",
  "||",
  "==",
  "!=",
  "<=",
  ">=",
  "+=",
  "-=",
  "*=",
  "/=",
  ".=",
];

const SINGLE_OPS = new Set(["+", "-", "*", "/", "%", ".", "=", "!", "<", ">", "?", ":"]);
const PUNCTS = new Set(["(", ")", "{", "}", "[", "]", ";", ","]);

export function tokenizePhp(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  let inPhp = false;

  const hasPhpTag = source.includes("<?php") || source.includes("<?=");
  if (!hasPhpTag) {
    // Allow direct PHP snippets without <?php tag if user forgot, or handle gracefully
    inPhp = true;
  }

  const pushHtmlUntilPhp = () => {
    const start = i;
    const startLine = line;
    let buf = "";
    while (i < source.length) {
      if (source.startsWith("<?php", i) || source.startsWith("<?=", i)) {
        break;
      }
      if (source[i] === "\n") line++;
      buf += source[i];
      i++;
    }
    if (buf.length > 0 && start < source.length) {
      tokens.push({ type: "HTML", value: buf, line: startLine });
    } else if (buf.length > 0) {
      tokens.push({ type: "HTML", value: buf, line: startLine });
    }
  };

  while (i < source.length) {
    if (!inPhp) {
      if (source.startsWith("<?=", i)) {
        tokens.push({ type: "PHP_ECHO_OPEN", value: "<?=", line });
        i += 3;
        inPhp = true;
        continue;
      }
      if (source.startsWith("<?php", i)) {
        tokens.push({ type: "PHP_OPEN", value: "<?php", line });
        i += 5;
        inPhp = true;
        continue;
      }
      pushHtmlUntilPhp();
      continue;
    }

    // Inside PHP
    if (source.startsWith("?>", i)) {
      tokens.push({ type: "PHP_CLOSE", value: "?>", line });
      i += 2;
      inPhp = false;
      continue;
    }

    const ch = source[i];

    // Whitespace
    if (ch === " " || ch === "\t" || ch === "\r" || ch === "\n") {
      if (ch === "\n") line++;
      i++;
      continue;
    }

    // Line comments // or #
    if (source.startsWith("//", i) || ch === "#") {
      while (i < source.length && source[i] !== "\n") {
        if (source.startsWith("?>", i)) break;
        i++;
      }
      continue;
    }

    // Block comments /* ... */
    if (source.startsWith("/*", i)) {
      i += 2;
      while (i < source.length && !source.startsWith("*/", i)) {
        if (source[i] === "\n") line++;
        i++;
      }
      i += 2;
      continue;
    }

    // Single-quoted string
    if (ch === "'") {
      const startLine = line;
      i++;
      let str = "";
      while (i < source.length) {
        if (source[i] === "\\" && i + 1 < source.length) {
          const next = source[i + 1];
          if (next === "'" || next === "\\") {
            str += next;
            i += 2;
            continue;
          }
        }
        if (source[i] === "'") {
          i++;
          break;
        }
        if (source[i] === "\n") line++;
        str += source[i];
        i++;
      }
      tokens.push({ type: "STRING", value: str, line: startLine });
      continue;
    }

    // Double-quoted string
    if (ch === '"') {
      const startLine = line;
      i++;
      let str = "";
      while (i < source.length) {
        if (source[i] === "\\" && i + 1 < source.length) {
          const next = source[i + 1];
          if (next === "n") str += "\n";
          else if (next === "t") str += "\t";
          else if (next === "r") str += "\r";
          else if (next === '"') str += '"';
          else if (next === "$") str += "\\$";
          else if (next === "\\") str += "\\";
          else str += "\\" + next;
          i += 2;
          continue;
        }
        if (source[i] === '"') {
          i++;
          break;
        }
        if (source[i] === "\n") line++;
        str += source[i];
        i++;
      }
      tokens.push({ type: "DOUBLE_STRING", value: str, line: startLine });
      continue;
    }

    // Variable $name
    if (ch === "$" && i + 1 < source.length && /[a-zA-Z_]/.test(source[i + 1])) {
      let name = "";
      i++;
      while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) {
        name += source[i];
        i++;
      }
      tokens.push({ type: "VAR", value: name, line });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      let num = "";
      let hasDot = false;
      while (i < source.length) {
        if (/[0-9]/.test(source[i])) {
          num += source[i];
          i++;
        } else if (source[i] === "." && !hasDot && /[0-9]/.test(source[i + 1] ?? "")) {
          hasDot = true;
          num += ".";
          i++;
        } else {
          break;
        }
      }
      tokens.push({ type: "NUMBER", value: num, line });
      continue;
    }

    // Identifier / keyword
    if (/[a-zA-Z_\\]/.test(ch)) {
      let ident = "";
      while (i < source.length && /[a-zA-Z0-9_\\]/.test(source[i])) {
        ident += source[i];
        i++;
      }
      tokens.push({ type: "IDENT", value: ident, line });
      continue;
    }

    // Multi-char ops
    const matchedOp = MULTI_CHAR_OPS.find((op) => source.startsWith(op, i));
    if (matchedOp) {
      tokens.push({ type: "OP", value: matchedOp, line });
      i += matchedOp.length;
      continue;
    }

    // Single-char ops
    if (SINGLE_OPS.has(ch)) {
      tokens.push({ type: "OP", value: ch, line });
      i++;
      continue;
    }

    // Punctuation
    if (PUNCTS.has(ch)) {
      tokens.push({ type: "PUNCT", value: ch, line });
      i++;
      continue;
    }

    // Unknown char
    tokens.push({ type: "PUNCT", value: ch, line });
    i++;
  }

  tokens.push({ type: "EOF", value: "", line });
  return tokens;
}
