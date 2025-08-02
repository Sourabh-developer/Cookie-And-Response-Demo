import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResponseTester = () => {
  const [responseCode, setResponseCode] = useState('');
  const [responseData, setResponseData] = useState(null);
  
  const testResponse = async (code) => {
    try {
      const response = await axios.get(
        'http://localhost:5000/response-demo',
        {
          params: { code },
          withCredentials: true
        }
      );
      
      setResponseData({
        status: response.status,
        data: response.data
      });
      toast.success(`Received ${response.status} response`);
    } catch (error) {
      if (error.response) {
        setResponseData({
          status: error.response.status,
          data: error.response.data
        });
        toast.warning(`Received ${error.response.status} response`);
      } else {
        toast.error('Network error');
      }
    }
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Response Tester</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {['200', '201', '400', '404', '500'].map((code) => (
          <button
            key={code}
            onClick={() => testResponse(code)}
            className={`p-3 rounded ${
              code.startsWith('2') 
                ? 'bg-green-500 hover:bg-green-600' 
                : code.startsWith('4') 
                  ? 'bg-yellow-500 hover:bg-yellow-600'
                  : 'bg-red-500 hover:bg-red-600'
            } text-white`}
          >
            Test {code}
          </button>
        ))}
      </div>
      
      {responseData && (
        <div>
          <h3 className="font-medium mb-2">Response Details:</h3>
          <div className="mb-2">
            <span className="font-semibold">Status Code:</span> 
            <span className={`ml-2 px-2 py-1 rounded ${
              responseData.status >= 200 && responseData.status < 300 
                ? 'bg-green-100 text-green-800'
                : responseData.status >= 400 && responseData.status < 500 
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
            }`}>
              {responseData.status}
            </span>
          </div>
          
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
            {JSON.stringify(responseData.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ResponseTester;