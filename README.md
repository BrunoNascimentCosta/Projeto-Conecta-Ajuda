# 🌊 Projeto Conecta-Ajuda (Desafio Enchentes)

## 1. Apresentação da Ideia
Este projeto é uma solução tecnológica desenvolvida para organizar e conectar informações críticas durante enchentes no Brasil. A ideia surgiu da necessidade de centralizar dados sobre abrigos, facilitando a comunicação entre quem precisa de auxílio e voluntários.

## 2. Problema Escolhido
**Cenário 1: Falta de Informação sobre Abrigos.**  
O projeto resolve o problema de informações dispersas ou desatualizadas, permitindo que voluntários cadastrados gerenciem alertas sobre vagas em abrigos em tempo real.

## 3. Tecnologias Utilizadas
*   **Node.js & Express:** Construção da API REST modular.
*   **PostgreSQL:** Banco de dados para persistência de usuários e posts.
*   **JWT (JSON Web Token):** Autenticação e proteção de rotas privadas.
*   **Joi:** Validação rigorosa dos dados de entrada.

## 4. Estrutura do Sistema
O sistema foi dividido de forma organizada:
*   `/src/config`: Conexão com banco de dados via `Pool`.
*   `/src/controllers`: Lógica das operações de usuários e postagens.
*   `/src/routes`: Definição dos endpoints da API.
*   `/src/middlewares`: Segurança e validação de tokens.

## 5. Endpoints Principais
*   `POST /api/auth/registrar`: Cadastro de usuários.
*   `POST /api/auth/login`: Autenticação e geração de token.
*   `GET /api/posts`: Visualização pública de todos os alertas.
*   `POST /api/posts`: Criação de alerta (Requer Token).
*   `PUT /api/posts/:id`: Atualização de alerta (Apenas o autor).
*   `DELETE /api/posts/:id`: Remoção de alerta (Apenas o autor).

## 6. Como Rodar
1. Configure o seu `.env` com a `DATABASE_URL` do seu Postgres local.
2. Execute `npm install` para baixar as dependências.
3. Use `npm run dev` para iniciar o servidor com Nodemon.
