
const { test, before, beforeEach, after, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const config = require('../utils/config')
const Blog = require('../models/blog')

const api = supertest(app)

before(async () => {
  await mongoose.connect(config.MONGODB_URI)
})

after(async () => {
  await mongoose.connection.close()
})

describe('when there is initially one blog saved', () => {
  beforeEach(async () => {
    await Blog.deleteMany({})

    const blog = new Blog({
      title: 'Test blog',
      author: 'Test author',
      url: 'https://test.com',
      likes: 5
    })

    await blog.save()
  })

  describe('GET /api/blogs', () => {
    test('blogs are returned as json', async () => {
      const response = await api.get('/api/blogs')

      assert.strictEqual(response.headers['content-type'], 'application/json; charset=utf-8')
      assert.strictEqual(response.body.length, 1)
      assert.ok(response.body[0].id)
      assert.strictEqual(response.body[0]._id, undefined)
    })
  })

  describe('POST /api/blogs', () => {
    test('a new blog can be created', async () => {
      const newBlog = {
        title: 'Testing with SuperTest',
        author: 'Moses',
        url: 'https://example.com',
        likes: 10
      }

      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogsAtEnd = await Blog.find({})
      assert.strictEqual(blogsAtEnd.length, 2)
    })

    test('likes default to zero if missing', async () => {
      const newBlog = {
        title: 'Blog without likes',
        author: 'Moses',
        url: 'https://example.com'
      }

      const response = await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)

      assert.strictEqual(response.body.likes, 0)
    })

    test('blog without title is not saved', async () => {
      const newBlog = {
        author: 'Moses',
        url: 'https://example.com',
        likes: 5
      }

      await api.post('/api/blogs').send(newBlog).expect(400)
    })

    test('blog without url is not saved', async () => {
      const newBlog = {
        title: 'Missing URL',
        author: 'Moses',
        likes: 5
      }

      await api.post('/api/blogs').send(newBlog).expect(400)
    })
  })
    describe('DELETE /api/blogs/:id', () => {
    test('succeeds with status code 204 if id is valid', async () => {
      const blogsAtStart = await Blog.find({})
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .expect(204)

      const blogsAtEnd = await Blog.find({})
      assert.strictEqual(blogsAtEnd.length, 0)
    })

    test('fails with status code 400 if id is invalid', async () => {
      const invalidId = 'not-a-valid-id'

      await api
        .delete(`/api/blogs/${invalidId}`)
        .expect(400)
    })
  })

  describe('PUT /api/blogs/:id', () => {
    test('succeeds with status code 200 if blog exists', async () => {
      const blogsAtStart = await Blog.find({})
      const blogToUpdate = blogsAtStart[0]

      const updatedBlog = {
        ...blogToUpdate.toJSON(),
        likes: 12
      }

      const response = await api
        .put(`/api/blogs/${blogToUpdate.id}`)
        .send(updatedBlog)
        .expect(200)

      assert.strictEqual(response.body.likes, 12)
    })
  })
})
