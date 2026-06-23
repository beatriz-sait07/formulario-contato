<template>
    <button class="w-full bg-transparent border border-[#0a7f67] rounded-md px-4 py-2 grid items-start gap-2 justify-center grid-cols-[auto_1fr]
        hover:bg-[#0a7f67]/10 transition-colors duration-200 text-sm text-[#2E4647]" :id="`botao-radio-${id}`">
        <article class="w-3 h-3 border border-1 border-[#0a7f67] p-2 rounded-full" :class="{ 'bg-[#0a7f67]': isAtivo }">
        </article>
        <p class="text-start">{{ label }}</p>
    </button>
</template>

<script setup lang="ts">
defineProps<{
    label: string,
    isAtivo: boolean,
    id: number
}>()

function handleClick() {
    // Lógica para lidar com o clique no botão de rádio

}
</script>
<style scoped></style>