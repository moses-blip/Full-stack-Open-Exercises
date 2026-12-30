const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => {
    return sum + blog.likes
  }, 0)
}
const favoriteBlog = (blogs) => {
    return blogs.reduce((favorite, blog) => {
     return blog.likes > favorite.likes ? blog : favorite
    })
}
const mostBlogs = (blogs) => {
const authorCounts = {}
blogs.forEach((blog) => {
  authorCounts[blog.author] = (authorCounts[blog.author] || 0) + 1
})
const most = Object.entries(authorCounts).reduce((a, b) => {
  return a[1] > b[1] ? a : b
})
return {
  author: most[0],
  blogs: most[1]
}
}
const mostLikes = (blogs) => {
    const authorLikes = {}

blogs.forEach((blog) => {
  authorLikes[blog.author] = (authorLikes[blog.author] || 0) + blog.likes
})
const most = Object.entries(authorLikes).reduce((a, b) => {
  return a[1] > b[1] ? a : b
})
return {
  author: most[0],
  likes: most[1]
}
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}