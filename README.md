# Consulta CEP — Aplicativo Full Stack

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev/)
[![React Native Paper](https://img.shields.io/badge/Paper-MD3-6200EE?style=for-the-badge&logo=materialdesign&logoColor=white)](https://reactnativepaper.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> **Idiomas:** Português (Brasil)

Aplicativo mobile em **React Native (Expo)** para consulta de CEP via [ViaCEP](https://viacep.com.br/) e gerenciamento de endereços salvos com **CRUD completo** consumindo uma API própria.

- **Frontend (este repositório):** https://github.com/eritsb/consulta-cep
- **Backend:** https://github.com/eritsb/consulta-cep-backend

---

## 1. Visão geral

O projeto atende ao requisito de aplicação full stack: o app móvel consome a API externa ViaCEP para buscar dados de endereço e consome o backend próprio para cadastrar, listar, editar e excluir endereços salvos em MongoDB.

| Item | Situação |
|---|---|
| Tipo de aplicação | App mobile (Expo/React Native) |
| Linguagem | JavaScript |
| Navegação | Expo Router (file-based) |
| UI | React Native Paper (Material Design 3) |
| Persistência local | AsyncStorage (histórico de consultas) |
| Persistência remota | Backend Node.js + Express + Mongoose |
| API externa | ViaCEP |

### Escopo implementado

- Consulta de CEP na ViaCEP com máscara, validação, loading, erro e timeout;
- Histórico local das últimas 10 consultas com AsyncStorage;
- CRUD completo de endereços salvos no backend:
  - criar endereço a partir da consulta ou manualmente;
  - listar endereços salvos;
  - editar endereço;
  - excluir endereço;
- Navegação entre telas com Expo Router;
- Documentação do frontend e referência ao backend.

---

## 2. Stack tecnológica

| Tecnologia | Versão | Uso no projeto | Evidência |
|---|---|---|---|
| Expo | `~58.1.0` | Tooling e runtime | `package.json`, `app.json` |
| React Native | `0.88.1` | UI mobile | `package.json` |
| React | `19.3.0` | Componentização e hooks | `app/*.js`, `src/components/*.js` |
| Expo Router | `~58.0.33` | Navegação por arquivos | `app/_layout.js`, rotas em `app/` |
| React Native Paper | `^5.15.5` | Componentes MD3 e tema | `src/theme.js`, telas/componentes |
| AsyncStorage | `2.2.0` | Histórico local de consultas | `src/storage/history.js` |
| ViaCEP | API pública | Consulta de endereço por CEP | `src/api/cep.js` |
| Backend próprio | Express/Mongoose | CRUD de endereços salvos | `src/api/addresses.js` |

---

## 3. Arquitetura

### 3.1 Fluxo

```text
Usuário
  │
  ▼
App Expo (telas + componentes)
  │
  ├── src/api/cep.js ───────────────► ViaCEP (consulta CEP)
  │
  ├── src/storage/history.js ───────► AsyncStorage (histórico local)
  │
  └── src/api/addresses.js ─────────► Backend REST /api/addresses ─► MongoDB
```

### 3.2 Estrutura de pastas

```text
consulta-cep/
├── app/
│   ├── _layout.js          # Providers e Stack
│   ├── index.js            # Consulta CEP
│   ├── history.js          # Histórico local
│   ├── addresses.js        # Listagem/exclusão de endereços salvos
│   └── address-form.js     # Cadastro/edição de endereço
├── src/
│   ├── api/
│   │   ├── cep.js          # Integração ViaCEP
│   │   └── addresses.js    # Cliente da API backend
│   ├── components/
│   │   ├── CepResult.js
│   │   ├── RecentSearches.js
│   │   └── SearchForm.js
│   ├── storage/
│   │   └── history.js      # AsyncStorage
│   └── theme.js
├── assets/
├── docs/
├── .env.example
├── app.json
├── DOCUMENTACAO.md
├── package.json
└── README.md
```

---

## 4. Configuração e execução

### 4.1 Pré-requisitos

- Node.js 18+;
- npm;
- Expo Go (SDK compatível) ou emulador;
- Backend rodando localmente ou em URL acessível. Repositório: https://github.com/eritsb/consulta-cep-backend

### 4.2 Variáveis de ambiente

Crie `.env` a partir do exemplo:

```bash
cp .env.example .env
```

| Variável | Obrigatória | Padrão | Descrição |
|---|---|---|---|
| `EXPO_PUBLIC_API_URL` | Sim para CRUD | `http://localhost:3001` | URL base do backend |

Exemplo para celular físico:

```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:3001
```

> Não use `localhost` no dispositivo físico; use o IP da máquina na mesma rede.

### 4.3 Instalação e execução

```bash
git clone https://github.com/eritsb/consulta-cep.git
cd consulta-cep
npm install
cp .env.example .env
npm start
```

Scripts:

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o Expo |
| `npm run android` | Abre no Android |
| `npm run ios` | Abre no iOS (macOS) |
| `npm run web` | Abre no navegador |

---

## 5. Funcionalidades e telas

### 5.1 Consulta de CEP (`/`)

- Campo com máscara `00000-000`.
- Validação local de 8 dígitos.
- Consulta à ViaCEP com timeout/cancelamento de requisição anterior.
- Exibição de logradouro, bairro, localidade, UF, complemento, DDD, estado, região e IBGE.
- Botão **Salvar endereço** que envia os dados para o formulário de cadastro.

### 5.2 Histórico (`/history`)

- Lista as últimas 10 consultas salvas no AsyncStorage.
- Permite reabrir consulta tocando no item.
- Permite limpar histórico.

### 5.3 Endereços salvos (`/addresses`)

- Lista endereços cadastrados no backend.
- Permite editar (ícone lápis) e excluir (ícone lixeira).
- FAB para cadastrar novo endereço.

### 5.4 Formulário de endereço (`/address-form`)

- Cadastra ou edita endereço no backend.
- Pode ser pré-preenchido a partir da consulta ViaCEP.
- Botão "Buscar" preenche campos pelo CEP.

---

## 6. CRUD e API consumida

O CRUD completo é feito no backend próprio. O frontend usa `src/api/addresses.js`.

| Ação | Método | Endpoint |
|---|---|---|
| Listar | GET | `/api/addresses` |
| Buscar por ID | GET | `/api/addresses/:id` |
| Cadastrar | POST | `/api/addresses` |
| Editar | PUT | `/api/addresses/:id` |
| Excluir | DELETE | `/api/addresses/:id` |

Payload:

```json
{
  "apelido": "Casa",
  "cep": "01001-000",
  "logradouro": "Praça da Sé",
  "bairro": "Sé",
  "localidade": "São Paulo",
  "uf": "SP",
  "complemento": "lado ímpar",
  "observacao": "Endereço principal"
}
```

---

## 7. Documentação

- [DOCUMENTACAO.md](DOCUMENTACAO.md) — documentação técnica do frontend.
- [Backend README](https://github.com/eritsb/consulta-cep-backend#readme) — documentação da API.
- [Backend DOCUMENTACAO.md](https://github.com/eritsb/consulta-cep-backend/blob/main/DOCUMENTACAO.md) — documentação técnica do backend.

---

## 8. Limitações e melhorias futuras

- Autenticação de usuário e endereços por conta;
- Confirmação visual antes de excluir;
- Feedback de sucesso (toast/snackbar) após salvar/excluir;
- Paginação/busca no backend;
- Testes automatizados;
- Tratamento offline/retry para operações do CRUD.

---

## 9. Licença

Este projeto está sob a licença [MIT](LICENSE).
