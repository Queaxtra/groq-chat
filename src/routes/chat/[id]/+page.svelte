<script lang="ts">
  import Navbar from '../../../components/Navbar.svelte';
  import Chat from '../../../components/Chat.svelte';
  import Footer from '../../../components/Footer.svelte';
  export let data;
</script>

<Navbar />

<Chat messages={data.messages} />

<Footer />
