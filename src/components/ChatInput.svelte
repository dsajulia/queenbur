<script>
  let { onSend } = $props();
  let mensagem = $state('');

  function enviar() {
    const texto = mensagem.trim();
    if (texto === '') return;
    onSend(texto);
    mensagem = '';
  }
</script>

<form onsubmit={(event) => { event.preventDefault(); enviar(); }}>
  <input bind:value={mensagem} placeholder="Digite sua mensagem..." aria-label="Mensagem" />
  <button type="submit" disabled={!mensagem.trim()}>Enviar</button>
</form>

<style>
  form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #ddd; }
  input { flex: 1; min-width: 0; padding: 12px; border: 1px solid #ccc; border-radius: 6px; font-size: 14px; }
  button { padding: 0 18px; border: 0; border-radius: 6px; background: #e67e22; color: white; cursor: pointer; }
  button:disabled { opacity: .5; cursor: not-allowed; }
</style>
