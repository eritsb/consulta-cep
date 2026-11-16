# Consulta CEP

Aplicativo mobile desenvolvido com **React Native** e **Expo** que consulta endereços completos a partir de um CEP, utilizando a API pública [ViaCEP](https://viacep.com.br/).

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

## Sobre o projeto

O **Consulta CEP** permite digitar um CEP brasileiro e visualizar, em uma única tela, o logradouro, bairro, cidade, estado e demais informações retornadas pela ViaCEP. O app foi construído com foco em simplicidade, feedback claro ao usuário e tratamento adequado de falhas de rede.

O projeto foi desenvolvido como atividade individual da disciplina, atendendo ao requisito de consumir dados de uma API externa e exibi-los na tela.

## Funcionalidades

- Busca de endereço por CEP com máscara automática (`00000-000`)
- Validação local do CEP antes de chamar a API
- Exibição de logradouro, bairro, cidade/UF, complemento, DDD, estado, região e código IBGE
- Histórico das 5 últimas consultas da sessão em chips clicáveis
- Tela de exemplo com o CEP `01001-000` para teste rápido
- Estados de carregamento, erro e resultado vazio
- Cancelamento automático de requisições anteriores ao iniciar uma nova busca
- Timeout de 10 segundos para evitar espera indefinida
- Layout escuro, responsivo e adaptado a áreas seguras (notch e barra inferior)

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| [Expo](https://expo.dev/) | ~58.0.25 | Plataforma e tooling |
| [React Native](https://reactnative.dev/) | 0.88.1 | Interface mobile |
| [React](https://react.dev/) | 19.3.0 | Componentização e estado |
| [expo-status-bar](https://docs.expo.dev/versions/latest/sdk/status-bar/) | ~58.0.5 | Barra de status clara sobre o tema escuro |
| [react-native-safe-area-context](https://docs.expo.dev/versions/latest/sdk/safe-area-context/) | ~5.11.1 | Respeito às áreas seguras dos aparelhos |
| [ViaCEP](https://viacep.com.br/) | — | API pública de consulta de CEP |

O app é escrito em **JavaScript** e não utiliza bibliotecas de navegação, pois toda a experiência acontece em uma única tela.

## Estrutura do projeto

```
consulta-cep/
├── App.js                        # Tela principal e orquestração do estado
├── index.js                      # Ponto de entrada do Expo
├── app.json                      # Configuração do aplicativo
├── package.json                  # Dependências e scripts
├── assets/                       # Ícones e imagens
└── src/
    ├── api/
    │   └── cep.js                # Integração com a ViaCEP e validações
    ├── components/
    │   ├── SearchForm.js         # Campo de CEP com máscara e botão de busca
    │   ├── CepResult.js          # Card com os dados do endereço
    │   └── RecentSearches.js     # Chips das últimas consultas
    └── theme.js                  # Paleta de cores e raios reutilizados
```

### Responsabilidade de cada arquivo

- **`App.js`** — mantém o estado da tela (`cep`, `result`, `error`, `loading`, `recent`), controla o ciclo da requisição e compõe os componentes.
- **`src/api/cep.js`** — concentra o acesso à API, a normalização do CEP, o tratamento de respostas inválidas e as mensagens de erro.
- **`SearchForm.js`** — campo numérico com máscara, envio por botão ou teclado e indicador de carregamento.
- **`CepResult.js`** — apresenta o resultado em um card com destaque para o endereço e uma grade de detalhes.
- **`RecentSearches.js`** — lista horizontal com até cinco consultas recentes da sessão; tocar em um chip refaz a busca.
- **`theme.js`** — centraliza cores e raios para manter consistência visual.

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
5. Em caso de sucesso, o resultado é exibido no card e a consulta entra no histórico da sessão (máximo de 5 itens, sem duplicatas).
6. Enquanto a requisição está em andamento, o botão mostra um `ActivityIndicator` e o formulário permanece bloqueado contra envios duplicados.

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

- **Uma tela e sem navegação**: o escopo é uma consulta pontual; adicionar um roteador só aumentaria a complexidade sem ganho real.
- **`fetch` nativo**: por ser uma única chamada simples, não foi necessário adicionar Axios ou outra biblioteca HTTP.
- **Estado local com Hooks**: `useState` e `useCallback` atendem com folga o tamanho da aplicação, sem necessidade de Redux ou Context.
- **Histórico em memória**: mantém a demonstração simples; ao recarregar o app, a lista é limpa.
- **Tema escuro**: oferece bom contraste e destaca o card de resultado, além de combinar com a barra de status clara.

## Possíveis melhorias

- Persistir o histórico com `AsyncStorage`
- Copiar o endereço para a área de transferência
- Abrir a localização no mapa
- Adicionar testes unitários para as funções de formatação e validação
- Suportar múltiplos idiomas
- Criar uma tela de detalhes com mapa e pontos de interesse

## Autor

**Ericha Barbosa**

- GitHub: [@eritsb](https://github.com/eritsb)

## Licença

Este projeto está licenciado sob a **MIT License**. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
