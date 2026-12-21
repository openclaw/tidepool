type ThemeHost<T> = {
  getElementById(id: string): { replaceWith(node: T): void } | null;
  head: { append(node: T): void };
};

export function bindOwnedThemeNodes<T extends { id: string; remove(): void }>(
  host: ThemeHost<T>,
  ...nodes: T[]
): () => void {
  for (const node of nodes) {
    const previous = host.getElementById(node.id);
    if (previous) previous.replaceWith(node);
    else host.head.append(node);
  }

  // A replacement activation can reuse the IDs before the host disposes this one.
  return () => {
    for (const node of nodes) node.remove();
  };
}
