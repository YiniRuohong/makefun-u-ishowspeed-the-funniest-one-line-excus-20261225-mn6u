export function tag(name: string): string {
  return "[" + name + "]";
}

export function kv(key: string, value: string | number): string {
  return key + ": " + value;
}

export function banner(text: string): string {
  const line = "=".repeat(text.length + 4);
  return line + "\n| " + text + " |\n" + line;
}

export function ruler(width: number): string {
  return "-".repeat(width);
}