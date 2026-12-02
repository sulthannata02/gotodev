export type Stmt =
  | { kind: "Html"; value: string; line: number }
  | { kind: "Echo"; exprs: Expr[]; line: number }
  | { kind: "Expr"; expr: Expr; line: number }
  | { kind: "Block"; stmts: Stmt[]; line: number }
  | {
      kind: "If";
      branches: { cond: Expr; body: Stmt[] }[];
      elseBody: Stmt[] | null;
      line: number;
    }
  | { kind: "While"; cond: Expr; body: Stmt[]; line: number }
  | {
      kind: "For";
      init: Expr | null;
      cond: Expr | null;
      step: Expr | null;
      body: Stmt[];
      line: number;
    }
  | {
      kind: "Foreach";
      iterable: Expr;
      keyVar: string | null;
      valueVar: string;
      body: Stmt[];
      line: number;
    }
  | {
      kind: "Switch";
      discriminant: Expr;
      cases: { test: Expr | null; body: Stmt[] }[];
      line: number;
    }
  | {
      kind: "Function";
      name: string;
      params: { name: string; defaultExpr?: Expr; typeHint?: string }[];
      returnType?: string;
      body: Stmt[];
      line: number;
    }
  | {
      kind: "Class";
      name: string;
      parent: string | null;
      interfaces: string[];
      properties: {
        name: string;
        visibility: "public" | "protected" | "private";
        isStatic: boolean;
        defaultExpr?: Expr;
      }[];
      methods: {
        name: string;
        visibility: "public" | "protected" | "private";
        isStatic: boolean;
        params: { name: string; defaultExpr?: Expr; typeHint?: string }[];
        body: Stmt[];
      }[];
      line: number;
    }
  | { kind: "Interface"; name: string; line: number }
  | { kind: "Return"; expr: Expr | null; line: number }
  | { kind: "Break"; line: number }
  | { kind: "Continue"; line: number }
  | { kind: "Global"; vars: string[]; line: number }
  | { kind: "Noop"; line: number };

export type Expr =
  | { kind: "Literal"; value: string | number | boolean | null; line: number }
  | { kind: "DoubleString"; raw: string; line: number }
  | { kind: "Var"; name: string; line: number }
  | {
      kind: "Array";
      items: { key: Expr | null; value: Expr }[];
      line: number;
    }
  | { kind: "Unary"; op: string; expr: Expr; line: number }
  | { kind: "Cast"; targetType: string; expr: Expr; line: number }
  | { kind: "Update"; op: "++" | "--"; prefix: boolean; target: Expr; line: number }
  | { kind: "Binary"; op: string; left: Expr; right: Expr; line: number }
  | { kind: "Assign"; op: string; target: Expr; value: Expr; line: number }
  | { kind: "Ternary"; cond: Expr; whenTrue: Expr; whenFalse: Expr; line: number }
  | { kind: "Call"; name: string; args: Expr[]; line: number }
  | { kind: "MethodCall"; object: Expr; method: string; args: Expr[]; line: number }
  | { kind: "StaticCall"; className: string; method: string; args: Expr[]; line: number }
  | { kind: "New"; className: string; args: Expr[]; line: number }
  | { kind: "PropAccess"; object: Expr; property: string; line: number }
  | { kind: "IndexAccess"; target: Expr; index: Expr | null; line: number }
  | { kind: "Isset"; targets: Expr[]; line: number }
  | { kind: "Empty"; target: Expr; line: number }
  | {
      kind: "Closure";
      params: { name: string; defaultExpr?: Expr }[];
      useVars: string[];
      body: Stmt[];
      isArrow: boolean;
      line: number;
    }
  | {
      kind: "Match";
      discriminant: Expr;
      arms: { tests: Expr[] | null; result: Expr }[];
      line: number;
    };
