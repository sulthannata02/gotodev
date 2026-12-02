import type { LaravelBridgeComparison, Lesson, Phase } from "@/types/curriculum";
import { phase01 } from "./phase-01";
import { phase02 } from "./phase-02";
import { phase03 } from "./phase-03";
import { phase04 } from "./phase-04";
import { phase05 } from "./phase-05";

export const CURRICULUM_PHASES: Phase[] = [
  phase01,
  phase02,
  phase03,
  phase04,
  phase05,
];

export function getAllPhases(): Phase[] {
  return CURRICULUM_PHASES;
}

export function getPhaseBySlug(slug: string): Phase | undefined {
  return CURRICULUM_PHASES.find((p) => p.slug === slug);
}

export function getLessonBySlugs(phaseSlug: string, lessonSlug: string): {
  phase: Phase;
  lesson: Lesson;
} | null {
  const phase = getPhaseBySlug(phaseSlug);
  if (!phase) return null;
  const lesson = phase.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) return null;
  return { phase, lesson };
}

export function getAllLessonsFlat(): { phase: Phase; lesson: Lesson }[] {
  const list: { phase: Phase; lesson: Lesson }[] = [];
  for (const phase of CURRICULUM_PHASES) {
    for (const lesson of phase.lessons) {
      list.push({ phase, lesson });
    }
  }
  return list;
}

export function getAdjacentLessons(lessonId: string): {
  prev: { phase: Phase; lesson: Lesson } | null;
  next: { phase: Phase; lesson: Lesson } | null;
} {
  const flat = getAllLessonsFlat();
  const idx = flat.findIndex((item) => item.lesson.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export const LARAVEL_BRIDGE_CATALOG: LaravelBridgeComparison[] = [
  {
    topic: "1. Routing & Arahkan ke Controller",
    phpNativeNote: "Parsing URL manual dengan $_SERVER['REQUEST_URI'] dan switch/match.",
    phpNativeCode: `$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($uri === '/tasks' && $_SERVER['REQUEST_METHOD'] === 'GET') {
    (new TaskController())->index();
}`,
    laravelNote: "Deklarasi 1 baris di routes/web.php dengan named route & dependency injection.",
    laravelCode: `Route::get('/tasks', [TaskController::class, 'index'])
    ->name('tasks.index');`,
    whyLaravelBetter: "Mendukung parameter dinamis {task}, grouping middleware, dan named route otomatis.",
  },
  {
    topic: "2. Menampilkan Data Aman (Anti-XSS)",
    phpNativeNote: "Wajib selalu ingat menulis htmlspecialchars() secara manual setiap mencetak teks user.",
    phpNativeCode: `<?php foreach ($tasks as $task): ?>
  <li><?= htmlspecialchars($task['title'], ENT_QUOTES, 'UTF-8') ?></li>
<?php endforeach; ?>`,
    laravelNote: "Blade {{ $task->title }} otomatis meng-escape output HTML setiap saat.",
    laravelCode: `@forelse($tasks as $task)
  <li>{{ $task->title }}</li>
@empty
  <li>Belum ada tugas</li>
@endforelse`,
    whyLaravelBetter: "Tidak ada lagi celah XSS akibat lupa menulis htmlspecialchars, plus direktif @empty bawaan.",
  },
  {
    topic: "3. Query Database & Prepared Statements",
    phpNativeNote: "Menulis SQL mentah, memanggil prepare(), execute(), dan fetchAll() berulang.",
    phpNativeCode: `$stmt = $pdo->prepare("SELECT * FROM tasks WHERE done = :done");
$stmt->execute(['done' => 0]);
$tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);`,
    laravelNote: "Eloquent ORM menyusun PDO Prepared Statements secara otomatis dengan sintaks OOP.",
    laravelCode: `$tasks = Task::where('done', false)
    ->orderByDesc('created_at')
    ->get();`,
    whyLaravelBetter: "Tetap 100% aman dari SQL Injection lewat PDO di balik layar, namun sangat ringkas dan ekspresif.",
  },
  {
    topic: "4. Validasi Form, CSRF & Flash Session",
    phpNativeNote: "Cek token manual, cek strlen()/empty() per field, simpan ke $_SESSION dan redirect.",
    phpNativeCode: `session_start();
if (strlen(trim($_POST['title'] ?? '')) < 3) {
    $_SESSION['error'] = 'Judul minimal 3 huruf';
    header('Location: /tasks/create'); exit;
}`,
    laravelNote: "Cukup panggil $request->validate() + @csrf + ->with() flash message.",
    laravelCode: `$data = $request->validate([
    'title' => 'required|min:3|max:120'
]);
Task::create($data);
return redirect()->route('tasks.index')->with('success', 'Tugas disimpan!');`,
    whyLaravelBetter: "Otomatis mengembalikan input lama (old()), pesan $errors ke Blade, dan terproteksi CSRF.",
  },
];
