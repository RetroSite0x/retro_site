import type { FSNode } from '../types/vfs';
import { heatOf, statusOf, type Heat } from './heat';

/**
 * Status of a VFS node for the heat pills: a file's own `status:` line, or for a
 * directory, the status in its project.conf. Null when there is none (no pill).
 */
export function nodeStatus(node: FSNode): { status: string; heat: Heat } | null {
  let status: string | null = null;
  if (node.type === 'file') {
    status = statusOf(node.content);
  } else {
    const conf = node.children?.find((c) => c.type === 'file' && c.name === 'project.conf');
    status = conf ? statusOf(conf.content) : null;
  }
  return status ? { status, heat: heatOf(status) } : null;
}
