import type { Expr, Stmt } from "./ast";
import { PhpParser, ParseError } from "./parser";
import { tokenizePhp } from "./tokenizer";
import type {
  ExecutionContextInput,
  PhpArray,
  PhpClosure,
  PhpExecutionResult,
  PhpObject,
  PhpValue,
  TraceFrame,
} from "./types";

class ReturnSignal {
  value: PhpValue;
  constructor(value: PhpValue) {
    this.value = value;
  }
}
class BreakSignal {}
class ContinueSignal {}

class RuntimePhpError extends Error {
  line: number;
  type: string;
  hint?: string;
  constructor(type: string, message: string, line: number, hint?: string) {
    super(message);
    this.type = type;
    this.line = line;
    this.hint = hint;
  }
}

interface ClassDef {
  name: string;
  parent: string | null;
  properties: {
    name: string;
    visibility: "public" | "protected" | "private";
    isStatic: boolean;
    defaultExpr?: Expr;
  }[];
  methods: Map<
    string,
    {
      name: string;
      visibility: "public" | "protected" | "private";
      isStatic: boolean;
      params: { name: string; defaultExpr?: Expr; typeHint?: string }[];
      body: Stmt[];
    }
  >;
}

interface FunctionDef {
  name: string;
  params: { name: string; defaultExpr?: Expr; typeHint?: string }[];
  body: Stmt[];
}

export function makePhpArray(entries?: [string | number, PhpValue][]): PhpArray {
  const map = new Map<string | number, PhpValue>();
  let nextIndex = 0;
  if (entries) {
    for (const [k, v] of entries) {
      map.set(k, v);
      if (typeof k === "number" && k >= nextIndex) {
        nextIndex = k + 1;
      }
    }
  }
  return { kind: "array", entries: map, nextIndex };
}

export function isPhpArray(v: PhpValue): v is PhpArray {
  return typeof v === "object" && v !== null && "kind" in v && v.kind === "array";
}

export function isPhpObject(v: PhpValue): v is PhpObject {
  return typeof v === "object" && v !== null && "kind" in v && v.kind === "object";
}

export function isPhpClosure(v: PhpValue): v is PhpClosure {
  return typeof v === "object" && v !== null && "kind" in v && v.kind === "closure";
}

export function phpToString(v: PhpValue): string {
  if (v === null) return "";
  if (typeof v === "boolean") return v ? "1" : "";
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return v;
  if (isPhpArray(v)) return "Array";
  if (isPhpObject(v)) return `[Object ${v.className}]`;
  if (isPhpClosure(v)) return "[Closure]";
  return "";
}

export function phpToNumber(v: PhpValue): number {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === null) return 0;
  if (typeof v === "string") {
    const parsed = parseFloat(v);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  if (isPhpArray(v)) return v.entries.size > 0 ? 1 : 0;
  return 0;
}

export function phpTruthy(v: PhpValue): boolean {
  if (v === null || v === false || v === 0 || v === "" || v === "0") return false;
  if (isPhpArray(v)) return v.entries.size > 0;
  return true;
}

export function formatPhpPreview(v: PhpValue, depth = 0): string {
  if (v === null) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  if (typeof v === "string") {
    const clean = v.length > 44 ? v.slice(0, 44) + "..." : v;
    return `"${clean}"`;
  }
  if (isPhpArray(v)) {
    if (v.entries.size === 0) return "[]";
    if (depth >= 2) return `[...(${v.entries.size})]`;
    const parts: string[] = [];
    let count = 0;
    for (const [k, val] of v.entries.entries()) {
      if (count >= 4) {
        parts.push("...");
        break;
      }
      const keyLabel = typeof k === "string" ? `'${k}' => ` : `${k} => `;
      parts.push(`${keyLabel}${formatPhpPreview(val, depth + 1)}`);
      count++;
    }
    return `[${parts.join(", ")}]`;
  }
  if (isPhpObject(v)) {
    return `${v.className} {...}`;
  }
  if (isPhpClosure(v)) {
    return "Closure()";
  }
  return String(v);
}

function formatVarDump(v: PhpValue, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (v === null) return `${pad}NULL\n`;
  if (typeof v === "boolean") return `${pad}bool(${v ? "true" : "false"})\n`;
  if (typeof v === "number") {
    return Number.isInteger(v) ? `${pad}int(${v})\n` : `${pad}float(${v})\n`;
  }
  if (typeof v === "string") {
    return `${pad}string(${v.length}) "${v}"\n`;
  }
  if (isPhpArray(v)) {
    let out = `${pad}array(${v.entries.size}) {\n`;
    for (const [k, val] of v.entries.entries()) {
      const kStr = typeof k === "string" ? `"${k}"` : `${k}`;
      out += `${pad}  [${kStr}]=>\n${formatVarDump(val, indent + 1)}`;
    }
    out += `${pad}}\n`;
    return out;
  }
  if (isPhpObject(v)) {
    let out = `${pad}object(${v.className}) (${v.properties.size}) {\n`;
    for (const [k, p] of v.properties.entries()) {
      out += `${pad}  ["${k}"]=>\n${formatVarDump(p.value, indent + 1)}`;
    }
    out += `${pad}}\n`;
    return out;
  }
  return `${pad}object(Closure)\n`;
}

