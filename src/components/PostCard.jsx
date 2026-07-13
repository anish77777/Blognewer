import React from 'react'
import appwriteService from '../appwrite/config'
import { Link } from 'react-router-dom'

const PostCard = ({ $id, title, featuredImage }) => {
    return (
        <Link to={`/post/${$id}`} className='block h-full group'>
            <article className='h-full overflow-hidden rounded-lg bg-gray-100 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg'>
                <div className='aspect-[16/10] w-full overflow-hidden bg-gray-200'>
                    {featuredImage ? (
                        <img
                            src={appwriteService.getFilePreview(featuredImage)}
                            alt={title}
                            className='h-full w-full object-cover transition duration-200 group-hover:scale-105'
                        />
                    ) : (
                        <div className='flex h-full w-full items-center justify-center text-sm font-medium text-gray-500'>
                            No image
                        </div>
                    )}
                </div>
                <div className='p-4'>
                    <h2 className='line-clamp-2 text-lg font-bold leading-snug text-gray-950'>{title}</h2>
                </div>
            </article>
        </Link>
    )
}

export default PostCard
