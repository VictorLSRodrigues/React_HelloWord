import './App.css'

function App() {
  const estado = "Santa Catarina";
  const cidades = ["Floripa", "S.José", "Palhoça"];

  return (
    <>
     <h2>Cidades de {estado}</h2>
     <ul>
      {cidades.map((value,index)=>(<li key={index}>{value}</li>))}
     </ul>
    </>
  )
}

export default App;
