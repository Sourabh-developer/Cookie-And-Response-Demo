import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CookieManager = () => {
  const [cookieName, setCookieName] = useState('');
  const [cookieValue, setCookieValue] = useState('');
  const [cookies, setCookies] = useState({});
  
  const handleSetCookie = async () => {
    try {
      await axios.post(
        'http://localhost:5000/set-cookie', 
        { name: cookieName, value: cookieValue },
        { withCredentials: true }
      );
      toast.success('Cookie set successfully!');
      setCookieName('');
      setCookieValue('');
    } catch (error) {
      toast.error(`Error: ${error.response?.data?.error || 'Server error'}`);
    }
  };
  
  const handleGetCookies = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/get-cookies', 
        { withCredentials: true }
      );
      setCookies(response.data);
      toast.info('Cookies retrieved');
    } catch (error) {
      toast.error(`Error: ${error.response?.data?.error || 'Server error'}`);
    }
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Cookie Manager</h2>
      
      <div className="mb-4">
        <label className="block mb-2">Cookie Name</label>
        <input
          type="text"
          value={cookieName}
          onChange={(e) => setCookieName(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Enter cookie name"
        />
      </div>
      
      <div className="mb-4">
        <label className="block mb-2">Cookie Value</label>
        <input
          type="text"
          value={cookieValue}
          onChange={(e) => setCookieValue(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Enter cookie value"
        />
      </div>
      
      <div className="flex space-x-3">
        <button
          onClick={handleSetCookie}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Set Cookie
        </button>
        
        <button
          onClick={handleGetCookies}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Get Cookies
        </button>
      </div>
      
      {Object.keys(cookies).length > 0 && (
        <div className="mt-6">
          <h3 className="font-medium mb-2">Current Cookies:</h3>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
            {JSON.stringify(cookies, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default CookieManager;