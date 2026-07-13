import React, { useState } from 'react'
import {Container, Button} from '../components'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import appwriteService from '../appwrite/config'
import { useNavigate, useParams } from 'react-router-dom'
import parse from 'html-react-parser'

const Post = () => {
  const navigate = useNavigate()
  const {slug} = useParams()
  const [post, setPost] = useState(null)
  const userData = useSelector((state) => state.auth.userData)

  const isAuthor = post && userData ? post.userId === userData.$id : false

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) {
          setPost(post)
        }
        else {
          navigate("/")
        }
      })
    }
  }, [slug, navigate])

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        navigate("/")
      }
    })
  }

  const handleEdit = () => {
    navigate(`/edit-post/${post.$id}`)
  }

  return post? (
    <div className='py-10'>
        <Container>
            <article className='mx-auto max-w-5xl'>
                <div className='relative mb-8 overflow-hidden rounded-lg bg-gray-100 shadow-lg'>
                    {post.featuredImage && (
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className='h-[260px] w-full object-cover sm:h-[360px] lg:h-[460px]'
                        />
                    )}
                    {isAuthor && (
                        <div className='absolute right-4 top-4 flex gap-3'>
                            <Button
                                className='shadow-md'
                                onClick={handleEdit}
                            >Edit</Button>
                            <Button
                                bgColor='bg-red-600'
                                className='shadow-md'
                                onClick={deletePost}
                            >Delete</Button>
                        </div>
                    )}
                </div>
                <div className='text-white'>
                    <h1 className='mb-5 text-3xl font-bold leading-tight sm:text-4xl'>{post.title}</h1>
                    <div className='prose prose-invert max-w-none text-white/90'>
                        {parse(post.content || "")}
                    </div>
                </div>
            </article>
        </Container>
    </div>
  ):null
}

export default Post
