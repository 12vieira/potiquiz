# Quiz Interativo Potiguar

Quiz Interativo sobre personalidades, história e cultura do Rio Grande do Norte, desenvolvido em React Native com Expo.

## ✨ Funcionalidades

- **Quiz de múltipla escolha** com 15 perguntas sobre o RN
- **Feedback imediato**: animações e sons para respostas corretas/erradas
- **Resumo de desempenho** ao final do quiz, com estatísticas e lista de respostas
- **Sistema de som integrado**: sons de acerto, erro e vitória, com botão liga/desliga
- **Persistência do estado do som** durante a sessão
- **Interface responsiva** e amigável
- **Navegação fluida** entre telas (Home, Quiz, Resultado)
- **Gestos de swipe** para avançar perguntas

## 📁 Estrutura de Pastas

```
quiznos/
  app/
    index.jsx         # Tela inicial
    quiz.jsx          # Tela do quiz
    resultado.jsx     # Tela de resultado
  components/
    Opcoes.jsx        # Componente de opções de resposta
    Pergunta.jsx      # Componente de pergunta
  data/
    perguntas.json    # Perguntas do quiz
  screens/
    Home.jsx
    Quiz.jsx
    Resultado.jsx
  services/
    SimpleSoundService.js # Serviço de som (Expo AV)
  ...
```

## 🔊 Sistema de Som

- Sons de acerto, erro e vitória (com fallback para vibração)
- Controle de som na tela inicial
- Sons não bloqueiam a jogabilidade
- Implementado em [`services/SimpleSoundService.js`](services/SimpleSoundService.js)

## 🚀 Como Executar

1. Instale as dependências:
   ```sh
   npm install
   ```
2. Inicie o projeto:
   ```sh
   npm start
   ```
3. Use o app no emulador, dispositivo físico ou web.

## 🛠️ Dependências Principais

- [expo](https://docs.expo.dev/)
- [react-native](https://reactnative.dev/)
- [expo-av](https://docs.expo.dev/versions/latest/sdk/av/) (áudio)
- [expo-haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) (vibração)
- [expo-router](https://expo.github.io/router/docs/)

Veja todas em [package.json](package.json).

## 📚 Como funciona

- As perguntas estão em [`data/perguntas.json`](data/perguntas.json)
- O quiz é exibido em [`app/quiz.jsx`](app/quiz.jsx)
- O resultado é mostrado em [`app/resultado.jsx`](app/resultado.jsx)
- O serviço de som é importado e utilizado nas telas principais

## 👨‍💻 Autoria

Desenvolvido por Matheus para fins educacionais e culturais.

---

**Divirta-se testando seus conhecimentos sobre
