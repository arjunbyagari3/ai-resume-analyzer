
import { useEffect, useState } from 'react'
import { API } from './services/api'



function App() {
  
  const [file,setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading ] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory ] =useState([]);


  const handleUpload  = async() =>{


    if(!file){
      setError("Please select a file");
      return;
    }

    try{
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("resume",file)

      const res = await API.post("/api/resume/upload",formData, {
        headers:{
          "Content-Type":"multipart/form-data"
        }
      });
      setAnalysis(res.data.analysis);

      // refresh history after upload 

      fetchHistory()

    }catch(err){
      setError("Something went wrong");
      console.error(err);
    }finally{
      setLoading(false)
    }
    console.log(file);
    
  };

  const fetchHistory = async () =>{
    try{
      const res = await API.get("/api/resume/history");
      setHistory(res.data.resumes);
      
    }catch(err){
      console.error("History fetch faile",err)
    }
  }

  useEffect(()=>{
    fetchHistory();
  },[]);




  return (

    <div className="min-h-screen bg-gray-100 p-10 ">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-4 text-center">
          AI Resume Analyzer 🚀
        </h1>

        {/* File Input  */}

        <h3 className='font-bold my-5 '>Upload your Resume in PDF format </h3>

        <input 
        type="file" 
        className='mb-4' 
        onChange={(e)=>{setFile(e.target.files[0])}}
        />

        {/* Button  */}

        <button
        onClick={handleUpload}
        className='bg-blue-500 text-white px-4 py-2 rounded w-full '

        
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {/* Error */}

        {
          error && (
            <p className=' text-red-500 mt-3 text-center '>{error}</p>
          )
        }

        {/* Result */}

        {
          analysis && (
            <div className="mt-6">

              {/* Score  */}

              <div className="text-center mb-4">
                <h2 className="text-xl font-semibold">Score</h2>
                <p className="text-4xl font-bold text-green-500">
                  {analysis.score}
                </p>
              </div>

              {/* Strengths */}

              <div className="mb-4">
                <h3 className="font-semibold text-green-600">Strengths</h3>
                <ul className="list-disc ml-5">
                  {analysis.strengths.map((item,i)=>(
                    <li key={i}> {item}</li>
                  ))}
                </ul>
              </div>


              {/* Weaknesses */}
              <div className="mb-4">
                <h3 className="font-semibold text-red-600">Weaknesses</h3>
                <ul className="list-disc ml-5">
                  {analysis.weaknesses.map((item,i)=>(
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>


              {/* Suggestions  */}

              <div>

                <h3 className="font-semibold text-blue-600"></h3>
                  <ul className="list-disc ml-5">
                    {analysis.suggestions.map((item,i)=>(
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
              </div>

            </div>
          )
        }


        {/* History Section  */}


        <div className="mt-10">
          <h2 className="text-xl font-bold mb-3">Previous Analysis</h2>

          {history.map((item,index) =>(
            <div key={index} className="border p-3 mb-3 rounded ">
              <p><strong>Score:</strong>{item.score}</p>

              <p><strong>Date:</strong>{" "}{new Date(item.createdAt).toLocaleString()}</p>


            </div>
          ))}
        </div>




      </div>

    </div>

  )
}



export default App;