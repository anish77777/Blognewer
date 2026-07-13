import React from 'react'
import { Container, PostForm } from '../components'
import { useSelector } from 'react-redux'
import { useState } from 'react'
import { useEffect } from 'react'
import appwriteService from '../appwrite/config'
import { useParams, useNavigate } from 'react-router-dom'

const EditPost = () => {
    const { slug } = useParams()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)

    useEffect(() => {
        if(slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPost(post)
                }
                else{
                    navigate("/")
                }
            })
        }
    }, [slug,navigate])


  return post && (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  )
}

export default EditPost