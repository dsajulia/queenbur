<script>
  import { tick } from 'svelte';
  import MessageBubble from './MessageBubble.svelte';

  let { messages = [] } = $props();
  let container = $state();

  $effect(() => {
    messages.length;
    tick().then(() => {
      if (container) container.scrollTop = container.scrollHeight;
    });
  });
</script>

<div class="message-container" bind:this={container}>
  {#each messages as msg (msg.id)}
    <MessageBubble text={msg.text} sender={msg.sender} author={msg.author} time={msg.time} />
  {/each}
</div>

<style>
  .message-container {
    flex: 1;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    background: #f8f8f8;
  }
</style>
