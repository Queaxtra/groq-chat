<script lang="ts">
  import Navbar from "../components/Navbar.svelte";
  import Button from "$lib/components/ui/button/button.svelte";
  import { page } from "$app/stores";
</script>

<Navbar buttonText="Home" buttonHref="/" />

<section class="w-full min-h-screen px-5 md:px-10 flex flex-col items-center justify-center text-center">
    <div class="space-y-4">
        <h1 class="text-6xl font-bold text-primary">{$page.status}</h1>
        <p class="text-2xl font-semibold">Oops! Something went wrong.</p>
        <Button href="/" variant="default">Go to Homepage</Button>
    </div>
</section>
