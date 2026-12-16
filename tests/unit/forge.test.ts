import { describe, it, expect } from 'vitest';
import { heatOf, statusOf } from '../../src/lib/heat';
import { nodeStatus } from '../../src/lib/fileStatus';
import { INITIAL_TREE } from '../../src/store/vfs-tree';
import { getNode } from '../../src/lib/vfs';
import { useSystemStore } from '../../src/store/useSystem';
import { FAMILY, HERE, PREV, NEXT } from '../../src/data/family';
import { CHAPTER_LINES, WELCOME_MSG } from '../../src/lib/bootSequence';

describe('heat vocabulary', () => {
  it('maps statuses with the shared regex', () => {
    expect(heatOf('In progress')).toBe('heating');
    expect(heatOf('Under review')).toBe('heating');
    expect(heatOf('Archived')).toBe('cold');
    expect(heatOf('planned')).toBe('cold');
    expect(heatOf('ACTIVE')).toBe('forged');
    expect(heatOf('arXiv preprint')).toBe('forged');
  });

  it('reads a status line within the first 12 lines only', () => {
    expect(statusOf('name: X\nstatus: ACTIVE')).toBe('ACTIVE');
    expect(statusOf('# T\n**Status:** arXiv preprint\n')).toBe('arXiv preprint');
    expect(statusOf('a\n'.repeat(12) + 'status: late')).toBeNull();
    expect(statusOf(undefined)).toBeNull();
  });

  it('gives the papers and projects their real statuses, and none where there is none', () => {
    const papers = getNode(INITIAL_TREE, '/papers')!;
    const by = (n: string) => nodeStatus(papers.children!.find((c) => c.name === n)!);
    expect(by('beni_global_10.md')).toEqual({ status: 'arXiv preprint', heat: 'forged' });
    expect(by('institutional_quality_finance.md')?.status).toBe('Presented, SAEC 2024');
    expect(by('beni_v1.md')).toBeNull();
    const project = getNode(INITIAL_TREE, '/projects/automlbench')!;
    expect(nodeStatus(project)).toEqual({ status: 'ON PYPI', heat: 'forged' });
    expect(by('finfact_bd.md')?.status).toBe('In preparation');
  });
});

describe('Forge OS theme', () => {
  it('keeps green as the default; forge is selectable', () => {
    expect(useSystemStore.getInitialState().theme).toBe('green');
    useSystemStore.getState().setTheme('forge');
    expect(useSystemStore.getState().theme).toBe('forge');
    useSystemStore.getState().setTheme('green');
  });

  it('keeps every stored theme choice through the v1 migration', () => {
    const migrate = useSystemStore.persist.getOptions().migrate!;
    expect((migrate({ theme: 'green' }, 0) as { theme: string }).theme).toBe('green');
    expect((migrate({ theme: 'forge' }, 0) as { theme: string }).theme).toBe('forge');
    expect((migrate({ theme: 'amber' }, 0) as { theme: string }).theme).toBe('amber');
    expect(useSystemStore.persist.getOptions().version).toBe(1);
  });
});

describe('Glyphsmith family story', () => {
  it('is Chapter III between II and IV', () => {
    expect(FAMILY).toHaveLength(7);
    expect(HERE.domain).toBe('ann.iam.bd');
    expect(HERE.numeral).toBe('III');
    expect(PREV?.chapter).toBe(2);
    expect(NEXT.chapter).toBe(4);
  });

  it('prints the chapter and its opening line before the welcome', () => {
    expect(CHAPTER_LINES[0]).toBe('CHAPTER III · THE RESEARCH');
    expect(CHAPTER_LINES[1]).toBe(`${HERE.opening} · glyphsmith.dev`);
    expect(WELCOME_MSG).toBe('System ready. Welcome, Ann.');
  });
});
