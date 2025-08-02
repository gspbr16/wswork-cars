# WS Work - Sistema de Gerenciamento de Carros

Sistema web desenvolvido em React que permite visualizar e gerenciar um catálogo de veículos. Oferece listagem de carros agrupados por marca, formulário de cadastro com validações e interface responsiva. Desenvolvido com foco em usabilidade e manutenibilidade do código.

## 🚀 Funcionalidades

- Listagem de carros agrupados por marca
- Formulário para adicionar novos carros
- Visualização detalhada com informações como modelo, ano, cor e valor
- Validação de dados no formulário

## 📦 Componentes Principais

### CarList

O componente `CarList` é responsável por exibir a lista de carros agrupados por marca.

```jsx
<CarList cars={carros} />
```

#### Props
- `cars`: Array de objetos carro com as seguintes propriedades:
  ```typescript
  {
    id: number;
    nome_modelo: string;
    ano: number;
    combustivel: string;
    num_portas: number;
    cor: string;
    valor: number;
    brand: number;
  }
  ```

#### Características
- Agrupa automaticamente os carros por marca
- Exibe informações detalhadas de cada carro
- Layout responsivo com cards estilizados
- Formatação automática de valores monetários

### CarForm

O componente `CarForm` fornece um formulário para adicionar novos carros ao sistema.

```jsx
<CarForm onSubmit={handleAddCar} />
```

#### Props
- `onSubmit`: Função callback que recebe os dados do novo carro

#### Campos do Formulário
- Marca (select)
- Modelo (input text)
- Ano (input number)
- Combustível (select)
- Número de Portas (select)
- Cor (select)
- Valor (input number)

#### Validações
- Ano entre 1900 e ano atual + 1
- Valor maior que zero
- Modelo com mínimo de 2 caracteres
- Todos os campos são obrigatórios

## 🛠️ Tecnologias Utilizadas

- React
- CSS Modules
- JavaScript ES6+

## Scripts Disponíveis

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

## 📝 Estrutura do Projeto

```
src/
  ├── components/
  │   ├── CarList/
  │   │   ├── CarList.js
  │   │   └── CarList.css
  │   └── CarForm/
  │       ├── CarForm.js
  │       └── CarForm.css
  ├── utils/
  │   └── constants.js
  ├── App.js
  └── App.css
```

## ✨ Melhorias Futuras

- [ ] Implementar filtros de busca
- [ ] Adicionar edição de carros
- [ ] Implementar remoção de carros
- [ ] Adicionar testes automatizados
- [ ] Implementar persistência local

## 📄 Licença

Este projeto está sob a licença MIT.
