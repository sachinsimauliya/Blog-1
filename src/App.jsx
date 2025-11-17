// import React, { Component } from 'react'
import Header from './components/Header'
import Blogs from './components/Blogs'
import Pagination from './components/Pagination'
import { AppContext } from './context/AppContext'
import { useContext, useEffect } from 'react';

const App = () => {

  const {fetchBlogPosts}=useContext(AppContext);

  useEffect( ()=>{
    fetchBlogPosts();
  },[])

  return (
    <div className="w-full h-full">
      <Header/>
      <Blogs/>
      <Pagination/>
    </div>
  )
}

export default App