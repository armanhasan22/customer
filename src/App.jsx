import React from 'react';
import './index.css';
import Nav from './Nav';
import Content from './Content';
import Footer from './Footer'
  import { ToastContainer, toast } from 'react-toastify';
function App() {
  return (
   <div className="mt-4 max-w-[1600px] mx-auto ">
    <div className='px-4 sm:px-6'>
    <Nav />
      <div className='flex justify-center'>
          <Content />
      </div>
    </div>
      
      <Footer></Footer>
     <ToastContainer></ToastContainer>
    </div>
  );
}

export default App;