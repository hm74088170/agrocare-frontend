import {useEffect, useState} from 'react';
import { useLocation, Link } from 'react-router-dom';
import api from "../services/api";

const SearchResult = () => {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);

  const params = new URLSearchParams(useLocation().search);

  const plant = params.get("plant");
  const query = params.get("q");

  useEffect(() => {
    fetchDiseases();
  }, [plant, query]);

  const fetchDiseases = async () => {
    try{
      const response = await api.get("/search",{
        params: {plant,
          q: query,
        },
      });

      setDiseases(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className='p-8'>
      <h1 className='text-3xl font-bold mb-5'>Search Results</h1>

      {diseases.length === 0 ? (
        <h2>No diseases found.</h2>
      ) : (
        diseases.map((disease) => (
          <div key={disease.id} className='border rounded-lg p-5 mb-4 shadow'>
            <h2 className='text-2xl font-bold'>{disease.disease_name}</h2>
            <p>
              <b>Plant:</b> {disease.plant_name}
            </p>
            <p>
              <b>Symptoms:</b> {disease.symptoms}
            </p>

            <Link to={`/disease/${disease.id}`} className="text-blue-600 underline">View Details</Link>
          </div>
        ))
      )}
    </div>
  );
};

export default SearchResult;
