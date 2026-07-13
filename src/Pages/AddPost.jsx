import React from 'react'
import {Container, PostForm } from '../components'
import { useDispatch } from 'react-redux'

const AddPost = () => {

  const [title, setTitle] = React.useState('')
  const [content, setContent] = React.useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(addPost({title, content}))
    setTitle('')
    setContent('')
  }

  return (
    <div className='py-8'>
        <Container>
            <PostForm />
        </Container>
    </div>
  )
}

export default AddPost