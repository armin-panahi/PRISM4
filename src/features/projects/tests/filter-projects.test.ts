import { it, expect } from 'vitest'
import { filterProjectsByMember, filterProjectsByTags, filterProjects } from '../projects-filters'

const project1 = {
  memberIds: ['sam', 'armin', 'arman', 'amirhossein'],
  tags: ['React', 'TypeScript', 'UI/UX'],
}
const project2 = { memberIds: ['sam', 'armin'], tags: ['TypeScript'] }
const project3 = { memberIds: ['amirhossein', 'arman'], tags: ['Docker', 'UI/UX', 'TypeScript'] }
const projects = [project1, project2, project3]

// Member ID filtering tests
it('should return only projects that have the specified member IDs', () => {
  const filtered = filterProjectsByMember(projects, 'sam')
  expect(filtered).toEqual([project1, project2])
})

it('should return an empty array if no projects have the specified member IDs', () => {
  const filtered = filterProjectsByMember(projects, 'nonexistent')
  expect(filtered).toEqual([])
})

it('should return all projects if the specified member ID is empty', () => {
  const filtered = filterProjectsByMember(projects, '')
  expect(filtered).toEqual(projects)
})

// Tag filtering tests
it('should return only projects that have all of the specified tags', () => {
  expect(filterProjectsByTags(projects, ['TypeScript', 'UI/UX'])).toEqual([project1, project3])
  expect(filterProjectsByTags(projects, ['Docker', 'React'])).toEqual([])
  expect(filterProjectsByTags(projects, ['React', 'unknown'])).toEqual([])
})

it('should be case-insensitive when filtering by tags', () => {
  const filtered = filterProjectsByTags(projects, [' react ', 'TYPESCRIPT'])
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

// Combination of member ID and tag filtering tests
it('should return projects with the selected member id and all selected tags', () => {
  expect(filterProjects(projects, 'sam', ['typescript', 'ui/ux'])).toEqual([project1])
  expect(filterProjects(projects, 'sam', ['docker', 'typescript'])).toEqual([])
})
