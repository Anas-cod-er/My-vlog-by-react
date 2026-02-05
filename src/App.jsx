import { useState } from 'react'
import './App.css'
import Navbar from './assets/component/navbar/navbar'
import Blogs from './assets/component/blogs/Blogs'

function App() {
  const [bookmaked, setBookmarked] = useState([]);
  const [readingCount,setReadingCount] = useState(0);

  const handleBookMark = (blog) =>{
    setBookmarked([...bookmaked, blog]);
  }

  const handleMarkAsRead = (time,id) =>{
    setReadingCount(readingCount+time)
    handleRemoveFromBookmark(id)
  }

  const handleRemoveFromBookmark = (id) =>{
    const reamainingBookMark = bookmaked.filter((mark) => mark.id != id);
    setBookmarked(reamainingBookMark) 
  }

  return (
    <>
    <Navbar></Navbar>


    <div className="main_container flex text-center">
      <div className="left-container w-[70%] ">
        

        <Blogs handleBookMark ={handleBookMark} handleMarkAsRead ={handleMarkAsRead} ></Blogs>
      </div>
      <div className="right_container w-[30%] ">
        <h1>Reading time: {readingCount}</h1>
        <h1>Bookmarked: {bookmaked.length}</h1>
        {
          bookmaked.map((marked) => <p key={marked.id} className='bg-red-400 p-2 shadow m-2'>{marked.title}</p>)
        }
      </div>
    </div>
    </>
  )
}

export default App
