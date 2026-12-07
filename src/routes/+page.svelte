<script>
  import ChatHeader from '../components/ChatHeader.svelte';
  import ChatInput from '../components/ChatInput.svelte';
  import MessageContainer from '../components/MessageContainer.svelte';

  let messages = $state([
    { id: 1, sender: 'bot', author: 'QueenBur', text: 'Olá! Sou o assistente virtual do QueenBur. Como posso ajudar?', time: horaAtual() }
  ]);
  let nextId = 2;

  function horaAtual() {
    return new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date());
  }

  function adicionarMensagem(texto, remetente) {
    messages.push({
      id: nextId++,
      sender: remetente,
      author: remetente === 'bot' ? 'QueenBur' : '',
      text: texto,
      time: horaAtual()
    });
  }

  async function enviarMensagem(mensagem) {
    if (!mensagem.trim()) return;

    adicionarMensagem(mensagem, 'user');

    try {
      const resposta = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagem })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao consultar o chatbot.');
      }

      adicionarMensagem(dados.resposta, 'bot');
    } catch (erro) {
      adicionarMensagem(erro.message || 'Erro ao consultar a IA.', 'bot');
    }
  }
</script>

<svelte:head>
  <title>QueenBur - Chatbot</title>
</svelte:head>

<main>
  <section class="chat">
    <ChatHeader />
    <MessageContainer {messages} />
    <ChatInput onSend={enviarMensagem} />
  </section>
</main>

<style>
  :global(*) { box-sizing: border-box; }
  :global(body) { margin: 0; font-family: Arial, sans-serif; background: #f4f4f4; }
  main { min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; }
  .chat { width: 100%; max-width: 500px; height: 650px; display: flex; flex-direction: column; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 18px #0002; }
  @media (max-width: 520px) {
    main { padding: 0; }
    .chat { height: 100vh; border-radius: 0; }
  }
</style>
