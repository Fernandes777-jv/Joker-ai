# JOKER — aplicativo instalável para iPhone

Este pacote transforma o protótipo HTML em um PWA (Progressive Web App): pode ser aberto em HTTPS e adicionado à Tela de Início do iPhone. A interface e as preferências/conversas ficam no armazenamento local do navegador. A conversa com a IA usa um pequeno servidor que mantém a chave de API fora do iPhone.

## O que já está preparado
- Interface original escura da JOKER e tela de configurações.
- Histórico e memória local no dispositivo.
- Manifesto, ícone e service worker para instalação e cache da interface.
- Endpoint `/api/chat` para conectar a IA sem expor a chave no navegador.

## Rodar localmente
Requer Node.js 18 ou superior e uma chave de API da OpenAI.

```bash
OPENAI_API_KEY="sua_chave" npm start
```

Depois abra `http://localhost:3000`. Para instalar no iPhone, publique o projeto em um serviço que ofereça HTTPS (por exemplo, um host Node) e configure `OPENAI_API_KEY` como variável de ambiente no servidor. Não coloque a chave dentro do HTML.

## Instalar no iPhone
1. Abra o endereço HTTPS publicado no Safari.
2. Toque em Compartilhar.
3. Escolha **Adicionar à Tela de Início**.
4. Confirme **Adicionar**. A JOKER aparecerá como um app.

## Nota
O pacote está pronto para hospedagem, mas ainda não está publicado na internet nem instalado no seu iPhone. A conexão de IA exige uma chave de API e pode gerar custos conforme o uso. O histórico e a memória desta versão ficam neste dispositivo; não sincronizam automaticamente entre aparelhos.
