
# AppTempo 

Aplicação web desenvolvida em React e TypeScript para consulta e visualização de informações meteorológicas. O projeto utiliza WebSocket para receber atualizações climáticas em tempo real.

## Funcionalidades

- Login de usuário
- Dashboard climático
- Atualização do clima em tempo real via WebSocket
- Histórico de cidades pesquisadas
- Página de detalhes do clima
- Configurações do usuário
- Tema claro e escuro
- Rotas protegidas
- Persistência de dados com LocalStorage
- Testes unitários com Vitest

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- React Router DOM
- WebSocket
- Context API
- React Icons
- Vitest
- Testing Library

## Estrutura do projeto

```text
AppTempo/
├── server/
│   └── server.js
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── types/
│   └── utils/
├── package.json
└── README.md
```

## Como executar o projeto

Para executar a aplicação corretamente, é necessário iniciar o frontend e o servidor WebSocket. Cada um deve ser executado em um terminal separado.

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
```

### 2. Entrar na pasta do projeto

```bash
cd AppTempo
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o servidor WebSocket

Abra um segundo terminal na pasta raiz do projeto.

Entre na pasta `server`:

```bash
cd server
```

Execute o servidor WebSocket:

```bash
node server.js
```

Mantenha esse terminal aberto enquanto estiver utilizando a aplicação.

### 5. Iniciar o frontend

No primeiro terminal, ainda na pasta raiz do projeto, execute:

```bash
npm run dev
```

### 6. Acessar a aplicação

Abra o navegador no endereço:

```text
http://localhost:5173
```

**Importante:** o servidor WebSocket e o frontend precisam estar em execução ao mesmo tempo para que as atualizações climáticas em tempo real funcionem corretamente.

## Como executar os testes

Para executar os testes unitários, utilize:

```bash
npm run test
```

## Testes implementados

Os testes verificam a renderização dos seguintes componentes e páginas:

- Header
- Footer
- Botão Entrar
- Botão Remover
- Dashboard

## Rotas protegidas

A aplicação utiliza Context API para gerenciar a autenticação e proteger o acesso às páginas.

Rotas protegidas:

- `/dashboard`
- `/list`
- `/detail`
- `/settings`

O acesso a essas páginas depende do estado de autenticação do usuário.

## Tema claro e escuro

O usuário pode alternar entre os temas claro e escuro na página Settings.

A preferência selecionada é armazenada no LocalStorage, permitindo que o tema seja mantido ao acessar a aplicação novamente.

## Comunicação via WebSocket

O AppTempo utiliza WebSocket para receber atualizações climáticas em tempo real.

O servidor responsável pela comunicação está localizado na pasta `server` e deve ser iniciado separadamente do frontend.

Para iniciar o servidor:

```bash
cd server
node server.js
```

Com o servidor ativo, o frontend pode estabelecer a conexão WebSocket e receber as atualizações disponibilizadas.

## Desenvolvido por

Gabriela Lima
