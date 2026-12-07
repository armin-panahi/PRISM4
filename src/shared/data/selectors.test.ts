import { describe, expect, it } from 'vitest';
import { articlesBase } from './articles';
import { projectsBase } from './projects';
import {
  findArticleById,
  findMemberById,
  findProjectById,
  getArticlesByAuthor,
} from './selectors';
import { teamBase } from './team';

describe('shared entity selectors', () => {
  it('resolves all four verified PRISM4 members by id', () => {
    expect(teamBase).toHaveLength(4);
    expect(findMemberById(teamBase, 'arman-gholamali')?.id).toBe('arman-gholamali');
    expect(findMemberById(teamBase, 'armin-panahi')?.id).toBe('armin-panahi');
    expect(findMemberById(teamBase, 'sam-ghorbani')?.id).toBe('sam-ghorbani');
    expect(findMemberById(teamBase, 'amirhossein-feizi')?.id).toBe('amirhossein-feizi');
    expect(findMemberById(teamBase, 'unknown-member')).toBeUndefined();
    expect(findMemberById(teamBase, undefined)).toBeUndefined();
  });

  it('keeps production projects and articles empty and handles unknown lookups cleanly', () => {
    expect(projectsBase).toEqual([]);
    expect(articlesBase).toEqual([]);
    expect(findProjectById(projectsBase, 'unknown-project')).toBeUndefined();
    expect(findArticleById(articlesBase, 'unknown-article')).toBeUndefined();
    expect(getArticlesByAuthor(articlesBase, 'arman-gholamali')).toEqual([]);
  });
});
