import type { Expr, Stmt } from "./ast";
import type { Token } from "./tokenizer";

export class ParseError extends Error {
  line: number;
  hint?: string;
  constructor(message: string, line: number, hint?: string) {
    super(message);
    this.line = line;
    this.hint = hint;
  }
}

export class PhpParser {
  private tokens: Token[];
  private pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  private peek(offset = 0): Token {
    return this.tokens[this.pos + offset] ?? { type: "EOF", value: "", line: 1 };
  }

  private advance(): Token {
    const t = this.peek();
    if (t.type !== "EOF") this.pos++;
    return t;
  }

  private match(type: Token["type"], value?: string): boolean {
    const t = this.peek();
    if (t.type !== type) return false;
    if (value !== undefined && t.value !== value) return false;
    this.advance();
    return true;
  }

  private matchIdentCI(word: string): boolean {
    const t = this.peek();
    if (t.type === "IDENT" && t.value.toLowerCase() === word.toLowerCase()) {
      this.advance();
      return true;
    }
    return false;
  }

  private checkIdentCI(word: string): boolean {
    const t = this.peek();
    return t.type === "IDENT" && t.value.toLowerCase() === word.toLowerCase();
  }

  private expect(type: Token["type"], value?: string, hint?: string): Token {
    const t = this.peek();
    if (t.type === type && (value === undefined || t.value === value)) {
      return this.advance();
    }
    const expected = value ? `'${value}'` : type;
    throw new ParseError(
      `Syntax error pada baris ${t.line}: diharapkan ${expected}, ditemukan '${t.value || "akhir file"}'`,
      t.line,
      hint
    );
  }

  private consumeSemi(lineHint?: number) {
    const t = this.peek();
    if (t.type === "PUNCT" && t.value === ";") {
      this.advance();
      return;
    }
    if (t.type === "PHP_CLOSE" || t.type === "EOF" || (t.type === "PUNCT" && t.value === "}")) {
      // Check if user missed semicolon before another statement
      return;
    }
    const errLine = lineHint ?? t.line;
    throw new ParseError(
      `Kemungkinan lupa titik koma ';' setelah perintah pada baris ${errLine} (ditemukan '${t.value}')`,
      errLine,
      "Setiap perintah PHP wajib diakhiri tanda titik koma (;)."
    );
  }

  parseProgram(): Stmt[] {
    const stmts: Stmt[] = [];
    while (this.peek().type !== "EOF") {
      if (this.match("PHP_OPEN") || this.match("PHP_CLOSE")) {
        continue;
      }
      if (this.match("PHP_ECHO_OPEN")) {
        const line = this.peek().line;
        const expr = this.parseExpr();
        this.match("PUNCT", ";");
        this.match("PHP_CLOSE");
        stmts.push({ kind: "Echo", exprs: [expr], line });
        continue;
      }
      stmts.push(this.parseStatement());
    }
    return stmts;
  }

