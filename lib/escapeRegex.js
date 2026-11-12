// Treat user input as plain text inside a RegExp / $regex, so it cannot be used
// to inject expensive patterns or crash the query with invalid syntax.
export function escapeRegex(value) {
  return String(value ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
