import appwriteService from '../appwrite/config'
import { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'

const HomePage = () => {

  const [posts, setPosts] = useState([])
  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents)
      }
    })
  }, [])

  if (posts.length === 0) {
    return (
      <div className='w-full py-12 text-center'>
        <Container>
          <h1 className='text-2xl font-bold text-white'>No posts found</h1>
        </Container>
      </div>
    )
  }

  return (
    <div className='w-full py-10'>
      <Container>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {posts.map((post) => (
            <PostCard key={post.$id} {...post} />
          ))}
        </div>
      </Container>
    </div>
  )
}

export default HomePage