  private parseStatement(): Stmt {
    const t = this.peek();

    if (t.type === "HTML") {
      this.advance();
      return { kind: "Html", value: t.value, line: t.line };
    }
    if (this.match("PHP_OPEN") || this.match("PHP_CLOSE")) {
      return { kind: "Noop", line: t.line };
    }
    if (this.match("PHP_ECHO_OPEN")) {
      const expr = this.parseExpr();
      this.match("PUNCT", ";");
      this.match("PHP_CLOSE");
      return { kind: "Echo", exprs: [expr], line: t.line };
    }
    if (this.match("PUNCT", ";")) {
      return { kind: "Noop", line: t.line };
    }
    if (this.match("PUNCT", "{")) {
      const body = this.parseBlockBody();
      return { kind: "Block", stmts: body, line: t.line };
    }

    if (t.type === "IDENT") {
      const kw = t.value.toLowerCase();
      if (kw === "echo" || kw === "print") {
        this.advance();
        const exprs: Expr[] = [this.parseExpr()];
        while (this.match("PUNCT", ",")) {
          exprs.push(this.parseExpr());
        }
        this.consumeSemi(t.line);
        return { kind: "Echo", exprs, line: t.line };
      }
      if (kw === "if") return this.parseIf();
      if (kw === "while") return this.parseWhile();
      if (kw === "for") return this.parseFor();
      if (kw === "foreach") return this.parseForeach();
      if (kw === "switch") return this.parseSwitch();
      if (kw === "function") return this.parseFunction();
      if (kw === "class") return this.parseClass();
      if (kw === "interface") return this.parseInterface();
      if (kw === "return") {
        this.advance();
        let expr: Expr | null = null;
        if (
          !(this.peek().type === "PUNCT" && this.peek().value === ";") &&
          this.peek().type !== "PHP_CLOSE" &&
          this.peek().type !== "EOF"
        ) {
          expr = this.parseExpr();
        }
        this.consumeSemi(t.line);
        return { kind: "Return", expr, line: t.line };
      }
      if (kw === "break") {
        this.advance();
        this.consumeSemi(t.line);
        return { kind: "Break", line: t.line };
      }
      if (kw === "continue") {
        this.advance();
        this.consumeSemi(t.line);
        return { kind: "Continue", line: t.line };
      }
      if (kw === "global") {
        this.advance();
        const vars: string[] = [];
        do {
          const v = this.expect("VAR");
          vars.push(v.value);
        } while (this.match("PUNCT", ","));
        this.consumeSemi(t.line);
        return { kind: "Global", vars, line: t.line };
      }
      if (kw === "namespace" || kw === "use" || kw === "declare" || kw === "require" || kw === "require_once" || kw === "include" || kw === "include_once") {
        this.advance();
        while (
          this.peek().type !== "EOF" &&
          this.peek().type !== "PHP_CLOSE" &&
          !(this.peek().type === "PUNCT" && this.peek().value === ";")
        ) {
          this.advance();
        }
        this.match("PUNCT", ";");
        return { kind: "Noop", line: t.line };
      }
    }

    const expr = this.parseExpr();
    this.consumeSemi(t.line);
    return { kind: "Expr", expr, line: t.line };
  }

  private parseBlockOrSingle(): Stmt[] {
    if (this.match("PUNCT", "{")) {
      return this.parseBlockBody();
    }
    return [this.parseStatement()];
  }

