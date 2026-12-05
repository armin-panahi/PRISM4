import { it, expect } from 'vitest'
import { filterProjectsByMembers, filterProjectsByTags } from '../search-projects'

const project1 = {
  memberIds: ['sam', 'armin', 'arman', 'amirhossein'],
  tags: ['React', 'TypeScript', 'UI/UX'],
}
const project2 = { memberIds: ['sam', 'armin'], tags: ['TypeScript'] }
const project3 = { memberIds: ['amirhossein', 'arman'], tags: ['Docker', 'UI/UX', 'TypeScript'] }
const projects = [project1, project2, project3]

// Member ID filtering tests
it('should return only projects that have the specified member IDs', () => {
  const filtered = filterProjectsByMembers(projects, 'sam')
  expect(filtered).toEqual([project1, project2])
})

it('should return an empty array if no projects have the specified member IDs', () => {
  const filtered = filterProjectsByMembers(projects, 'nonexistent')
  expect(filtered).toEqual([])
})

it('should return all projects if the specified member ID is empty', () => {
  const filtered = filterProjectsByMembers(projects, '')
  expect(filtered).toEqual(projects)
})

// Tag filtering tests
it('should return projects that have any of the specified tags', () => {
  const filtered = filterProjectsByTags(projects, ['Docker', 'React'])
  expect(filtered).toEqual([project1, project3])
})

it('should be case-insensitive when filtering by tags', () => {
  const filtered = filterProjectsByTags(projects, ['react'])
  expect(filtered).toEqual([project1])
})

it('should return an empty array if no projects have the specified tags', () => {
  const filtered = filterProjectsByTags(projects, ['nonexistent'])
  expect(filtered).toEqual([])
})

it('should return all projects if the specified tags list is empty', () => {
  const filtered = filterProjectsByTags(projects, [])
  expect(filtered).toEqual(projects)
})