function formatPrintR(v: PhpValue, indent = 0): string {
  const pad = "    ".repeat(indent);
  if (isPhpArray(v)) {
    let out = "Array\n" + pad + "(\n";
    for (const [k, val] of v.entries.entries()) {
      const formatted = isPhpArray(val) || isPhpObject(val) ? formatPrintR(val, indent + 1) : phpToString(val);
      out += `${pad}    [${k}] => ${formatted}\n`;
    }
    out += pad + ")\n";
    return out;
  }
  if (isPhpObject(v)) {
    let out = `${v.className} Object\n${pad}(\n`;
    for (const [k, p] of v.properties.entries()) {
      out += `${pad}    [${k}] => ${phpToString(p.value)}\n`;
    }
    out += `${pad})\n`;
    return out;
  }
  return phpToString(v);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function toJsPlain(v: PhpValue): unknown {
  if (v === null || typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
    return v;
  }
  if (isPhpArray(v)) {
    const keys = Array.from(v.entries.keys());
    const isSequential =
      keys.length === 0 || keys.every((k, idx) => k === idx);
    if (isSequential) {
      return Array.from(v.entries.values()).map((item) => toJsPlain(item));
    }
    const obj: Record<string, unknown> = {};
    for (const [k, val] of v.entries.entries()) {
      obj[String(k)] = toJsPlain(val);
    }
    return obj;
  }
  if (isPhpObject(v)) {
    const obj: Record<string, unknown> = {};
    for (const [k, prop] of v.properties.entries()) {
      if (prop.visibility === "public") obj[k] = toJsPlain(prop.value);
    }
    return obj;
  }
  return null;
}

function fromJsPlain(val: unknown): PhpValue {
  if (val === null || val === undefined) return null;
  if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") return val;
  if (Array.isArray(val)) {
    return makePhpArray(val.map((item, idx) => [idx, fromJsPlain(item)]));
  }
  if (typeof val === "object") {
    return makePhpArray(
      Object.entries(val as Record<string, unknown>).map(([k, v]) => [k, fromJsPlain(v)])
    );
  }
  return String(val);
}

export function executePhp(source: string, input: ExecutionContextInput = {}): PhpExecutionResult {
  const sourceLines = source.split(/\r?\n/);
  const trace: TraceFrame[] = [];
  let output = "";
  let stepCount = 0;
  const MAX_STEPS = 1800;

  const globalScope = new Map<string, PhpValue>();
  const seedAssoc = (obj?: Record<string, string>) =>
    makePhpArray(Object.entries(obj ?? {}).map(([k, v]) => [k, v]));

  globalScope.set("_GET", seedAssoc(input.get));
  globalScope.set("_POST", seedAssoc(input.post));
  globalScope.set("_SESSION", seedAssoc(input.session));
  globalScope.set(
    "_SERVER",
    seedAssoc({
      REQUEST_METHOD: input.method ?? (Object.keys(input.post ?? {}).length > 0 ? "POST" : "GET"),
      REQUEST_URI: input.uri ?? "/",
    })
  );

  const functions = new Map<string, FunctionDef>();
  const classes = new Map<string, ClassDef>();

  let tokens;
  try {
    tokens = tokenizePhp(source);
  } catch (err) {
    return {
      success: false,
      output: "",
      errors: [
        {
          line: 1,
          type: "TokenizerError",
          message: err instanceof Error ? err.message : "Gagal membaca kode PHP.",
        },
      ],
      trace: [],
      finalVariables: {},
    };
  }

  let ast: Stmt[];
  try {
    const parser = new PhpParser(tokens);
    ast = parser.parseProgram();
  } catch (err) {
    if (err instanceof ParseError) {
      return {
        success: false,
        output: "",
        errors: [
          {
            line: err.line,
            type: "ParseError",
            message: err.message,
            hint: err.hint,
          },
        ],
        trace: [],
        finalVariables: {},
      };
    }
    return {
      success: false,
      output: "",
      errors: [
        {
          line: 1,
          type: "ParseError",
          message: err instanceof Error ? err.message : "Syntax error.",
        },
      ],
      trace: [],
      finalVariables: {},
    };
  }

  const snapshotScope = (scope: Map<string, PhpValue>): Record<string, string> => {
    const snap: Record<string, string> = {};
    for (const [k, v] of scope.entries()) {
      if (k === "_SERVER") continue;
      if ((k === "_GET" || k === "_POST" || k === "_SESSION") && isPhpArray(v) && v.entries.size === 0) {
        continue;
      }
      snap[`$${k}`] = formatPhpPreview(v);
    }
    return snap;
  };

  const recordTrace = (line: number, scope: Map<string, PhpValue>) => {
    if (trace.length >= 250) return;
    const codeLine = (sourceLines[line - 1] ?? "").trim() || "(blok kode)";
    trace.push({
      step: trace.length + 1,
      line,
      statement: codeLine,
      outputSoFar: output,
      variables: snapshotScope(scope),
    });
  };

  const bumpStep = (line: number) => {
    stepCount++;
    if (stepCount > MAX_STEPS) {
      throw new RuntimePhpError(
        "ExecutionLimitError",
        `Batas eksekusi (${MAX_STEPS} langkah) tercapai pada baris ${line}.`,
        line,
        "Periksa apakah perulangan while/for kamu memiliki kondisi berhenti yang benar."
      );
    }
  };

  const resolveClassMethod = (
    clsName: string,
    methodName: string
  ): { owner: ClassDef; method: NonNullable<ReturnType<ClassDef["methods"]["get"]>> } | null => {
    let curr: string | null = clsName;
    while (curr) {
      const def = classes.get(curr.toLowerCase());
      if (!def) return null;
      const m = def.methods.get(methodName.toLowerCase());
      if (m) return { owner: def, method: m };
      curr = def.parent;
    }
    return null;
  };

  const collectClassProperties = (clsName: string) => {
    const chain: ClassDef[] = [];
    let curr: string | null = clsName;
    while (curr) {
      const def = classes.get(curr.toLowerCase());
      if (!def) break;
      chain.unshift(def);
      curr = def.parent;
    }
    const props = new Map<
      string,
      { visibility: "public" | "protected" | "private"; value: PhpValue }
    >();
    for (const def of chain) {
      for (const p of def.properties) {
        if (!p.isStatic) {
          const val = p.defaultExpr ? evalExpr(p.defaultExpr, globalScope, null) : null;
          props.set(p.name, { visibility: p.visibility, value: val });
        }
      }
    }
    return props;
  };

  const invokeMethod = (
    obj: PhpObject,
    methodName: string,
    args: PhpValue[],
    line: number,
    callerClass: string | null
  ): PhpValue => {
    const found = resolveClassMethod(obj.className, methodName);
    if (!found) {
      throw new RuntimePhpError(
        "Error",
        `Call to undefined method ${obj.className}::${methodName}() pada baris ${line}`,
        line
      );
    }
    if (found.method.visibility === "private" && callerClass !== found.owner.name) {
      throw new RuntimePhpError(
        "Error",
        `Cannot call private method ${found.owner.name}::${methodName}() dari luar class pada baris ${line}`,
        line
      );
    }
    const localScope = new Map<string, PhpValue>();
    localScope.set("this", obj);
    found.method.params.forEach((p, idx) => {
      if (idx < args.length) {
        localScope.set(p.name, args[idx]);
      } else if (p.defaultExpr) {
        localScope.set(p.name, evalExpr(p.defaultExpr, globalScope, obj.className));
      } else {
        throw new RuntimePhpError(
          "ArgumentCountError",
          `Terlalu sedikit argumen untuk ${obj.className}::${methodName}(), butuh parameter $${p.name} pada baris ${line}`,
          line
        );
      }
    });
    try {
      execBlock(found.method.body, localScope, obj.className);
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    }
    return null;
  };

  const invokeCallable = (
    fnOrName: PhpValue | string,
    args: PhpValue[],
    line: number,
    scope: Map<string, PhpValue>,
    callerClass: string | null
  ): PhpValue => {
    if (typeof fnOrName !== "string") {
      if (isPhpClosure(fnOrName)) {
        const localScope = new Map<string, PhpValue>();
        for (const [uk, uv] of Object.entries(fnOrName.useVars)) {
          localScope.set(uk, uv);
        }
        (fnOrName.params as { name: string; defaultExpr?: Expr }[]).forEach((p, idx) => {
          if (idx < args.length) {
            localScope.set(p.name, args[idx]);
          } else if (p.defaultExpr) {
            localScope.set(p.name, evalExpr(p.defaultExpr, globalScope, callerClass));
          }
        });
        try {
          execBlock(fnOrName.body as Stmt[], localScope, callerClass);
        } catch (sig) {
          if (sig instanceof ReturnSignal) return sig.value;
          throw sig;
        }
        return null;
      }
      throw new RuntimePhpError("Error", `Nilai tidak bisa dipanggil sebagai fungsi pada baris ${line}`, line);
    }

    const lw = fnOrName.toLowerCase();

    // User-defined function
    const userFn = functions.get(lw);
    if (userFn) {
      const localScope = new Map<string, PhpValue>();
      userFn.params.forEach((p, idx) => {
        if (idx < args.length) {
          localScope.set(p.name, args[idx]);
        } else if (p.defaultExpr) {
          localScope.set(p.name, evalExpr(p.defaultExpr, globalScope, null));
        } else {
          throw new RuntimePhpError(
            "ArgumentCountError",
            `Fungsi ${userFn.name}() kekurangan argumen untuk $${p.name} pada baris ${line}`,
            line
          );
        }
      });
      try {
        execBlock(userFn.body, localScope, null);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value;
        throw sig;
      }
      return null;
    }

    // Built-in standard functions
    switch (lw) {
      case "session_start":
        return true;
      case "strlen":
        return phpToString(args[0] ?? "").length;
      case "strtoupper":
        return phpToString(args[0] ?? "").toUpperCase();
      case "strtolower":
        return phpToString(args[0] ?? "").toLowerCase();
      case "ucfirst": {
        const s = phpToString(args[0] ?? "");
        return s.charAt(0).toUpperCase() + s.slice(1);
      }
      case "ucwords": {
        const s = phpToString(args[0] ?? "");
        return s.replace(/\b\w/g, (c) => c.toUpperCase());
      }
      case "trim":
        return phpToString(args[0] ?? "").trim();
      case "str_replace":
        return phpToString(args[2] ?? "").split(phpToString(args[0] ?? "")).join(phpToString(args[1] ?? ""));
      case "str_contains":
        return phpToString(args[0] ?? "").includes(phpToString(args[1] ?? ""));
      case "str_starts_with":
        return phpToString(args[0] ?? "").startsWith(phpToString(args[1] ?? ""));
      case "str_ends_with":
        return phpToString(args[0] ?? "").endsWith(phpToString(args[1] ?? ""));
      case "substr": {
        const s = phpToString(args[0] ?? "");
        const start = phpToNumber(args[1] ?? 0);
        if (args.length >= 3) {
          const len = phpToNumber(args[2]);
          return len >= 0 ? s.slice(start, start + len) : s.slice(start, len);
        }
        return s.slice(start);
      }
      case "explode": {
        const sep = phpToString(args[0] ?? "");
        const str = phpToString(args[1] ?? "");
        const parts = sep === "" ? [str] : str.split(sep);
        return makePhpArray(parts.map((p, idx) => [idx, p]));
      }
      case "implode":
      case "join": {
        const glue = args.length === 1 ? "" : phpToString(args[0]);
        const arr = args.length === 1 ? args[0] : args[1];
        if (!isPhpArray(arr)) return "";
        return Array.from(arr.entries.values()).map(phpToString).join(glue);
      }
      case "htmlspecialchars":
        return escapeHtml(phpToString(args[0] ?? ""));
      case "strip_tags":
        return phpToString(args[0] ?? "").replace(/<[^>]*>/g, "");
      case "count":
      case "sizeof": {
        const a = args[0];
        if (isPhpArray(a)) return a.entries.size;
        return 0;
      }
      case "array_push": {
        const arr = args[0];
        if (!isPhpArray(arr)) return 0;
        for (let i = 1; i < args.length; i++) {
          arr.entries.set(arr.nextIndex++, args[i]);
        }
        return arr.entries.size;
      }
      case "array_pop": {
        const arr = args[0];
        if (!isPhpArray(arr) || arr.entries.size === 0) return null;
        const keys = Array.from(arr.entries.keys());
        const lastKey = keys[keys.length - 1];
        const val = arr.entries.get(lastKey) ?? null;
        arr.entries.delete(lastKey);
        return val;
      }
      case "array_keys": {
        const arr = args[0];
        if (!isPhpArray(arr)) return makePhpArray();
        return makePhpArray(Array.from(arr.entries.keys()).map((k, idx) => [idx, k]));
      }
      case "array_values": {
        const arr = args[0];
        if (!isPhpArray(arr)) return makePhpArray();
        return makePhpArray(Array.from(arr.entries.values()).map((v, idx) => [idx, v]));
      }
      case "in_array": {
        const needle = args[0];
        const haystack = args[1];
        const strict = Boolean(args[2]);
        if (!isPhpArray(haystack)) return false;
        for (const val of haystack.entries.values()) {
          if (strict ? val === needle : phpEquals(val, needle)) return true;
        }
        return false;
      }
      case "array_key_exists": {
        const k = args[0];
        const arr = args[1];
        if (!isPhpArray(arr)) return false;
        const key = typeof k === "number" ? k : phpToString(k);
        return arr.entries.has(key);
      }
      case "array_merge": {
        const res = makePhpArray();
        for (const arg of args) {
          if (!isPhpArray(arg)) continue;
          for (const [k, v] of arg.entries.entries()) {
            if (typeof k === "number") {
              res.entries.set(res.nextIndex++, v);
            } else {
              res.entries.set(k, v);
            }
          }
        }
        return res;
      }
      case "array_sum": {
        const arr = args[0];
        if (!isPhpArray(arr)) return 0;
        let total = 0;
        for (const v of arr.entries.values()) total += phpToNumber(v);
        return total;
      }
      case "array_map": {
        const cb = args[0];
        const arr = args[1];
        if (!isPhpArray(arr)) return makePhpArray();
        const out = makePhpArray();
        for (const [k, v] of arr.entries.entries()) {
          const mapped = invokeCallable(
            typeof cb === "string" ? cb : cb,
            [v],
            line,
            scope,
            callerClass
          );
          out.entries.set(k, mapped);
          if (typeof k === "number" && k >= out.nextIndex) out.nextIndex = k + 1;
        }
        return out;
      }
      case "array_filter": {
        const arr = args[0];
        const cb = args[1];
        if (!isPhpArray(arr)) return makePhpArray();
        const out = makePhpArray();
        for (const [k, v] of arr.entries.entries()) {
          const keep = cb
            ? phpTruthy(invokeCallable(typeof cb === "string" ? cb : cb, [v], line, scope, callerClass))
            : phpTruthy(v);
          if (keep) {
            out.entries.set(k, v);
            if (typeof k === "number" && k >= out.nextIndex) out.nextIndex = k + 1;
          }
        }
        return out;
      }
      case "sort": {
        const arr = args[0];
        if (!isPhpArray(arr)) return false;
        const vals = Array.from(arr.entries.values()).sort((a, b) =>
          typeof a === "number" && typeof b === "number"
            ? a - b
            : phpToString(a).localeCompare(phpToString(b))
        );
        arr.entries.clear();
        arr.nextIndex = 0;
        for (const v of vals) arr.entries.set(arr.nextIndex++, v);
        return true;
      }
      case "rsort": {
        const arr = args[0];
        if (!isPhpArray(arr)) return false;
        const vals = Array.from(arr.entries.values()).sort((a, b) =>
          typeof a === "number" && typeof b === "number"
            ? b - a
            : phpToString(b).localeCompare(phpToString(a))
        );
        arr.entries.clear();
        arr.nextIndex = 0;
        for (const v of vals) arr.entries.set(arr.nextIndex++, v);
        return true;
      }
      case "number_format": {
        const num = phpToNumber(args[0] ?? 0);
        const decimals = args[1] !== undefined ? Math.floor(phpToNumber(args[1])) : 0;
        const decPoint = args[2] !== undefined ? phpToString(args[2]) : ".";
        const thousandsSep = args[3] !== undefined ? phpToString(args[3]) : ",";
        const fixed = num.toFixed(decimals);
        const [intPart, decPart] = fixed.split(".");
        const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSep);
        return decPart !== undefined ? `${withThousands}${decPoint}${decPart}` : withThousands;
      }
      case "round":
        return Number(phpToNumber(args[0] ?? 0).toFixed(args[1] ? phpToNumber(args[1]) : 0));
      case "floor":
        return Math.floor(phpToNumber(args[0] ?? 0));
      case "ceil":
        return Math.ceil(phpToNumber(args[0] ?? 0));
      case "abs":
        return Math.abs(phpToNumber(args[0] ?? 0));
      case "min":
        return Math.min(...args.map(phpToNumber));
      case "max":
        return Math.max(...args.map(phpToNumber));
      case "rand":
      case "mt_rand": {
        const min = args[0] !== undefined ? Math.ceil(phpToNumber(args[0])) : 0;
        const max = args[1] !== undefined ? Math.floor(phpToNumber(args[1])) : 100;
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      case "var_dump":
        for (const a of args) output += formatVarDump(a);
        return null;
      case "print_r": {
        const res = formatPrintR(args[0] ?? null);
        if (phpTruthy(args[1] ?? false)) return res;
        output += res;
        return true;
      }
      case "gettype": {
        const v = args[0];
        if (v === null) return "NULL";
        if (typeof v === "boolean") return "boolean";
        if (typeof v === "number") return Number.isInteger(v) ? "integer" : "double";
        if (typeof v === "string") return "string";
        if (isPhpArray(v)) return "array";
        return "object";
      }
      case "is_array":
        return isPhpArray(args[0] ?? null);
      case "is_string":
        return typeof (args[0] ?? null) === "string";
      case "is_int":
      case "is_integer":
        return typeof (args[0] ?? null) === "number" && Number.isInteger(args[0]);
      case "is_numeric": {
        const v = args[0];
        if (typeof v === "number") return true;
        if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) return true;
        return false;
      }
      case "json_encode":
        return JSON.stringify(toJsPlain(args[0] ?? null));
      case "json_decode": {
        try {
          const parsed = JSON.parse(phpToString(args[0] ?? "null"));
          return fromJsPlain(parsed);
        } catch {
          return null;
        }
      }
      case "date": {
        const fmt = phpToString(args[0] ?? "Y-m-d");
        const now = new Date();
        const pad2 = (n: number) => String(n).padStart(2, "0");
        return fmt
          .replace("Y", String(now.getFullYear()))
          .replace("m", pad2(now.getMonth() + 1))
          .replace("d", pad2(now.getDate()))
          .replace("H", pad2(now.getHours()))
          .replace("i", pad2(now.getMinutes()))
          .replace("s", pad2(now.getSeconds()));
      }
      case "sprintf": {
        let fmt = phpToString(args[0] ?? "");
        let idx = 1;
        fmt = fmt.replace(/%([sd])/g, (_m, spec) => {
          const v = args[idx++];
          return spec === "d" ? String(Math.floor(phpToNumber(v))) : phpToString(v);
        });
        return fmt;
      }
      default:
        throw new RuntimePhpError(
          "Error",
          `Call to undefined function ${fnOrName}() pada baris ${line}`,
          line,
          "Periksa ejaan nama fungsi atau pastikan fungsi sudah didefinisikan sebelumnya."
        );
    }
  };

  function phpEquals(a: PhpValue, b: PhpValue): boolean {
    if (a === b) return true;
    if (a === null || b === null) return a === b || a === "" || b === "" || a === false || b === false;
    if (typeof a === "boolean" || typeof b === "boolean") return phpTruthy(a) === phpTruthy(b);
    if (typeof a === "number" || typeof b === "number") return phpToNumber(a) === phpToNumber(b);
    return phpToString(a) === phpToString(b);
  }

  function interpolateDoubleString(raw: string, scope: Map<string, PhpValue>, line: number): string {
    // Handle {$var}, {$arr['key']}, {$obj->prop}, and simple $var
    let res = raw.replace(/\{\$([a-zA-Z_][a-zA-Z0-9_]*)(\[[^\]]+\]|->[a-zA-Z_][a-zA-Z0-9_]*)?\}/g, (_m, vName, suffix) => {
      if (!scope.has(vName)) {
        throw new RuntimePhpError("Warning", `Undefined variable $${vName} pada baris ${line}`, line);
      }
      let val = scope.get(vName) ?? null;
      if (suffix) {
        if (suffix.startsWith("->")) {
          const prop = suffix.slice(2);
          if (isPhpObject(val) && val.properties.has(prop)) {
            val = val.properties.get(prop)!.value;
          } else {
            val = null;
          }
        } else if (suffix.startsWith("[")) {
          const inner = suffix.slice(1, -1).replace(/^['"]|['"]$/g, "");
          if (isPhpArray(val)) {
            const key = /^\d+$/.test(inner) ? Number(inner) : inner;
            val = val.entries.get(key) ?? null;
          } else {
            val = null;
          }
        }
      }
      return phpToString(val);
    });

    res = res.replace(/(?<!\\)\$([a-zA-Z_][a-zA-Z0-9_]*)/g, (_m, vName) => {
      if (!scope.has(vName)) {
        throw new RuntimePhpError("Warning", `Undefined variable $${vName} pada baris ${line}`, line);
      }
      return phpToString(scope.get(vName) ?? null);
    });

    return res.replace(/\\\$/g, "$");
  }

  function assignTarget(
    target: Expr,
    value: PhpValue,
    op: string,
    scope: Map<string, PhpValue>,
    callerClass: string | null,
    line: number
  ): PhpValue {
    const computeNewVal = (current: PhpValue): PhpValue => {
      if (op === "=") return value;
      if (op === "??=") return current === null || current === undefined ? value : current;
      if (op === ".=") return phpToString(current) + phpToString(value);
      if (op === "+=") return phpToNumber(current) + phpToNumber(value);
      if (op === "-=") return phpToNumber(current) - phpToNumber(value);
      if (op === "*=") return phpToNumber(current) * phpToNumber(value);
      if (op === "/=") {
        const d = phpToNumber(value);
        if (d === 0) throw new RuntimePhpError("DivisionByZeroError", `Pembagian dengan nol pada baris ${line}`, line);
        return phpToNumber(current) / d;
      }
      return value;
    };

    if (target.kind === "Var") {
      const curr = scope.get(target.name) ?? null;
      const next = computeNewVal(curr);
      scope.set(target.name, next);
      return next;
    }

    if (target.kind === "IndexAccess") {
      // Ensure root variable is an array if it doesn't exist yet
      if (target.target.kind === "Var" && !scope.has(target.target.name)) {
        scope.set(target.target.name, makePhpArray());
      }
      const container = evalExpr(target.target, scope, callerClass);
      if (!isPhpArray(container)) {
        throw new RuntimePhpError("TypeError", `Target bukan array pada baris ${line}`, line);
      }
      if (target.index === null) {
        const next = computeNewVal(null);
        container.entries.set(container.nextIndex++, next);
        return next;
      }
      const keyVal = evalExpr(target.index, scope, callerClass);
      const key = typeof keyVal === "number" ? keyVal : phpToString(keyVal);
      const curr = container.entries.get(key) ?? null;
      const next = computeNewVal(curr);
      container.entries.set(key, next);
      if (typeof key === "number" && key >= container.nextIndex) {
        container.nextIndex = key + 1;
      }
      return next;
    }

    if (target.kind === "PropAccess") {
      const obj = evalExpr(target.object, scope, callerClass);
      if (!isPhpObject(obj)) {
        throw new RuntimePhpError("Error", `Properti '${target.property}' diakses pada bukan-object di baris ${line}`, line);
      }
      const existing = obj.properties.get(target.property);
      if (existing && existing.visibility === "private" && callerClass !== obj.className) {
        throw new RuntimePhpError(
          "Error",
          `Cannot access private property ${obj.className}::$${target.property} pada baris ${line}`,
          line
        );
      }
      const curr = existing?.value ?? null;
      const next = computeNewVal(curr);
      obj.properties.set(target.property, {
        visibility: existing?.visibility ?? "public",
        value: next,
      });
      return next;
    }

    throw new RuntimePhpError("Error", `Target assignment tidak valid pada baris ${line}`, line);
  }

  function evalExpr(expr: Expr, scope: Map<string, PhpValue>, callerClass: string | null): PhpValue {
    switch (expr.kind) {
      case "Literal":
        return expr.value;
      case "DoubleString":
        return interpolateDoubleString(expr.raw, scope, expr.line);
      case "Var": {
        if (!scope.has(expr.name)) {
          // Superglobals check fallback
          if (globalScope.has(expr.name) && expr.name.startsWith("_")) {
            return globalScope.get(expr.name) ?? null;
          }
          throw new RuntimePhpError(
            "Warning",
            `Undefined variable $${expr.name} pada baris ${expr.line}`,
            expr.line,
            `Pastikan $${expr.name} sudah diberi nilai sebelumnya (atau diteruskan sebagai parameter fungsi).`
          );
        }
        return scope.get(expr.name) ?? null;
      }
      case "Array": {
        const arr = makePhpArray();
        for (const item of expr.items) {
          const val = evalExpr(item.value, scope, callerClass);
          if (item.key === null) {
            arr.entries.set(arr.nextIndex++, val);
          } else {
            const k = evalExpr(item.key, scope, callerClass);
            const normKey = typeof k === "number" ? k : phpToString(k);
            arr.entries.set(normKey, val);
            if (typeof normKey === "number" && normKey >= arr.nextIndex) {
              arr.nextIndex = normKey + 1;
            }
          }
        }
        return arr;
      }
      case "Unary": {
        const v = evalExpr(expr.expr, scope, callerClass);
        if (expr.op === "!") return !phpTruthy(v);
        if (expr.op === "-") return -phpToNumber(v);
        if (expr.op === "+") return +phpToNumber(v);
        return v;
      }
      case "Cast": {
        const v = evalExpr(expr.expr, scope, callerClass);
        if (expr.targetType === "int" || expr.targetType === "integer") {
          return Math.trunc(phpToNumber(v));
        }
        if (expr.targetType === "float" || expr.targetType === "double") {
          return phpToNumber(v);
        }
        if (expr.targetType === "string") {
          return phpToString(v);
        }
        if (expr.targetType === "bool" || expr.targetType === "boolean") {
          return phpTruthy(v);
        }
        if (expr.targetType === "array") {
          return isPhpArray(v) ? v : makePhpArray([[0, v]]);
        }
        return v;
      }
      case "Update": {
        const curr = phpToNumber(evalExpr(expr.target, scope, callerClass));
        const next = expr.op === "++" ? curr + 1 : curr - 1;
        assignTarget(expr.target, next, "=", scope, callerClass, expr.line);
        return expr.prefix ? next : curr;
      }
      case "Binary": {
        if (expr.op === "&&") {
          return phpTruthy(evalExpr(expr.left, scope, callerClass)) && phpTruthy(evalExpr(expr.right, scope, callerClass));
        }
        if (expr.op === "||") {
          return phpTruthy(evalExpr(expr.left, scope, callerClass)) || phpTruthy(evalExpr(expr.right, scope, callerClass));
        }
        if (expr.op === "??") {
          // Null coalescing safely checks isset-like existence without undefined warning!
          let leftVal: PhpValue = null;
          try {
            leftVal = evalExpr(expr.left, scope, callerClass);
          } catch {
            leftVal = null;
          }
          return leftVal !== null && leftVal !== undefined
            ? leftVal
            : evalExpr(expr.right, scope, callerClass);
        }
        const left = evalExpr(expr.left, scope, callerClass);
        const right = evalExpr(expr.right, scope, callerClass);
        switch (expr.op) {
          case ".":
            return phpToString(left) + phpToString(right);
          case "+":
            return phpToNumber(left) + phpToNumber(right);
          case "-":
            return phpToNumber(left) - phpToNumber(right);
          case "*":
            return phpToNumber(left) * phpToNumber(right);
          case "/": {
            const d = phpToNumber(right);
            if (d === 0) {
              throw new RuntimePhpError("DivisionByZeroError", `Pembagian dengan nol pada baris ${expr.line}`, expr.line);
            }
            return phpToNumber(left) / d;
          }
          case "%": {
            const d = phpToNumber(right);
            if (d === 0) {
              throw new RuntimePhpError("DivisionByZeroError", `Modulo dengan nol pada baris ${expr.line}`, expr.line);
            }
            return phpToNumber(left) % d;
          }
          case "**":
            return phpToNumber(left) ** phpToNumber(right);
          case "===":
            return left === right;
          case "!==":
            return left !== right;
          case "==":
            return phpEquals(left, right);
          case "!=":
            return !phpEquals(left, right);
          case "<":
            return phpToNumber(left) < phpToNumber(right);
          case ">":
            return phpToNumber(left) > phpToNumber(right);
          case "<=":
            return phpToNumber(left) <= phpToNumber(right);
          case ">=":
            return phpToNumber(left) >= phpToNumber(right);
          case "<=>": {
            const a = phpToNumber(left);
            const b = phpToNumber(right);
            return a < b ? -1 : a > b ? 1 : 0;
          }
          default:
            return null;
        }
      }
      case "Assign": {
        const val = evalExpr(expr.value, scope, callerClass);
        return assignTarget(expr.target, val, expr.op, scope, callerClass, expr.line);
      }
      case "Ternary":
        return phpTruthy(evalExpr(expr.cond, scope, callerClass))
          ? evalExpr(expr.whenTrue, scope, callerClass)
          : evalExpr(expr.whenFalse, scope, callerClass);
      case "Isset": {
        for (const t of expr.targets) {
          try {
            const v = evalExpr(t, scope, callerClass);
            if (v === null || v === undefined) return false;
          } catch {
            return false;
          }
        }
        return true;
      }
      case "Empty": {
        try {
          const v = evalExpr(expr.target, scope, callerClass);
          return !phpTruthy(v);
        } catch {
          return true;
        }
      }
      case "IndexAccess": {
        const target = evalExpr(expr.target, scope, callerClass);
        if (expr.index === null) return null;
        const keyVal = evalExpr(expr.index, scope, callerClass);
        if (isPhpArray(target)) {
          const key = typeof keyVal === "number" ? keyVal : phpToString(keyVal);
          if (!target.entries.has(key)) {
            throw new RuntimePhpError(
              "Warning",
              `Undefined array key '${key}' pada baris ${expr.line}`,
              expr.line,
              "Gunakan operator ?? atau isset() jika key array bisa saja belum ada."
            );
          }
          return target.entries.get(key) ?? null;
        }
        if (typeof target === "string") {
          const idx = Math.floor(phpToNumber(keyVal));
          return target[idx] ?? "";
        }
        return null;
      }
      case "PropAccess": {
        const obj = evalExpr(expr.object, scope, callerClass);
        if (!isPhpObject(obj)) {
          throw new RuntimePhpError("Error", `Akses properti '${expr.property}' pada nilai non-object di baris ${expr.line}`, expr.line);
        }
        const prop = obj.properties.get(expr.property);
        if (!prop) return null;
        if (prop.visibility === "private" && callerClass !== obj.className) {
          throw new RuntimePhpError(
            "Error",
            `Cannot access private property ${obj.className}::$${expr.property} pada baris ${expr.line}`,
            expr.line,
            "Properti private hanya bisa diakses dari dalam class itu sendiri melalui $this."
          );
        }
        if (prop.visibility === "protected" && callerClass === null) {
          throw new RuntimePhpError(
            "Error",
            `Cannot access protected property ${obj.className}::$${expr.property} pada baris ${expr.line}`,
            expr.line
          );
        }
        return prop.value;
      }
      case "Call": {
        const args = expr.args.map((a) => evalExpr(a, scope, callerClass));
        return invokeCallable(expr.name, args, expr.line, scope, callerClass);
      }
      case "MethodCall": {
        const obj = evalExpr(expr.object, scope, callerClass);
        if (!isPhpObject(obj)) {
          throw new RuntimePhpError("Error", `Memanggil method '${expr.method}()' pada bukan-object di baris ${expr.line}`, expr.line);
        }
        const args = expr.args.map((a) => evalExpr(a, scope, callerClass));
        return invokeMethod(obj, expr.method, args, expr.line, callerClass);
      }
      case "StaticCall": {
        const found = resolveClassMethod(expr.className, expr.method);
        if (!found) {
          throw new RuntimePhpError("Error", `Method statis ${expr.className}::${expr.method}() tidak ditemukan pada baris ${expr.line}`, expr.line);
        }
        const args = expr.args.map((a) => evalExpr(a, scope, callerClass));
        const localScope = new Map<string, PhpValue>();
        found.method.params.forEach((p, idx) => {
          localScope.set(p.name, args[idx] ?? null);
        });
        try {
          execBlock(found.method.body, localScope, expr.className);
        } catch (sig) {
          if (sig instanceof ReturnSignal) return sig.value;
          throw sig;
        }
        return null;
      }
      case "New": {
        const def = classes.get(expr.className.toLowerCase());
        if (!def) {
          throw new RuntimePhpError("Error", `Class '${expr.className}' tidak ditemukan pada baris ${expr.line}`, expr.line);
        }
        const obj: PhpObject = {
          kind: "object",
          className: def.name,
          properties: collectClassProperties(def.name),
        };
        const args = expr.args.map((a) => evalExpr(a, scope, callerClass));
        const ctor = resolveClassMethod(def.name, "__construct");
        if (ctor) {
          invokeMethod(obj, "__construct", args, expr.line, def.name);
        }
        return obj;
      }
      case "Closure": {
        const useVars: Record<string, PhpValue> = {};
        for (const u of expr.useVars) {
          useVars[u] = scope.get(u) ?? null;
        }
        // Arrow functions in PHP automatically capture outer scope variables by value!
        if (expr.isArrow) {
          for (const [k, v] of scope.entries()) {
            useVars[k] = v;
          }
        }
        return {
          kind: "closure",
          params: expr.params,
          useVars,
          body: expr.body,
          isArrow: expr.isArrow,
        };
      }
      case "Match": {
        const disc = evalExpr(expr.discriminant, scope, callerClass);
        for (const arm of expr.arms) {
          if (arm.tests === null) {
            return evalExpr(arm.result, scope, callerClass);
          }
          for (const test of arm.tests) {
            if (disc === evalExpr(test, scope, callerClass)) {
              return evalExpr(arm.result, scope, callerClass);
            }
          }
        }
        throw new RuntimePhpError("UnhandledMatchError", `Nilai tidak cocok pada ekspresi match baris ${expr.line}`, expr.line);
      }
    }
  }

  function execBlock(stmts: Stmt[], scope: Map<string, PhpValue>, callerClass: string | null) {
    for (const stmt of stmts) {
      execStmt(stmt, scope, callerClass);
    }
  }

  function execStmt(stmt: Stmt, scope: Map<string, PhpValue>, callerClass: string | null) {
    bumpStep(stmt.line);
    switch (stmt.kind) {
      case "Noop":
        return;
      case "Html":
        output += stmt.value;
        recordTrace(stmt.line, scope);
        return;
      case "Echo": {
        const rendered = stmt.exprs.map((e) => phpToString(evalExpr(e, scope, callerClass))).join("");
        output += rendered;
        recordTrace(stmt.line, scope);
        return;
      }
      case "Expr":
        evalExpr(stmt.expr, scope, callerClass);
        recordTrace(stmt.line, scope);
        return;
      case "Block":
        execBlock(stmt.stmts, scope, callerClass);
        return;
      case "If": {
        recordTrace(stmt.line, scope);
        for (const br of stmt.branches) {
          if (phpTruthy(evalExpr(br.cond, scope, callerClass))) {
            execBlock(br.body, scope, callerClass);
            return;
          }
        }
        if (stmt.elseBody) {
          execBlock(stmt.elseBody, scope, callerClass);
        }
        return;
      }
      case "While": {
        while (phpTruthy(evalExpr(stmt.cond, scope, callerClass))) {
          bumpStep(stmt.line);
          recordTrace(stmt.line, scope);
          try {
            execBlock(stmt.body, scope, callerClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case "For": {
        if (stmt.init) evalExpr(stmt.init, scope, callerClass);
        recordTrace(stmt.line, scope);
        while (!stmt.cond || phpTruthy(evalExpr(stmt.cond, scope, callerClass))) {
          bumpStep(stmt.line);
          try {
            execBlock(stmt.body, scope, callerClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) {
              if (stmt.step) evalExpr(stmt.step, scope, callerClass);
              continue;
            }
            throw sig;
          }
          if (stmt.step) evalExpr(stmt.step, scope, callerClass);
          recordTrace(stmt.line, scope);
        }
        return;
      }
      case "Foreach": {
        const iterable = evalExpr(stmt.iterable, scope, callerClass);
        if (!isPhpArray(iterable)) {
          throw new RuntimePhpError("Warning", `foreach() mengharapkan array pada baris ${stmt.line}`, stmt.line);
        }
        for (const [k, v] of iterable.entries.entries()) {
          bumpStep(stmt.line);
          if (stmt.keyVar) scope.set(stmt.keyVar, k);
          scope.set(stmt.valueVar, v);
          recordTrace(stmt.line, scope);
          try {
            execBlock(stmt.body, scope, callerClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case "Switch": {
        const disc = evalExpr(stmt.discriminant, scope, callerClass);
        recordTrace(stmt.line, scope);
        let matched = false;
        let defaultIdx = -1;
        for (let i = 0; i < stmt.cases.length; i++) {
          const c = stmt.cases[i];
          if (c.test === null) {
            defaultIdx = i;
            continue;
          }
          if (!matched && phpEquals(disc, evalExpr(c.test, scope, callerClass))) {
            matched = true;
          }
          if (matched) {
            try {
              execBlock(c.body, scope, callerClass);
            } catch (sig) {
              if (sig instanceof BreakSignal) return;
              throw sig;
            }
          }
        }
        if (!matched && defaultIdx !== -1) {
          for (let i = defaultIdx; i < stmt.cases.length; i++) {
            try {
              execBlock(stmt.cases[i].body, scope, callerClass);
            } catch (sig) {
              if (sig instanceof BreakSignal) return;
              throw sig;
            }
          }
        }
        return;
      }
      case "Function":
        functions.set(stmt.name.toLowerCase(), {
          name: stmt.name,
          params: stmt.params,
          body: stmt.body,
        });
        return;
      case "Class": {
        const methodMap = new Map<string, (typeof stmt.methods)[number]>();
        for (const m of stmt.methods) {
          methodMap.set(m.name.toLowerCase(), m);
        }
        classes.set(stmt.name.toLowerCase(), {
          name: stmt.name,
          parent: stmt.parent,
          properties: stmt.properties,
          methods: methodMap,
        });
        return;
      }
      case "Interface":
        return;
      case "Global":
        for (const v of stmt.vars) {
          scope.set(v, globalScope.get(v) ?? null);
        }
        return;
      case "Return": {
        const val = stmt.expr ? evalExpr(stmt.expr, scope, callerClass) : null;
        recordTrace(stmt.line, scope);
        throw new ReturnSignal(val);
      }
      case "Break":
        throw new BreakSignal();
      case "Continue":
        throw new ContinueSignal();
    }
  }

  try {
    // Hoist functions and classes first just like PHP top-level declarations
    for (const stmt of ast) {
      if (stmt.kind === "Function" || stmt.kind === "Class" || stmt.kind === "Interface") {
        execStmt(stmt, globalScope, null);
      }
    }
    for (const stmt of ast) {
      if (stmt.kind !== "Function" && stmt.kind !== "Class" && stmt.kind !== "Interface") {
        execStmt(stmt, globalScope, null);
      }
    }
  } catch (err) {
    if (err instanceof RuntimePhpError) {
      return {
        success: false,
        output,
        errors: [
          {
            line: err.line,
            type: err.type,
            message: err.message,
            hint: err.hint,
          },
        ],
        trace,
        finalVariables: snapshotScope(globalScope),
      };
    }
    return {
      success: false,
      output,
      errors: [
        {
          line: 1,
          type: "Error",
          message: err instanceof Error ? err.message : "Terjadi kesalahan saat eksekusi.",
        },
      ],
      trace,
      finalVariables: snapshotScope(globalScope),
    };
  }

  const sessionOut: Record<string, string> = {};
  const sessVal = globalScope.get("_SESSION") ?? null;
  if (isPhpArray(sessVal)) {
    for (const [k, v] of sessVal.entries.entries()) {
      sessionOut[String(k)] = phpToString(v);
    }
  }

  return {
    success: true,
    output,
    errors: [],
    trace,
    finalVariables: snapshotScope(globalScope),
    sessionOutput: sessionOut,
  };
}
