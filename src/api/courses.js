// Каталог берём из REST API ЛР8 (Express + MongoDB); в dev Vite проксирует /api на :5208
export async function fetchCourses() {
  const res = await fetch('/api/courses')
  if (!res.ok) throw new Error(`API ответил ${res.status}`)
  return res.json()
}
