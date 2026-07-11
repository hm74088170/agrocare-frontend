import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [plant, setPlant] = useState("");
  const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const handleSearch = () => {
    if (query.trim() !== "" || plant.trim() !== ""){
      navigate(`/search?plant=${plant}&q=${query}`);
    }
  }
  return (
    <div className='flex flex-col items-center mt-8 w-96 p-6 border-2 border-slate-500 rounded-lg'>
      <input type="text" placeholder="Plant's name..." 
        value={plant} onChange={(e) => setPlant(e.target.value)} 
        className="w-80 mt-2 p-2 text-sm text-slate-700 border-2 border-slate-400 rounded-lg"
      />
      <input type="text" placeholder='Enter symptoms (yellow leaves, spots...)' 
        value={query} onChange={(e) => setQuery(e.target.value)} 
        className='w-80 mt-2 p-2 text-sm text-slate-700 border-2 border-slate-400 rounded-lg'
      />
      <button
        onClick={handleSearch}
        className='mt-3 bg-red-700 text-white hover:bg-red-900 font-semibold p-1 w-20 rounded-md'
      >
        Search
      </button>
    </div>
  )
}

export default SearchBar
