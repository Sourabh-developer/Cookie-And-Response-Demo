import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CookieManager from '../../frontend/src/Components/CookieManager';
import ResponseTester from '../../frontend/src/Components/ResponseTester';

function App() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Cookie & Response Demo</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <CookieManager />
        <ResponseTester />
      </div>
      
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;