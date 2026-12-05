import { expect, it } from 'vitest'
import { searchProjects } from '../projects-filters'

it('should return only projects whose title contains the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'Sam')
  expect(res).toEqual([supermarket])
})

it('should return only projects whose summary contains the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'bootcamp')
  expect(res).toEqual([supermarket])
})

it('should return all projects if the search query is empty', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], '')
  expect(res).toEqual([supermarket, shop])
})

it('should be case-insensitive when searching', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  expect(searchProjects([supermarket, shop], 'sam')).toEqual([supermarket])
  expect(searchProjects([supermarket, shop], 'BOOTCAMP')).toEqual([supermarket])
})

it('should return an empty array if no projects match the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'nonexistent')
  expect(res).toEqual([])
})
