const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('when list has multiple blogs, returns the sum of likes', () => {
    const blogs = [
      { likes: 5 },
      { likes: 10 },
      { likes: 7 }
    ]

    assert.strictEqual(listHelper.totalLikes(blogs), 22)
  })

  test('when list is empty, returns zero', () => {
    assert.strictEqual(listHelper.totalLikes([]), 0)
  })
})

describe('favorite blog', () => {
  const blogs = [
    { title: 'Blog A', author: 'John', likes: 5 },
    { title: 'Blog B', author: 'Mary', likes: 20 },
    { title: 'Blog C', author: 'Peter', likes: 12 }
  ]

  test('returns the blog with the most likes', () => {
    const result = listHelper.favoriteBlog(blogs)

    assert.deepStrictEqual(result, blogs[1])
  })
})
describe('most blogs', () => {
  const blogs = [
    { title: 'Blog A', author: 'Robert C. Martin', likes: 5 },
    { title: 'Blog B', author: 'Edsger W. Dijkstra', likes: 10 },
    { title: 'Blog C', author: 'Robert C. Martin', likes: 7 },
    { title: 'Blog D', author: 'Robert C. Martin', likes: 12 },
    { title: 'Blog E', author: 'Martin Fowler', likes: 8 }
  ]

  test('returns the author with the most blogs', () => {
    const result = listHelper.mostBlogs(blogs)

    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      blogs: 3
    })
  })
})
describe('most likes', () => {
  const blogs = [
    { title: 'Blog A', author: 'Robert C. Martin', likes: 5 },
    { title: 'Blog B', author: 'Edsger W. Dijkstra', likes: 10 },
    { title: 'Blog C', author: 'Robert C. Martin', likes: 7 },
    { title: 'Blog D', author: 'Edsger W. Dijkstra', likes: 15 },
    { title: 'Blog E', author: 'Martin Fowler', likes: 8 }
  ]

  test('returns the author with the most total likes', () => {
    const result = listHelper.mostLikes(blogs)

    assert.deepStrictEqual(result, {
      author: 'Edsger W. Dijkstra',
      likes: 25
    })
  })
})