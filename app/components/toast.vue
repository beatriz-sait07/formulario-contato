<template>
    <div class="z-10 w-1/2 py-3 px-5 rounded-lg flex absolute top-4 gap-4" :class="`toast ${props.type}
    ${props.type === 'success' ? 'bg-green-900 text-gray-100' : ''}
    ${props.type === 'error' ? 'bg-red-900 text-gray-100' : ''}
    ${props.type === 'warning' ? 'bg-yellow-800 text-gray-100' : ''}
    `">
        <div v-if="props.hasIcon"
            class="toast-icon rounded-full border-2 border-white flex items-center justify-center shrink-0"
            :class="props.type === 'warning' ? 'w-7 h-7' : 'w-6 h-6'">
            <LucideX v-if="props.type === 'error'" class="size-4 text-gray-100" />
            <LucideCheck v-else-if="props.type === 'success'" class="size-4 text-gray-100" />
            <LucideAlertTriangle v-else-if="props.type === 'warning'" class="size-4 text-gray-100" />
        </div>
        <div class="flex flex-col gap-1 items-start justify-center">
            <p v-if="props.title" class="font-bold text-sm">{{ props.title }}</p>
            <p class="text-xs">{{ props.message }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
interface IToast {
    message: string;
    title?: string;
    type: 'success' | 'error' | 'warning';
    hasIcon?: boolean;
}

const props = withDefaults(defineProps<IToast>(), {
    hasIcon: false
});

</script>
