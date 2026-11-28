# Consulta CEP

Aplicativo mobile desenvolvido com **React Native**, **Expo** e **React Native Paper** que consulta endereços completos a partir de um CEP, utilizando a API pública [ViaCEP](https://viacep.com.br/), com navegação entre telas e histórico persistido localmente com **AsyncStorage**.

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![React Native Paper](https://img.shields.io/badge/React%20Native%20Paper-5.15-6200EE?logo=materialdesign&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

## Sobre o projeto

O **Consulta CEP** permite digitar um CEP brasileiro e visualizar, em uma única consulta, o logradouro, bairro, cidade, estado e demais informações retornadas pela ViaCEP. As consultas ficam salvas no aparelho e podem ser reabertas em uma tela dedicada de histórico.

O app foi construído para atender aos requisitos da atividade: consumir dados de uma API externa, exibir na tela, implementar navegação entre telas, estilizar com React Native Paper e persistir informações com AsyncStorage.

## Prévia

| Consulta | Histórico |
| --- | --- |
| ![Tela de consulta com resultado](docs/consulta.png) | ![Tela de histórico persistido](docs/historico.png) |

## Funcionalidades

- Busca de endereço por CEP com máscara automática (`00000-000`)
- Validação local do CEP antes de chamar a API
- Exibição de logradouro, bairro, cidade/UF, complemento, DDD, estado, região e código IBGE
- Navegação em pilha entre as telas **Consulta** e **Histórico** com Expo Router
- Histórico persistente das 10 últimas consultas, salvo com AsyncStorage
- Chips das buscas recentes na tela inicial, com atalho para o histórico completo
- Tela de histórico com data de cada consulta, reabertura da busca e opção de limpar tudo
- Estados de carregamento, erro e resultado vazio
- Cancelamento automático de requisições anteriores ao iniciar uma nova busca
- Timeout de 10 segundos para evitar espera indefinida
- Interface construída com componentes do React Native Paper em tema escuro Material 3
- Layout responsivo e adaptado a áreas seguras (notch e barra inferior)

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| [Expo](https://expo.dev/) | ~58.0.25 | Plataforma e tooling |
| [React Native](https://reactnative.dev/) | 0.88.1 | Interface mobile |
| [React](https://react.dev/) | 19.3.0 | Componentização e estado |
| [Expo Router](https://docs.expo.dev/router/introduction/) | ~58.0.33 | Navegação em pilha baseada em arquivos |
| [React Native Paper](https://reactnativepaper.com/) | ^5.15.5 | Componentes e tema Material Design 3 |
| [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) | 2.2.0 | Persistência local do histórico |
| [react-native-screens](https://docs.expo.dev/versions/latest/sdk/screens/) | ~4.30.1 | Telas nativas para a navegação |
| [react-native-safe-area-context](https://docs.expo.dev/versions/latest/sdk/safe-area-context/) | ~5.11.1 | Respeito às áreas seguras |
| [expo-status-bar](https://docs.expo.dev/versions/latest/sdk/status-bar/) | ~58.0.5 | Barra de status clara no tema escuro |
| [ViaCEP](https://viacep.com.br/) | — | API pública de consulta de CEP |

O app é escrito em **JavaScript** e usa o tema `MD3DarkTheme` do Paper customizado com a paleta do projeto.

## Estrutura do projeto

```
consulta-cep/
├── app/
│   ├── _layout.js                # Layout raiz: PaperProvider, SafeArea e Stack
│   ├── index.js                  # Tela de Consulta
│   └── history.js                # Tela de Histórico
├── src/
│   ├── api/
│   │   └── cep.js                # Integração com a ViaCEP e validações
│   ├── components/
│   │   ├── SearchForm.js         # Campo de CEP com máscara e botão de busca
│   │   ├── CepResult.js          # Card com os dados do endereço
│   │   └── RecentSearches.js     # Chips das últimas consultas
│   ├── storage/
│   │   └── history.js            # Leitura, escrita e limpeza no AsyncStorage
│   └── theme.js                  # Tema do Paper e paleta de cores
├── assets/                       # Ícones e imagens
├── app.json                      # Configuração do Expo e do Expo Router
├── package.json                  # Dependências e scripts
└── README.md
```

### Responsabilidade de cada arquivo

- **`app/_layout.js`** — envolve as rotas com `SafeAreaProvider` e `PaperProvider`, aplica o tema e configura a pilha de navegação sem cabeçalho nativo.
- **`app/index.js`** — tela de Consulta: mantém o estado (`cep`, `result`, `error`, `loading`, `history`), controla o ciclo da requisição, lê o parâmetro `cep` recebido da tela de histórico e compõe os componentes.
- **`app/history.js`** — carrega as consultas do AsyncStorage sempre que a tela ganha foco, permite reabrir uma busca, limpar o histórico e voltar.
- **`src/api/cep.js`** — concentra o acesso à API, a normalização do CEP, o tratamento de respostas inválidas e as mensagens de erro.
- **`src/storage/history.js`** — encapsula o AsyncStorage, mantendo no máximo 10 entradas, sem duplicatas, com data de salvamento.
- **`src/components/`** — componentes de apresentação reutilizáveis, todos com Paper.
- **`src/theme.js`** — define o tema Material 3 escuro e os tokens de cor e espaçamento.

## Navegação

A navegação usa **Expo Router** com um `Stack` de duas rotas:

| Rota | Tela | Descrição |
| --- | --- | --- |
| `/` | Consulta | Busca do CEP, resultado e buscas recentes |
| `/history` | Histórico | Lista persistida de consultas salvas |

O cabeçalho nativo fica desativado (`headerShown: false`) e cada tela usa o `Appbar` do Paper, mantendo o visual consistente. Ao tocar em uma consulta do histórico, o app volta para `/` com o parâmetro `cep`; a tela inicial detecta o parâmetro, preenche o campo e dispara a busca automaticamente. O parâmetro é limpo em seguida para permitir novas navegações com o mesmo CEP.

## Persistência local

O histórico é salvo com **AsyncStorage** na chave `@consulta-cep:history`, no formato:

```json
[
  {
    "cep": "01001-000",
    "logradouro": "Praça da Sé",
    "localidade": "São Paulo",
    "uf": "SP",
    "savedAt": "2026-11-28T12:00:00.000Z"
  }
]
```

Regras aplicadas:

- Máximo de **10** consultas, da mais recente para a mais antiga
- CEPs duplicados são movidos para o topo em vez de repetidos
- Leitura e escrita tolerantes a falhas (o app continua funcionando se o armazenamento falhar)
- Os dados permanecem disponíveis após fechar e reabrir o aplicativo

## Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior (recomendado: LTS)
- npm (incluso no Node.js)
- Aplicativo **Expo Go** instalado no celular, atualizado para uma versão compatível com o SDK 58
- Celular e computador na mesma rede Wi-Fi (para o modo LAN)

### Instalação

```bash
git clone https://github.com/eritsb/consulta-cep.git
cd consulta-cep
npm install
```

### Executando

```bash
npm start
```

Um QR code será exibido no terminal. Abra o **Expo Go**, escolha **Scan QR code** e aponte para o código. O aplicativo abrirá no seu aparelho.

Também é possível rodar em plataformas específicas:

```bash
npm run android   # abre no emulador/dispositivo Android
npm run ios       # abre no simulador iOS (requer macOS)
npm run web       # abre a versão web no navegador
```

> Se o celular não conseguir conectar pelo modo LAN, execute `npx expo start --tunnel`.

## API utilizada

A aplicação consome a API pública da **ViaCEP**, que não exige autenticação.

**Endpoint**

```
GET https://viacep.com.br/ws/{cep}/json/
```

**Exemplo** — `GET https://viacep.com.br/ws/01001000/json/`

```json
{
  "cep": "01001-000",
  "logradouro": "Praça da Sé",
  "complemento": "lado ímpar",
  "unidade": "",
  "bairro": "Sé",
  "localidade": "São Paulo",
  "uf": "SP",
  "estado": "São Paulo",
  "regiao": "Sudeste",
  "ibge": "3550308",
  "gia": "1004",
  "ddd": "11",
  "siafi": "7107"
}
```

Quando o CEP não existe, a API responde com HTTP 200 e o corpo `{ "erro": true }`. O app identifica essa resposta e exibe a mensagem **“CEP não encontrado”** para o usuário.

## Como funciona

1. O usuário digita o CEP; o valor é formatado com máscara e limitado a 8 dígitos.
2. Ao enviar, o app valida o tamanho e, se necessário, exibe um erro local sem chamar a API.
3. Requisições anteriores são canceladas com `AbortController` e um novo timeout de 10 segundos é iniciado.
4. A função `fetchCep` realiza a chamada e converte falhas de rede, HTTP e CEP inexistente em mensagens amigáveis.
5. Em caso de sucesso, o resultado é exibido no card e a consulta é gravada no AsyncStorage.
6. Ao abrir a tela de Histórico, as consultas salvas são carregadas e exibidas com data; tocar em uma delas volta para a Consulta já com a busca em andamento.
7. Enquanto a requisição está em andamento, o botão mostra um indicador de carregamento e o formulário permanece protegido contra envios duplicados.

## Tratamento de erros e validações

| Situação | Comportamento |
| --- | --- |
| Menos de 8 dígitos | Mensagem local, sem requisição |
| CEP inexistente | “CEP não encontrado. Confira os números digitados.” |
| Falha de conexão | “Falha de conexão. Verifique sua internet e tente novamente.” |
| Resposta HTTP inválida | “A consulta falhou. Tente novamente em instantes.” |
| Requisição acima de 10 s | “A consulta demorou mais que o esperado...” |

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento do Expo |
| `npm run android` | Abre o app no Android |
| `npm run ios` | Abre o app no iOS (macOS) |
| `npm run web` | Abre a versão web |

## Decisões de projeto

- **Expo Router** — navegação declarativa baseada em arquivos, recomendada pelo Expo, sem configuração manual de navegadores.
- **Uma pilha com duas telas** — o fluxo Consulta → Histórico é suficiente para o escopo e mantém a experiência direta.
- **React Native Paper** — componentes prontos e acessíveis com tema Material 3, dispensando estilos manuais para botões, campos e cards.
- **AsyncStorage** — persistência local simples e compatível com Expo Go, ideal para um histórico pequeno.
- **`fetch` nativo** — por ser uma única chamada, não foi necessário adicionar Axios ou outra biblioteca HTTP.
- **Estado local com Hooks** — `useState`, `useCallback` e `useFocusEffect` atendem com folga o tamanho da aplicação.
- **Tema escuro** — bom contraste para o card de resultado e consistência com a barra de status clara.

## Possíveis melhorias

- Remover itens individuais do histórico com gesto de deslizar
- Copiar o endereço para a área de transferência
- Abrir a localização no mapa
- Adicionar testes unitários para as funções de formatação, validação e armazenamento
- Suportar múltiplos idiomas
- Criar uma tela de detalhes com mapa e pontos de interesse

## Autor

**Ericha Barbosa**

- GitHub: [@eritsb](https://github.com/eritsb)

## Licença

Este projeto está licenciado sob a **MIT License**. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
