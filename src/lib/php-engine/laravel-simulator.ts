export interface SimulatedTask {
  id: number;
  title: string;
  category: string;
  done: boolean;
  priority: "tinggi" | "sedang" | "rendah";
}

export interface LaravelSimulationResult {
  matchedRoute: string;
  controllerAction: string;
  generatedSql: string;
  bladeOutputHtml: string;
  statusCode: number;
  lifecycleSteps: { stage: string; detail: string }[];
  records: SimulatedTask[];
}

const INITIAL_TASKS: SimulatedTask[] = [
  { id: 1, title: "Pahami HTTP Request & PHP Echo", category: "PHP Dasar", done: true, priority: "tinggi" },
  { id: 2, title: "Latihan Foreach & Associative Array", category: "Logika PHP", done: true, priority: "sedang" },
  { id: 3, title: "Amankan Form XSS dengan htmlspecialchars", category: "Web & PDO", done: false, priority: "tinggi" },
  { id: 4, title: "Bangun Route & Controller Pertama", category: "Laravel", done: false, priority: "tinggi" },
  { id: 5, title: "Refactor Query ke Eloquent ORM", category: "Laravel", done: false, priority: "sedang" },
];

export function escapeBlade(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function simulateLaravelFlow(params: {
  method: "GET" | "POST";
  path: string;
  filterDone?: "all" | "pending" | "done";
  newTitle?: string;
  newPriority?: "tinggi" | "sedang" | "rendah";
  bladeTemplate?: string;
  currentTasks?: SimulatedTask[];
}): LaravelSimulationResult {
  const tasks = [...(params.currentTasks ?? INITIAL_TASKS)];
  const steps: { stage: string; detail: string }[] = [
    {
      stage: "1. public/index.php",
      detail: `Menangkap HTTP ${params.method} ${params.path} dan memuat autoloader Composer.`,
    },
    {
      stage: "2. Middleware & Router",
      detail:
        params.method === "POST"
          ? "Memverifikasi token @csrf dan mencocokkan route POST di routes/web.php."
          : "Mencocokkan route GET di routes/web.php ke method Controller.",
    },
  ];

  // Handle POST /tasks validation & insert
  if (params.method === "POST" && params.path === "/tasks") {
    const cleanTitle = (params.newTitle ?? "").trim();
    if (cleanTitle.length < 3) {
      steps.push({
        stage: "3. StoreTaskRequest (Validation)",
        detail: "GAGAL: Field 'title' minimal 3 karakter. Redirect kembali dengan $errors.",
      });
      return {
        matchedRoute: "POST /tasks -> TaskController@store",
        controllerAction: "TaskController::store(StoreTaskRequest $request)",
        generatedSql: "-- Dibatalkan oleh validasi sebelum menyentuh database",
        statusCode: 422,
        lifecycleSteps: steps,
        records: tasks,
        bladeOutputHtml: `<div class="alert-error">Validasi gagal: Judul tugas wajib diisi minimal 3 huruf.</div>`,
      };
    }

    const nextId = tasks.reduce((m, t) => Math.max(m, t.id), 0) + 1;
    const created: SimulatedTask = {
      id: nextId,
      title: cleanTitle,
      category: "Laravel",
      done: false,
      priority: params.newPriority ?? "sedang",
    };
    tasks.unshift(created);
    steps.push(
      {
        stage: "3. StoreTaskRequest (Validation)",
        detail: "LOLOS: title tervalidasi aman.",
      },
      {
        stage: "4. Eloquent Task::create()",
        detail: `Menjalankan prepared statement INSERT aman untuk "${cleanTitle}".`,
      },
      {
        stage: "5. Redirect Response",
        detail: "Kembali ke /tasks dengan flash session('success', 'Tugas ditambahkan').",
      }
    );

    return {
      matchedRoute: "POST /tasks -> TaskController@store",
      controllerAction: "TaskController::store(Request $request)",
      generatedSql: `INSERT INTO tasks (title, category, done, priority) VALUES (?, 'Laravel', 0, ?)`,
      statusCode: 302,
      lifecycleSteps: steps,
      records: tasks,
      bladeOutputHtml: renderBladePreview(params.bladeTemplate, tasks),
    };
  }

  // Handle GET /tasks
  let filtered = tasks;
  let generatedSql = "SELECT * FROM tasks ORDER BY id DESC";
  if (params.filterDone === "pending") {
    filtered = tasks.filter((t) => !t.done);
    generatedSql = "SELECT * FROM tasks WHERE done = 0 ORDER BY id DESC";
  } else if (params.filterDone === "done") {
    filtered = tasks.filter((t) => t.done);
    generatedSql = "SELECT * FROM tasks WHERE done = 1 ORDER BY id DESC";
  }

  steps.push(
    {
      stage: "3. TaskController@index",
      detail: `Memanggil Eloquent: ${
        params.filterDone === "pending"
          ? "Task::where('done', false)->get()"
          : params.filterDone === "done"
            ? "Task::where('done', true)->get()"
            : "Task::latest()->get()"
      }`,
    },
    {
      stage: "4. Blade View Engine",
      detail: "Mengompilasi @foreach dan otomatis meng-escape {{ $task->title }} anti-XSS.",
    }
  );

  return {
    matchedRoute: "GET /tasks -> TaskController@index",
    controllerAction: "TaskController::index(Request $request)",
    generatedSql,
    statusCode: 200,
    lifecycleSteps: steps,
    records: filtered,
    bladeOutputHtml: renderBladePreview(params.bladeTemplate, filtered),
  };
}

export function renderBladePreview(template: string | undefined, tasks: SimulatedTask[]): string {
  const tpl =
    template ??
    `<ul>
@foreach($tasks as $task)
  <li>[{{ $task->done ? 'SELESAI' : 'AKTIF' }}] {{ $task->title }} ({{ $task->priority }})</li>
@endforeach
</ul>`;

  // Simple educational Blade parser supporting @foreach($tasks as $task) ... @endforeach and {{ $task->field }}
  const loopMatch = tpl.match(/@foreach\s*\(\s*\$tasks\s+as\s+\$task\s*\)([\s\S]*?)@endforeach/);
  if (!loopMatch) {
    return escapeBlade(tpl).replace(/\n/g, "<br/>");
  }

  const innerTpl = loopMatch[1];
  const renderedItems =
    tasks.length === 0
      ? `<li class="empty">Belum ada tugas pada filter ini.</li>`
      : tasks
          .map((t) => {
            let line = innerTpl;
            line = line.replace(/\{\{\s*\$task->done\s*\?\s*'([^']*)'\s*:\s*'([^']*)'\s*\}\}/g, (_m, a, b) =>
              escapeBlade(t.done ? a : b)
            );
            line = line.replace(/\{\{\s*\$task->title\s*\}\}/g, escapeBlade(t.title));
            line = line.replace(/\{\{\s*\$task->category\s*\}\}/g, escapeBlade(t.category));
            line = line.replace(/\{\{\s*\$task->priority\s*\}\}/g, escapeBlade(t.priority));
            line = line.replace(/\{\{\s*\$task->id\s*\}\}/g, String(t.id));
            return line.trim();
          })
          .join("\n");

  return tpl.replace(loopMatch[0], renderedItems);
}

export const INITIAL_LARAVEL_TASKS = INITIAL_TASKS;
