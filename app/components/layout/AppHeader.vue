<script setup lang="ts">
import {
  Github,
  Menu,
  X,
} from 'lucide-vue-next'

import AppLogo from
  '~/components/ui/AppLogo.vue'

const menuIsOpen = ref(false)

const {
  locale,
  setLocale,
  t,
} = useI18n()

const navigation = computed(() => [
  {
    label: t('nav.features'),
    href: '/#features',
  },
  {
    label: t('nav.usage'),
    href: '/#usage',
  },
  {
    label: t('nav.technology'),
    href: '/#technology',
  },
  {
    label: t('nav.download'),
    href: '/download',
  },
])

const targetLocale = computed<'fr' | 'en'>(
  () =>
    locale.value === 'fr'
      ? 'en'
      : 'fr',
)

const languageButtonLabel = computed(
  () =>
    targetLocale.value.toUpperCase(),
)

const languageButtonAriaLabel = computed(
  () =>
    targetLocale.value === 'en'
      ? t('aria.switchEnglish')
      : t('aria.switchFrench'),
)

function closeMenu() {
  menuIsOpen.value = false
}

async function switchLanguage() {
  await setLocale(targetLocale.value)
  closeMenu()
}
</script>

<template>
  <header
    class="
      fixed inset-x-0 top-0 z-50
      px-4 pt-4 md:pt-6
    "
  >
    <nav
      class="
        glass-panel mx-auto flex min-h-16
        max-w-260 items-center
        justify-between rounded-full
        px-4 md:px-6
      "
      :aria-label="t('aria.navigation')"
    >
      <NuxtLink
        to="/"
        :aria-label="t('aria.home')"
        @click="closeMenu"
      >
        <AppLogo />
      </NuxtLink>

      <div
        class="
          hidden items-center gap-1
          lg:flex
        "
      >
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          class="
            rounded-full px-4 py-2
            text-[13px] font-medium
            text-white/58
            transition
            hover:bg-white/5 hover:text-white
          "
        >
          {{ item.label }}
        </a>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="
            grid h-10 min-w-10 place-items-center
            rounded-full border border-white/10
            px-3 text-xs font-bold
            text-white/65 transition
            hover:bg-white/7 hover:text-white
          "
          :aria-label="languageButtonAriaLabel"
          :title="languageButtonAriaLabel"
          @click="switchLanguage"
        >
          {{ languageButtonLabel }}
        </button>

        <a
          href="https://github.com/Hen17Ry/cliph"
          target="_blank"
          rel="noopener noreferrer"
          class="
            grid size-10 place-items-center
            rounded-full text-white/65
            transition
            hover:bg-white/7 hover:text-white
          "
          :aria-label="t('aria.github')"
        >
          <Github class="size-4.5" />
        </a>

        <NuxtLink
          to="/download"
          class="
            hidden rounded-full bg-white
            px-5 py-2.5 text-[13px]
            font-bold text-black
            transition hover:bg-[#ffe9f1]
            sm:inline-flex
          "
        >
          {{ t('nav.download') }}
        </NuxtLink>

        <button
          type="button"
          class="
            grid size-10 place-items-center
            rounded-full text-white/75
            transition hover:bg-white/7
            lg:hidden
          "
          :aria-label="
            menuIsOpen
              ? t('aria.closeMenu')
              : t('aria.openMenu')
          "
          :aria-expanded="menuIsOpen"
          @click="menuIsOpen = !menuIsOpen"
        >
          <X
            v-if="menuIsOpen"
            class="size-5"
          />

          <Menu
            v-else
            class="size-5"
          />
        </button>
      </div>
    </nav>

    <div
      v-if="menuIsOpen"
      class="
        glass-panel mx-auto mt-3
        flex max-w-260
        flex-col rounded-[26px] p-3
        lg:hidden
      "
    >
      <a
        v-for="item in navigation"
        :key="item.href"
        :href="item.href"
        class="
          rounded-2xl px-5 py-4
          text-sm font-medium
          text-white/70
          hover:bg-white/6 hover:text-white
        "
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>
