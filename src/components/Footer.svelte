<script>
  import { _ } from "svelte-i18n";
</script>

<footer class="flex flex-col items-center justify-center gap-2 py-4 opacity-20 sm:flex-row sm:gap-4 sm:py-6 sm:items-center sm:justify-between w-full px-5 md:px-10 text-xs">
    <div class="flex flex-col items-center sm:items-start">
        <p class="text-center sm:text-left">Made with <i class="ri-heart-fill"></i> by <a href="https://github.com/Queaxtra" class="underline">Queaxtra</a></p>
        <p class="text-center sm:text-left"><a href="https://github.com/Queaxtra/groq-chat" class="underline">{$_("footer.opensource")}</a></p>
    </div>

    <p class="text-center sm:text-right">{$_("footer.copyright")}</p>
</footer>
