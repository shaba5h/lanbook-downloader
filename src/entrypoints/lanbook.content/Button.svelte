<script lang="ts">
    import { Download, LoaderCircle } from "@lucide/svelte";

    let loading = $state(false);

    async function download() {
        const jwtToken = cookieStore.get("lan_access_token");
        if (!jwtToken) {
            alert("Could't get access token");
            return;
        }

        const bookId = window.location.pathname.split("/book/")[1]?.split("/")[0];
        if (!bookId) {
            alert("Could't get book ID from URL");
            return;
        }

        const url = `https://reader.lanbook.com/api/v2/book/${bookId}/documentFile?base64=1&lms=&jwtToken=${jwtToken}`;

        const response = await fetch(url);

        const json = await response.json();

        const b64 = json.data;
        const link = document.createElement("a");
        link.href = "data:application/pdf;base64," + b64;

        const authors = document.querySelector(".reader-header .authors")?.textContent?.trim();
        const name = document.querySelector(".reader-header .name")?.textContent?.trim();
        const filename = [authors, name].filter(Boolean).join(" - ") || "document";
        link.download = `${filename}.pdf`;
        link.click();
    }

    async function onButtonClick() {
        if (loading) return;
        loading = true;
        try {
            await download();
        } finally {
            loading = false;
        }
    }
</script>

<button
    id="download"
    title="Скачать документ"
    class="toolbarButton ng-star-inserted"
    disabled={loading}
    onclick={onButtonClick}
>
    {#if loading}
        <LoaderCircle color="#0f3269" class="reader-button-icon spin" size={16} />
    {:else}
        <Download color="#0f3269" class="reader-button-icon" size={16} />
    {/if}
</button>

<style>
    :global(.spin) {
        animation: spin 0.7s linear infinite;
    }

    @keyframes :global(spin) {
        to {
            transform: rotate(360deg);
        }
    }
</style>
