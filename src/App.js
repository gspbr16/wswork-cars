import React, { useState, useEffect } from "react";
import CarList from './components/CarList';
import CarForm from './components/CarForm';
import './App.css';

function App() {
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/cars_by_brand.json')
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error('Falha ao carregar os dados');
        }
        return resposta.text(); // Primeiro pegamos como texto
      })
      .then(text => {
        // Corrige o JSON malformado
        const correctedText = text.replace(/"num_portas" : (\d+)(?!\s*,|\s*})/g, '"num_portas": $1,');
        try {
          const dados = JSON.parse(correctedText);
          setCarros(dados.cars || []);
          setLoading(false);
        } catch (parseError) {
          console.error('Erro ao fazer parse do JSON:', parseError);
          setError('Erro ao processar dados da API');
          setLoading(false);
        }
      })
      .catch(erro => {
        console.error('Erro na requisição:', erro);
        setError(erro.message);
        setLoading(false);
      });
  }, []);

  const handleAddCar = (novoCarro) => {
    setCarros([...carros, novoCarro]);
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  if (error) {
    return <div className="error">Erro: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Gerenciamento de Carros</h1>
      <CarForm onSubmit={handleAddCar} />
      <CarList cars={carros} />
    </div>
  );
}



export default App;