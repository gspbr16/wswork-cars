import React, { useState } from 'react';
import './CarForm.css';
import { BRANDS, COMBUSTIVEIS, CORES, NUM_PORTAS } from '../utils/constants';

/**
 * CarForm Component
 * 
 * Este componente renderiza um formulário para adicionar novos carros.
 * 
 * @component
 * @param {Object} props
 * @param {Function} props.onSubmit - Função chamada quando um novo carro é adicionado
 * 
 * @example
 * const handleAddCar = (newCar) => {
 *   // Lógica para adicionar o carro
 * };
 * 
 * return (
 *   <CarForm onSubmit={handleAddCar} />
 * );
 */
const CarForm = ({ onSubmit }) => {
  const [formErrors, setFormErrors] = useState({});

  const validateForm = (formData) => {
    const errors = {};
    
    // Validação do ano
    const anoAtual = new Date().getFullYear();
    if (formData.ano < 1900 || formData.ano > anoAtual + 1) {
      errors.ano = `O ano deve estar entre 1900 e ${anoAtual + 1}`;
    }

    // Validação do valor
    if (formData.valor <= 0) {
      errors.valor = 'O valor deve ser maior que zero';
    }

    // Validação do modelo
    if (formData.nome_modelo.length < 2) {
      errors.nome_modelo = 'O modelo deve ter pelo menos 2 caracteres';
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = {
      id: Date.now(),
      timestamp_cadastro: Math.floor(Date.now() / 1000),
      nome_modelo: e.target.modelo.value.toUpperCase(),
      ano: parseInt(e.target.ano.value),
      combustivel: e.target.combustivel.value,
      num_portas: parseInt(e.target.num_portas.value),
      cor: e.target.cor.value,
      valor: parseFloat(e.target.valor.value),
      brand: parseInt(e.target.marca.value)
    };

    const errors = validateForm(formData);

    if (Object.keys(errors).length === 0) {
      onSubmit(formData);
      setFormErrors({});
      e.target.reset();
    } else {
      setFormErrors(errors);
    }
  };

  return (
    <div className="car-form-container">
      <h2>Adicionar Novo Carro</h2>
      <form onSubmit={handleSubmit} className="car-form">
        <div className="form-group">
          <label htmlFor="marca">Marca:</label>
          <select
            id="marca"
            name="marca"
            required
            className="form-input"
          >
            <option value="">Selecione uma marca</option>
            {Object.entries(BRANDS).map(([id, nome]) => (
              <option key={id} value={id}>{nome}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="modelo">Modelo:</label>
          <input
            id="modelo"
            name="modelo"
            placeholder="Ex: COROLLA"
            required
            className="form-input"
          />
          {formErrors.nome_modelo && (
            <span className="error-message">{formErrors.nome_modelo}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="ano">Ano:</label>
          <input
            id="ano"
            name="ano"
            placeholder="Ex: 2023"
            type="number"
            min="1900"
            max={new Date().getFullYear() + 1}
            required
            className="form-input"
          />
          {formErrors.ano && (
            <span className="error-message">{formErrors.ano}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="combustivel">Combustível:</label>
          <select
            id="combustivel"
            name="combustivel"
            required
            className="form-input"
          >
            <option value="">Selecione o combustível</option>
            {COMBUSTIVEIS.map(combustivel => (
              <option key={combustivel} value={combustivel}>{combustivel}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="num_portas">Número de Portas:</label>
          <select
            id="num_portas"
            name="num_portas"
            required
            className="form-input"
          >
            <option value="">Selecione o número de portas</option>
            {NUM_PORTAS.map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="cor">Cor:</label>
          <select
            id="cor"
            name="cor"
            required
            className="form-input"
          >
            <option value="">Selecione a cor</option>
            {CORES.map(cor => (
              <option key={cor} value={cor}>{cor}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="valor">Valor:</label>
          <input
            id="valor"
            name="valor"
            type="number"
            step="0.01"
            min="0"
            placeholder="Ex: 50000"
            required
            className="form-input"
          />
          {formErrors.valor && (
            <span className="error-message">{formErrors.valor}</span>
          )}
        </div>

        <button type="submit" className="submit-button">
          Adicionar Carro
        </button>
      </form>
    </div>
  );
};

export default CarForm;
