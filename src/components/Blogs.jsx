import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner'

const Blogs = () => {
    const {posts,loading} = useContext(AppContext);    //3 - consuming . here consuming loading data from AppContext context
  return (
    <div className= "w-[11/12] max-w-[570px] flex flex-col gap-y-7 justify-center items-center mx-auto py-20 ">
        {
            loading ? 
            (<Spinner/>) : 
            (
                posts.length === 0 ?
                (
                    <div>
                        <p>No post found</p>
                    </div>
                ) : 
                (posts.map( (post) => {
                    return (
                        <div key={post.id} className="text-xs">
                            <p className="font-bold text-sm">{post.title}</p>
                            <p>
                                By <span className="italic">{post.author}</span> on <span className="underline font-bold">{post.category}</span>
                            </p>
                            <p>Posted on {post.date}</p>
                            <p className="mt-[10px]">{post.content}</p>
                            <div className="flex gap-2">
                                {post.tags.map( (tag,index)=>{
                                    return <span key={index}className="text-blue-800 font-bold underline text-[11px]">#{tag}</span>
                                })}
                            </div>   
                        </div>
                    )
                } ))
            )
        }
    </div>
  )
}

export default Blogs