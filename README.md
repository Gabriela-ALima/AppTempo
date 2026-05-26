#  AppTempo

Aplicação web desenvolvida em React + TypeScript para visualização de clima em tempo real utilizando WebSocket e consumo de APIs meteorológicas.

---

#  Funcionalidades

- Login de usuário
- Dashboard climático
- Clima em tempo real via WebSocket
- Histórico de cidades pesquisadas
- Página de detalhes do clima
- Configurações do usuário
- Tema claro/escuro
- Rotas protegidas
- Persistência com LocalStorage
- Testes unitários com Vitest

---

#  Tecnologias Utilizadas

- React
- TypeScript
- Vite
- React Router DOM
- WebSocket
- Context API
- React Icons
- Vitest
- Testing Library

---

#  Estrutura do Projeto

```bash
src/
 ├── components/
 ├── context/
 ├── hooks/
 ├── pages/
 ├── routes/
 ├── services/
 ├── types/
 ├── utils/
```

---

#  Como Rodar o Projeto

## 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
```

---

## 2. Entrar na pasta

```bash
cd AppTempo
```

---

## 3. Instalar dependências

```bash
npm install
```

---

## 4. Rodar o projeto

```bash
npm run dev
```

---

## 5. Abrir no navegador

```txt
http://localhost:5173
```

---

#  Como Rodar os Testes

## Executar testes unitários

```bash
npm run test
```

---

#  Testes Implementados

- Renderização do Header
- Renderização do Footer
- Renderização do botão Entrar
- Renderização do botão Remover
- Renderização do Dashboard

---

#  Rotas Protegidas

A aplicação utiliza Context API para controle de autenticação e proteção de rotas.

Rotas protegidas:
- `/dashboard`
- `/list`
- `/detail`
- `/settings`

---

#  Tema Claro/Escuro

O usuário pode alterar o tema da aplicação na página Settings.

A preferência fica salva no LocalStorage.

---

#  WebSocket

A aplicação utiliza WebSocket para atualização de clima em tempo real.

---

#  Desenvolvido por

Gabriela Lima
