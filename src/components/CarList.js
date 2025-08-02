import React from 'react';
import './CarList.css';
import { BRANDS } from '../utils/constants';

/**
 * CarList Component
 * 
 * Este componente renderiza uma lista de carros agrupados por marca.
 * 
 * @component
 * @param {Object} props
 * @param {Array} props.cars - Array de objetos carro com as propriedades:
 * id, nome_modelo, ano, cor, valor, combustivel, num_portas, brand
 * 
 * @example
 * const cars = {
 *   cars: [
 *     { id: 1, nome_modelo: "COROLLA", ano: 2022, brand: 1, valor: 120000 }
 *   ]
 * };
 * 
 * return (
 *   <CarList cars={cars} />
 * );
 */
const CarList = ({ cars }) => {
  const carrosPorMarca = {};
  
  // Verifica se cars é um objeto com a propriedade cars
  const carrosArray = Array.isArray(cars) ? cars : (cars?.cars || []);
  
  carrosArray.forEach(carro => {
    const marcaNome = BRANDS[carro.brand] || `Marca ${carro.brand}`;
    if (!carrosPorMarca[marcaNome]) {
      carrosPorMarca[marcaNome] = [];
    }
    carrosPorMarca[marcaNome].push(carro);
  });

  const formatarValor = (valor) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  return (
    <div className="car-list">
      {Object.keys(carrosPorMarca).map(marca => (
        <div key={marca} className="brand-section">
          <h2 className="brand-title">{marca}</h2>
          <ul className="car-items">
            {carrosPorMarca[marca].map(carro => (
              <li key={carro.id} className="car-item">
                <div className="car-info">
                  <span className="car-model">{carro.nome_modelo}</span>
                  <span className="car-details">
                    {carro.ano} - {carro.combustivel} - {carro.cor}
                  </span>
                </div>
                <div className="car-price">
                  {formatarValor(carro.valor)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default CarList;
