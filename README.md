# Consulta CEP

Aplicativo **full stack** com **React Native (Expo)** no frontend e **Node.js + Express + Mongoose** no backend. Permite consultar CEP pela ViaCEP e realizar **CRUD completo** de endereços salvos no backend (MongoDB).

## Funcionalidades

- Consulta de CEP via API pública [ViaCEP](https://viacep.com.br/)
- CRUD completo de endereços salvos:
  - **Cadastrar**: salvar endereço consultado ou criar manualmente
  - **Listar**: ver endereços salvos no backend
  - **Editar**: atualizar dados do endereço
  - **Excluir**: remover endereço
- Navegação com Expo Router
- Histórico local de consultas com AsyncStorage
- UI com React Native Paper

## Estrutura

```text
consulta-cep/
├── app/                    # Frontend Expo Router
│   ├── _layout.js
│   ├── index.js            # Consulta CEP
│   ├── history.js          # Histórico local
│   ├── addresses.js        # Lista de endereços (CRUD - leitura/exclusão)
│   └── address-form.js     # Cadastro/edição (CRUD - criar/atualizar)
├── src/
│   ├── api/
│   │   ├── cep.js          # ViaCEP
│   │   └── addresses.js    # Cliente da API backend
│   ├── components/
│   ├── storage/            # AsyncStorage
│   └── theme.js
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/db.js
│       ├── controllers/addressController.js
│       ├── models/Address.js
│       ├── routes/addressRoutes.js
│       └── server.js
└── README.md
```

## Backend (API)

### Pré-requisitos

- Node.js 18+
- MongoDB rodando localmente ou URI do MongoDB Atlas

### Configuração

```bash
cd backend
npm install
cp .env.example .env
```

`.env`:

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/consulta-cep
```

### Executar

```bash
npm run dev
# ou
npm start
```

API em `http://localhost:3001`.

### Endpoints CRUD

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/addresses` | Lista endereços |
| GET | `/api/addresses/:id` | Busca endereço por ID |
| POST | `/api/addresses` | Cadastra endereço |
| PUT | `/api/addresses/:id` | Edita endereço |
| DELETE | `/api/addresses/:id` | Exclui endereço |

Exemplo de payload:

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

## Frontend (Expo)

### Pré-requisitos

- Node.js 18+
- Expo Go no celular (SDK compatível)
- Backend rodando

### Configuração

Na raiz do projeto:

```bash
npm install
cp .env.example .env
```

Ajuste `.env` com a URL da API acessível pelo seu dispositivo:

```env
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL:3001
```

> Em dispositivo físico, não use `localhost`; use o IP da máquina na rede, ex.: `http://192.168.0.10:3001`.

### Executar

```bash
npm start
```

Escaneie o QR code com o Expo Go. Também é possível usar:

```bash
npm run android
npm run ios
npm run web
```

## Fluxo CRUD no app

1. Consulte um CEP na tela inicial.
2. Toque em **Salvar endereço** para abrir o formulário preenchido.
3. Informe um apelido e salve; o registro é criado no MongoDB via API.
4. Acesse **Endereços** para listar registros salvos.
5. Use o ícone de lápis para editar ou a lixeira para excluir.

## Tecnologias

- Frontend: Expo, React Native, Expo Router, React Native Paper, AsyncStorage
- Backend: Node.js, Express, Mongoose, CORS, dotenv
- Banco: MongoDB
- API externa: ViaCEP
