import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import inventoryTable from './components/InventoryTable'

import './App.css'
import InventoryTable from './components/InventoryTable'
/*
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
*/
function App() {
  const inventory=[
    {name: "אפוד קרמי", quantity: 12, location: "רספיה", status: "תקין"},
    {name: "קסדה טקטית", quantity: 2, location: "רספיה", status: "תקין"},
    {name: "אפוד רגיל", quantity: 6, location: "רספיה", status: "תקין"}
  ];
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">טבלת מלאי</h2>


      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden">
        <thead className="bg-gray-100">
          <tr className="text-right text-gray-700 font-semibold">
            <th className="py-2 px-4 border-b">שם הפריט</th>
            <th className="py-2 px-4 border-b">כמות</th>
            <th className="py-2 px-4 border-b">מיקום</th>
            <th className="py-2 px-4 border-b">סטטוס</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item,index)=> (
            <tr key={index} className={`text-right ${ index % 2 === 0 ? "bg-white" : "bg-gray-50"
            } hover:bg-blue-50 transition-colors`}>
              <td className="py-2 px-4 border-b">{item.name}</td>
              <td className="py-2 px-4 border-b">{item.quantity}</td>
              <td className="py-2 px-4 border-b">{item.location}</td>
              <td className={`py-2 px-4 border-b ${item.status === "תקין" ? "text-green-600" : "text-red-600"                
              }`}
              >
              {item.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App