  private parseBlockBody(): Stmt[] {
    const stmts: Stmt[] = [];
    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === "}")) {
      stmts.push(this.parseStatement());
    }
    this.expect("PUNCT", "}", "Pastikan blok kode '{' ditutup dengan '}'.");
    return stmts;
  }

  private parseIf(): Stmt {
    const start = this.advance();
    const branches: { cond: Expr; body: Stmt[] }[] = [];

    this.expect("PUNCT", "(");
    const cond = this.parseExpr();
    this.expect("PUNCT", ")");
    const body = this.parseBlockOrSingle();
    branches.push({ cond, body });

    while (true) {
      if (this.matchIdentCI("elseif")) {
        this.expect("PUNCT", "(");
        const c = this.parseExpr();
        this.expect("PUNCT", ")");
        const b = this.parseBlockOrSingle();
        branches.push({ cond: c, body: b });
      } else if (this.checkIdentCI("else") && this.peek(1).type === "IDENT" && this.peek(1).value.toLowerCase() === "if") {
        this.advance();
        this.advance();
        this.expect("PUNCT", "(");
        const c = this.parseExpr();
        this.expect("PUNCT", ")");
        const b = this.parseBlockOrSingle();
        branches.push({ cond: c, body: b });
      } else {
        break;
      }
    }

    let elseBody: Stmt[] | null = null;
    if (this.matchIdentCI("else")) {
      elseBody = this.parseBlockOrSingle();
    }

    return { kind: "If", branches, elseBody, line: start.line };
  }

  private parseWhile(): Stmt {
    const start = this.advance();
    this.expect("PUNCT", "(");
    const cond = this.parseExpr();
    this.expect("PUNCT", ")");
    const body = this.parseBlockOrSingle();
    return { kind: "While", cond, body, line: start.line };
  }

  private parseFor(): Stmt {
    const start = this.advance();
    this.expect("PUNCT", "(");
    let init: Expr | null = null;
    if (!(this.peek().type === "PUNCT" && this.peek().value === ";")) {
      init = this.parseExpr();
    }
    this.expect("PUNCT", ";");
    let cond: Expr | null = null;
    if (!(this.peek().type === "PUNCT" && this.peek().value === ";")) {
      cond = this.parseExpr();
    }
    this.expect("PUNCT", ";");
    let step: Expr | null = null;
    if (!(this.peek().type === "PUNCT" && this.peek().value === ")")) {
      step = this.parseExpr();
    }
    this.expect("PUNCT", ")");
    const body = this.parseBlockOrSingle();
    return { kind: "For", init, cond, step, body, line: start.line };
  }

  private parseForeach(): Stmt {
    const start = this.advance();
    this.expect("PUNCT", "(");
    const iterable = this.parseExpr();
    if (!this.matchIdentCI("as")) {
      throw new ParseError(
        `Syntax error pada foreach baris ${start.line}: diharapkan kata kunci 'as'`,
        start.line,
        "Format foreach: foreach ($daftar as $item) atau foreach ($daftar as $key => $val)."
      );
    }
    const firstVar = this.expect("VAR");
    let keyVar: string | null = null;
    let valueVar = firstVar.value;
    if (this.match("OP", "=>")) {
      keyVar = firstVar.value;
      valueVar = this.expect("VAR").value;
    }
    this.expect("PUNCT", ")");
    const body = this.parseBlockOrSingle();
    return { kind: "Foreach", iterable, keyVar, valueVar, body, line: start.line };
  }

  private parseSwitch(): Stmt {
    const start = this.advance();
    this.expect("PUNCT", "(");
    const discriminant = this.parseExpr();
    this.expect("PUNCT", ")");
    this.expect("PUNCT", "{");

    const cases: { test: Expr | null; body: Stmt[] }[] = [];
    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === "}")) {
      let test: Expr | null = null;
      if (this.matchIdentCI("case")) {
        test = this.parseExpr();
        this.expect("OP", ":");
      } else if (this.matchIdentCI("default")) {
        this.expect("OP", ":");
      } else {
        this.advance();
        continue;
      }

      const body: Stmt[] = [];
      while (
        this.peek().type !== "EOF" &&
        !(this.peek().type === "PUNCT" && this.peek().value === "}") &&
        !this.checkIdentCI("case") &&
        !this.checkIdentCI("default")
      ) {
        body.push(this.parseStatement());
      }
      cases.push({ test, body });
    }
    this.expect("PUNCT", "}");
    return { kind: "Switch", discriminant, cases, line: start.line };
  }

  private parseParams(): { name: string; defaultExpr?: Expr; typeHint?: string }[] {
    const params: { name: string; defaultExpr?: Expr; typeHint?: string }[] = [];
    this.expect("PUNCT", "(");
    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === ")")) {
      let typeHint: string | undefined;
      // Optional nullable ?type or type hint before $var
      if (this.match("OP", "?")) {
        typeHint = "?" + (this.peek().type === "IDENT" ? this.advance().value : "");
      }
      if (this.peek().type === "IDENT") {
        typeHint = (typeHint ?? "") + this.advance().value;
      }
      // Also support constructor property promotion like public string $name
      if (
        typeHint &&
        ["public", "protected", "private", "readonly"].includes(typeHint.toLowerCase()) &&
        this.peek().type === "IDENT"
      ) {
        typeHint = this.advance().value;
      }
      // Support optional pass-by-reference &$param
      if (this.peek().type === "PUNCT" && this.peek().value === "&") {
        this.advance();
      }
      const varTok = this.expect("VAR");
      let defaultExpr: Expr | undefined;
      if (this.match("OP", "=")) {
        defaultExpr = this.parseExpr();
      }
      params.push({ name: varTok.value, defaultExpr, typeHint });
      if (!this.match("PUNCT", ",")) break;
    }
    this.expect("PUNCT", ")");
    return params;
  }

  private parseOptionalReturnType(): string | undefined {
    if (!this.match("OP", ":")) return undefined;
    let rt = "";
    if (this.match("OP", "?")) rt += "?";
    if (this.peek().type === "IDENT") rt += this.advance().value;
    return rt || undefined;
  }

  private parseFunction(): Stmt {
    const start = this.advance();
    const nameTok = this.expect("IDENT");
    const params = this.parseParams();
    const returnType = this.parseOptionalReturnType();
    this.expect("PUNCT", "{");
    const body = this.parseBlockBody();
    return { kind: "Function", name: nameTok.value, params, returnType, body, line: start.line };
  }

  private parseClass(): Stmt {
    const start = this.advance();
    const nameTok = this.expect("IDENT");
    let parent: string | null = null;
    const interfaces: string[] = [];

    if (this.matchIdentCI("extends")) {
      parent = this.expect("IDENT").value;
    }
    if (this.matchIdentCI("implements")) {
      do {
        interfaces.push(this.expect("IDENT").value);
      } while (this.match("PUNCT", ","));
    }

    this.expect("PUNCT", "{");
    const properties: {
      name: string;
      visibility: "public" | "protected" | "private";
      isStatic: boolean;
      defaultExpr?: Expr;
    }[] = [];
    const methods: {
      name: string;
      visibility: "public" | "protected" | "private";
      isStatic: boolean;
      params: { name: string; defaultExpr?: Expr; typeHint?: string }[];
      body: Stmt[];
    }[] = [];

    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === "}")) {
      let visibility: "public" | "protected" | "private" = "public";
      let isStatic = false;

      while (this.peek().type === "IDENT") {
        const kw = this.peek().value.toLowerCase();
        if (kw === "public" || kw === "protected" || kw === "private") {
          visibility = kw;
          this.advance();
        } else if (kw === "static") {
          isStatic = true;
          this.advance();
        } else if (kw === "readonly") {
          this.advance();
        } else {
          break;
        }
      }

      if (this.matchIdentCI("function")) {
        const mName = this.expect("IDENT").value;
        const params = this.parseParams();
        this.parseOptionalReturnType();
        this.expect("PUNCT", "{");
        const body = this.parseBlockBody();
        methods.push({ name: mName, visibility, isStatic, params, body });
        continue;
      }

      // Skip optional property type hint
      if (this.peek().type === "OP" && this.peek().value === "?") {
        this.advance();
      }
      if (this.peek().type === "IDENT") {
        this.advance();
      }
      if (this.peek().type === "VAR") {
        const pName = this.advance().value;
        let defaultExpr: Expr | undefined;
        if (this.match("OP", "=")) {
          defaultExpr = this.parseExpr();
        }
        this.consumeSemi();
        properties.push({ name: pName, visibility, isStatic, defaultExpr });
        continue;
      }

      this.advance();
    }
    this.expect("PUNCT", "}");
    return { kind: "Class", name: nameTok.value, parent, interfaces, properties, methods, line: start.line };
  }

  private parseInterface(): Stmt {
    const start = this.advance();
    const nameTok = this.expect("IDENT");
    this.expect("PUNCT", "{");
    let depth = 1;
    while (this.peek().type !== "EOF" && depth > 0) {
      const tok = this.advance();
      if (tok.type === "PUNCT" && tok.value === "{") depth++;
      if (tok.type === "PUNCT" && tok.value === "}") depth--;
    }
    return { kind: "Interface", name: nameTok.value, line: start.line };
  }

  // --- Expressions (precedence climbing) ---
  parseExpr(): Expr {
    return this.parseAssign();
  }

  private parseAssign(): Expr {
    const left = this.parseTernary();
    const t = this.peek();
    if (
      t.type === "OP" &&
      ["=", "+=", "-=", "*=", "/=", ".=", "??="].includes(t.value)
    ) {
      this.advance();
      const right = this.parseAssign();
      return { kind: "Assign", op: t.value, target: left, value: right, line: t.line };
    }
    return left;
  }

  private parseTernary(): Expr {
    const expr = this.parseNullCoalesce();
    if (this.match("OP", "?")) {
      const line = this.peek().line;
      if (this.match("OP", ":")) {
        const whenFalse = this.parseTernary();
        return { kind: "Ternary", cond: expr, whenTrue: expr, whenFalse, line };
      }
      const whenTrue = this.parseExpr();
      this.expect("OP", ":");
      const whenFalse = this.parseTernary();
      return { kind: "Ternary", cond: expr, whenTrue, whenFalse, line };
    }
    return expr;
  }

  private parseNullCoalesce(): Expr {
    let left = this.parseOr();
    while (this.match("OP", "??")) {
      const line = this.peek().line;
      const right = this.parseOr();
      left = { kind: "Binary", op: "??", left, right, line };
    }
    return left;
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.match("OP", "||") || this.matchIdentCI("or")) {
      const line = this.peek().line;
      const right = this.parseAnd();
      left = { kind: "Binary", op: "||", left, right, line };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseEquality();
    while (this.match("OP", "&&") || this.matchIdentCI("and")) {
      const line = this.peek().line;
      const right = this.parseEquality();
      left = { kind: "Binary", op: "&&", left, right, line };
    }
    return left;
  }

  private parseEquality(): Expr {
    let left = this.parseComparison();
    while (
      this.peek().type === "OP" &&
      ["==", "===", "!=", "!==", "<=>"].includes(this.peek().value)
    ) {
      const op = this.advance();
      const right = this.parseComparison();
      left = { kind: "Binary", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  private parseComparison(): Expr {
    let left = this.parseConcatAdd();
    while (this.peek().type === "OP" && ["<", ">", "<=", ">="].includes(this.peek().value)) {
      const op = this.advance();
      const right = this.parseConcatAdd();
      left = { kind: "Binary", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  private parseConcatAdd(): Expr {
    let left = this.parseMul();
    while (this.peek().type === "OP" && ["+", "-", "."].includes(this.peek().value)) {
      const op = this.advance();
      const right = this.parseMul();
      left = { kind: "Binary", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  private parseMul(): Expr {
    let left = this.parsePower();
    while (this.peek().type === "OP" && ["*", "/", "%"].includes(this.peek().value)) {
      const op = this.advance();
      const right = this.parsePower();
      left = { kind: "Binary", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  private parsePower(): Expr {
    const left = this.parseUnary();
    if (this.match("OP", "**")) {
      const line = this.peek().line;
      const right = this.parsePower();
      return { kind: "Binary", op: "**", left, right, line };
    }
    return left;
  }

  private parseUnary(): Expr {
    const t = this.peek();
    if (t.type === "OP" && (t.value === "!" || t.value === "-" || t.value === "+")) {
      this.advance();
      return { kind: "Unary", op: t.value, expr: this.parseUnary(), line: t.line };
    }
    if (t.type === "OP" && (t.value === "++" || t.value === "--")) {
      this.advance();
      return {
        kind: "Update",
        op: t.value,
        prefix: true,
        target: this.parsePostfix(),
        line: t.line,
      };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();

    while (true) {
      const t = this.peek();
      if (this.match("OP", "->")) {
        const member = this.expect("IDENT");
        if (this.match("PUNCT", "(")) {
          const args = this.parseArgList();
          expr = { kind: "MethodCall", object: expr, method: member.value, args, line: member.line };
        } else {
          expr = { kind: "PropAccess", object: expr, property: member.value, line: member.line };
        }
        continue;
      }
      if (this.match("PUNCT", "[")) {
        let index: Expr | null = null;
        if (!(this.peek().type === "PUNCT" && this.peek().value === "]")) {
          index = this.parseExpr();
        }
        this.expect("PUNCT", "]");
        expr = { kind: "IndexAccess", target: expr, index, line: t.line };
        continue;
      }
      if (t.type === "OP" && (t.value === "++" || t.value === "--")) {
        this.advance();
        expr = { kind: "Update", op: t.value, prefix: false, target: expr, line: t.line };
        continue;
      }
      break;
    }

    return expr;
  }

  private parseArgList(): Expr[] {
    const args: Expr[] = [];
    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === ")")) {
      // Support named args like key: value gracefully by skipping label if ident followed by :
      if (
        this.peek().type === "IDENT" &&
        this.peek(1).type === "OP" &&
        this.peek(1).value === ":"
      ) {
        this.advance();
        this.advance();
      }
      args.push(this.parseExpr());
      if (!this.match("PUNCT", ",")) break;
    }
    this.expect("PUNCT", ")");
    return args;
  }

  private parsePrimary(): Expr {
    const t = this.peek();

    if (t.type === "NUMBER") {
      this.advance();
      const val = t.value.includes(".") ? parseFloat(t.value) : parseInt(t.value, 10);
      return { kind: "Literal", value: val, line: t.line };
    }
    if (t.type === "STRING") {
      this.advance();
      return { kind: "Literal", value: t.value, line: t.line };
    }
    if (t.type === "DOUBLE_STRING") {
      this.advance();
      return { kind: "DoubleString", raw: t.value, line: t.line };
    }
    if (t.type === "VAR") {
      this.advance();
      return { kind: "Var", name: t.value, line: t.line };
    }
    if (this.match("PUNCT", "(")) {
      const castCandidate = this.peek();
      const castTypes = new Set(["int", "integer", "float", "double", "string", "bool", "boolean", "array"]);
      if (
        castCandidate.type === "IDENT" &&
        castTypes.has(castCandidate.value.toLowerCase()) &&
        this.peek(1).type === "PUNCT" &&
        this.peek(1).value === ")"
      ) {
        const targetType = this.advance().value.toLowerCase();
        this.advance(); // )
        return { kind: "Cast", targetType, expr: this.parseUnary(), line: t.line };
      }
      const expr = this.parseExpr();
      this.expect("PUNCT", ")");
      return expr;
    }
    if (this.match("PUNCT", "[")) {
      return this.parseArrayLiteral(t.line, "]");
    }

    if (t.type === "IDENT") {
      const lw = t.value.toLowerCase();
      if (lw === "true") {
        this.advance();
        return { kind: "Literal", value: true, line: t.line };
      }
      if (lw === "false") {
        this.advance();
        return { kind: "Literal", value: false, line: t.line };
      }
      if (lw === "null") {
        this.advance();
        return { kind: "Literal", value: null, line: t.line };
      }
      if (lw === "array" && this.peek(1).type === "PUNCT" && this.peek(1).value === "(") {
        this.advance();
        this.advance();
        return this.parseArrayLiteral(t.line, ")");
      }
      if (lw === "isset") {
        this.advance();
        this.expect("PUNCT", "(");
        const targets: Expr[] = [];
        do {
          targets.push(this.parseExpr());
        } while (this.match("PUNCT", ","));
        this.expect("PUNCT", ")");
        return { kind: "Isset", targets, line: t.line };
      }
      if (lw === "empty") {
        this.advance();
        this.expect("PUNCT", "(");
        const target = this.parseExpr();
        this.expect("PUNCT", ")");
        return { kind: "Empty", target, line: t.line };
      }
      if (lw === "new") {
        this.advance();
        const cls = this.expect("IDENT").value;
        let args: Expr[] = [];
        if (this.match("PUNCT", "(")) {
          args = this.parseArgList();
        }
        return { kind: "New", className: cls, args, line: t.line };
      }
      if (lw === "fn") {
        this.advance();
        const params = this.parseParams();
        this.expect("OP", "=>");
        const bodyExpr = this.parseExpr();
        return {
          kind: "Closure",
          params,
          useVars: [],
          body: [{ kind: "Return", expr: bodyExpr, line: t.line }],
          isArrow: true,
          line: t.line,
        };
      }
      if (lw === "function") {
        this.advance();
        const params = this.parseParams();
        const useVars: string[] = [];
        if (this.matchIdentCI("use")) {
          this.expect("PUNCT", "(");
          do {
            useVars.push(this.expect("VAR").value);
          } while (this.match("PUNCT", ","));
          this.expect("PUNCT", ")");
        }
        this.expect("PUNCT", "{");
        const body = this.parseBlockBody();
        return { kind: "Closure", params, useVars, body, isArrow: false, line: t.line };
      }
      if (lw === "match") {
        this.advance();
        this.expect("PUNCT", "(");
        const discriminant = this.parseExpr();
        this.expect("PUNCT", ")");
        this.expect("PUNCT", "{");
        const arms: { tests: Expr[] | null; result: Expr }[] = [];
        while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === "}")) {
          let tests: Expr[] | null = null;
          if (this.matchIdentCI("default")) {
            tests = null;
          } else {
            tests = [];
            do {
              tests.push(this.parseExpr());
            } while (this.match("PUNCT", ","));
          }
          this.expect("OP", "=>");
          const result = this.parseExpr();
          arms.push({ tests, result });
          if (!this.match("PUNCT", ",")) break;
        }
        this.expect("PUNCT", "}");
        return { kind: "Match", discriminant, arms, line: t.line };
      }

      // Static call Class::method(...)
      if (this.peek(1).type === "OP" && this.peek(1).value === "::") {
        const clsName = this.advance().value;
        this.advance(); // ::
        const method = this.expect("IDENT").value;
        this.expect("PUNCT", "(");
        const args = this.parseArgList();
        return { kind: "StaticCall", className: clsName, method, args, line: t.line };
      }

      // Regular function call
      if (this.peek(1).type === "PUNCT" && this.peek(1).value === "(") {
        const fnName = this.advance().value;
        this.advance(); // (
        const args = this.parseArgList();
        return { kind: "Call", name: fnName, args, line: t.line };
      }

      // Bare constant / identifier
      this.advance();
      return { kind: "Literal", value: t.value, line: t.line };
    }

    throw new ParseError(
      `Ekspresi tidak valid pada baris ${t.line}: '${t.value || "EOF"}'`,
      t.line,
      "Periksa apakah tanda kutip, kurung, atau operator sudah lengkap."
    );
  }

  private parseArrayLiteral(line: number, closeChar: string): Expr {
    const items: { key: Expr | null; value: Expr }[] = [];
    while (this.peek().type !== "EOF" && !(this.peek().type === "PUNCT" && this.peek().value === closeChar)) {
      const first = this.parseExpr();
      if (this.match("OP", "=>")) {
        const val = this.parseExpr();
        items.push({ key: first, value: val });
      } else {
        items.push({ key: null, value: first });
      }
      if (!this.match("PUNCT", ",")) break;
    }
    this.expect("PUNCT", closeChar);
    return { kind: "Array", items, line };
  }
}
