# Documentação Técnica — Consulta CEP Frontend

## 1. Objetivo

Documentar o aplicativo mobile **Consulta CEP**, desenvolvido com Expo/React Native. O app consulta CEPs na ViaCEP, mantém histórico local e realiza CRUD completo de endereços salvos por meio de uma API backend própria.

## 2. Arquitetura

### 2.1 Visão geral

```text
UI (Expo Router + React Native Paper)
  ├── Consulta CEP -> src/api/cep.js -> ViaCEP
  ├── Histórico -> src/storage/history.js -> AsyncStorage
  └── Endereços salvos -> src/api/addresses.js -> Backend REST -> MongoDB
```

### 2.2 Camadas/arquivos principais

| Área | Arquivo | Responsabilidade |
|---|---|---|
| Layout | `app/_layout.js` | Providers (SafeArea, Paper) e Stack |
| Consulta | `app/index.js` | Busca CEP, estados de UI, integração com histórico e salvamento |
| Histórico | `app/history.js` | Lista e limpa histórico local |
| Lista CRUD | `app/addresses.js` | Lista e exclui endereços do backend |
| Form CRUD | `app/address-form.js` | Cria/edita endereço; busca ViaCEP para preencher |
| API ViaCEP | `src/api/cep.js` | Formatação, validação e fetch |
| API backend | `src/api/addresses.js` | Funções HTTP do CRUD |
| Storage | `src/storage/history.js` | Persistência local com AsyncStorage |
| Tema | `src/theme.js` | Tema MD3 escuro e tokens |

## 3. Configuração

### Variáveis de ambiente

| Variável | Padrão | Uso |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | `http://localhost:3001` | Base da API backend |

Arquivo `.env.example`:

```env
EXPO_PUBLIC_API_URL=http://localhost:3001
```

### Instalação

```bash
npm install
cp .env.example .env
npm start
```

## 4. Navegação

Rotas Expo Router:

| Rota | Arquivo | Função |
|---|---|---|
| `/` | `app/index.js` | Consulta CEP |
| `/history` | `app/history.js` | Histórico local |
| `/addresses` | `app/addresses.js` | Endereços salvos |
| `/address-form` | `app/address-form.js` | Criar/editar endereço |

Navegações relevantes:

- `/` -> `/addresses`: botão "Endereços".
- `/` -> `/history`: botão "Histórico".
- `/` -> `/address-form?...`: botão "Salvar endereço" com dados da ViaCEP.
- `/addresses` -> `/address-form?id=...`: editar.
- `/history` -> `/?cep=...`: reexecuta consulta.

## 5. Integrações

### 5.1 ViaCEP

- Endpoint: `https://viacep.com.br/ws/{cep}/json/`
- Validação: 8 dígitos.
- Erros tratados: CEP inválido, CEP não encontrado, falha de conexão, HTTP inválido, timeout/abort.

### 5.2 Backend CRUD

Base: `EXPO_PUBLIC_API_URL`

| Função | Método | Endpoint |
|---|---|---|
| `listAddresses` | GET | `/api/addresses` |
| `getAddress` | GET | `/api/addresses/:id` |
| `createAddress` | POST | `/api/addresses` |
| `updateAddress` | PUT | `/api/addresses/:id` |
| `deleteAddress` | DELETE | `/api/addresses/:id` |

### 5.3 AsyncStorage

- Chave: `@consulta-cep:history`
- Limite: 10 itens
- Dados: CEP, logradouro, localidade, UF, data de salvamento
- Comportamento: remove duplicata e move para o topo.

## 6. Estados e UX

- **Loading**: indicador ao consultar ViaCEP ou carregar/salvar CRUD.
- **Erro**: mensagens exibidas em texto; erros de API propagados por `Error.message`.
- **Vazio**: mensagens para histórico vazio e lista de endereços vazia.
- **Teclado**: `KeyboardAvoidingView` e `keyboardShouldPersistTaps`.

## 7. Decisões técnicas

- **Expo Router**: simplifica navegação e estrutura por arquivos.
- **React Native Paper**: consistência visual e componentes acessíveis.
- **Fetch nativo**: suficiente para escopo; sem Axios.
- **Estado local com hooks**: escopo pequeno não exige Redux.
- **Backend separado**: cumpre requisito full stack e isola persistência remota.

## 8. Limitações conhecidas

- Sem autenticação de usuário.
- Sem confirmação de exclusão.
- Sem feedback visual de sucesso após salvar/editar.
- Sem cache offline para CRUD.
- `localhost` não funciona em dispositivo físico; necessário IP da rede.

## 9. Execução com backend

1. Suba o backend do repositório: https://github.com/eritsb/consulta-cep-backend.
2. Configure `EXPO_PUBLIC_API_URL` no `.env` do frontend com o IP/host acessível pelo dispositivo.
3. Rode `npm start` no frontend e abra no Expo Go/emulador.
