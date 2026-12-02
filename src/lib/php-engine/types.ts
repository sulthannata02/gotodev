export type PhpValue =
  | string
  | number
  | boolean
  | null
  | PhpArray
  | PhpObject
  | PhpClosure;

export interface PhpArray {
  kind: "array";
  entries: Map<string | number, PhpValue>;
  nextIndex: number;
}

export interface PhpObject {
  kind: "object";
  className: string;
  properties: Map<string, { visibility: "public" | "protected" | "private"; value: PhpValue }>;
}

export interface PhpClosure {
  kind: "closure";
  params: { name: string; defaultExpr?: unknown }[];
  useVars: Record<string, PhpValue>;
  body: unknown[];
  isArrow?: boolean;
}

export interface TraceFrame {
  step: number;
  line: number;
  statement: string;
  outputSoFar: string;
  variables: Record<string, string>;
}

export interface ExecutionContextInput {
  get?: Record<string, string>;
  post?: Record<string, string>;
  session?: Record<string, string>;
  method?: "GET" | "POST";
  uri?: string;
}

export interface PhpExecutionResult {
  success: boolean;
  output: string;
  errors: {
    line: number;
    type: string;
    message: string;
    hint?: string;
  }[];
  trace: TraceFrame[];
  finalVariables: Record<string, string>;
  sessionOutput?: Record<string, string>;
}
