<template>
    <button type="button"
        class="w-full bg-transparent border border-[#0a7f67] rounded-md px-4 py-2 grid gap-2 justify-center grid-cols-[auto_1fr] items-center hover:bg-[#0a7f67]/10 transition-colors duration-200 text-sm text-[#2E4647]"
        :id="`botao-radio-${id}`" @click="emit('select', id)">
        <section class="w-5 h-5 shrink-0 border border-[#0a7f67] rounded-full flex items-center justify-center">
            <article class="w-2.5 h-2.5 rounded-full transition-colors duration-200"
                :class="isAtivo ? 'bg-[#0a7f67] ' : 'bg-transparent'" />
        </section>

        <p class="text-start">
            {{ label }}
        </p>
    </button>
</template>

<script setup lang="ts">
defineProps<{
    label: string,
    isAtivo: boolean,
    id: number
}>()

const emit = defineEmits<{
    select: [id: number]
}>()
</script>
<style scoped></style>