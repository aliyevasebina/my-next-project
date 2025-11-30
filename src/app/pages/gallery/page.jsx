import React from 'react'
 import "./gallery.css";
import "../menu/menu.css";
import GalleryPage from '@/Components/imageGallery/page';

 

const page = () => {
  return (
    <>
         <div className="page-heading">
        <h1>Gallery</h1>
      </div>

      <GalleryPage/>
        </>
    );
}










 
export default page