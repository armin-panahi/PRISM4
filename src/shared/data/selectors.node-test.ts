import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findArticleById,
  findMemberById,
  findProjectById,
  getArticlesByAuthor,
} from './selectors';

const sampleMembers = [{ id: 'arman-gholamali' }, { id: 'armin-panahi' }];
const sampleProjects = [{ id: 'p-1' }];
const sampleArticles = [{ id: 'a-1', authorId: 'arman-gholamali' }];

test('findMemberById returns matching member or undefined', () => {
  assert.equal(findMemberById(sampleMembers, 'arman-gholamali')?.id, 'arman-gholamali');
  assert.equal(findMemberById(sampleMembers, 'missing'), undefined);
  assert.equal(findMemberById(sampleMembers, undefined), undefined);
});

test('findProjectById and findArticleById handle found and empty cases', () => {
  assert.equal(findProjectById(sampleProjects, 'p-1')?.id, 'p-1');
  assert.equal(findProjectById([], 'p-1'), undefined);
  assert.equal(findArticleById(sampleArticles, 'a-1')?.id, 'a-1');
  assert.equal(findArticleById([], 'a-1'), undefined);
});

test('getArticlesByAuthor filters by stable authorId', () => {
  assert.equal(getArticlesByAuthor(sampleArticles, 'arman-gholamali').length, 1);
  assert.equal(getArticlesByAuthor(sampleArticles, 'armin-panahi').length, 0);
});
