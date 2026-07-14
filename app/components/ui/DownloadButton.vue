<script setup lang="ts">
import {
  ArrowDownToLine,
  LoaderCircle,
} from 'lucide-vue-next'

withDefaults(
  defineProps<{
    href: string
    label?: string
    loading?: boolean
    compact?: boolean
  }>(),
  {
    label: 'Télécharger ClipH',
    loading: false,
    compact: false,
  },
)
</script>

<template>
  <a
    :href="href"
    class="
      group inline-flex items-center justify-center
      rounded-full border border-white/15
      bg-white text-[#09090b]
      shadow-[0_16px_50px_rgba(255,255,255,0.12)]
      transition duration-300
      hover:-translate-y-0.5 hover:bg-[#fff4f8]
      hover:shadow-[0_20px_60px_rgba(255,47,114,0.24)]
      focus-visible:outline-none
      focus-visible:ring-2
      focus-visible:ring-[#ff4a87]
      focus-visible:ring-offset-4
      focus-visible:ring-offset-black
    "
    :class="
      compact
        ? 'gap-2 px-5 py-2.5 text-[13px] font-bold'
        : 'gap-3 px-7 py-4 text-[15px] font-bold'
    "
  >
    <LoaderCircle
      v-if="loading"
      class="size-4 animate-spin"
    />

    <ArrowDownToLine
      v-else
      class="
        size-4 transition-transform duration-300
        group-hover:translate-y-0.5
      "
    />

    <span>{{ label }}</span>
  </a>
</template>
