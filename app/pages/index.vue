<script setup lang="ts">
import {
  ClipboardCheck,
  CloudOff,
  Database,
  FileImage,
  Keyboard,
  Search,
  ShieldCheck,
  Zap,
} from 'lucide-vue-next'

import AppHeader from
  '~/components/layout/AppHeader.vue'

import HeroSection from
  '~/components/sections/HeroSection.vue'

import DownloadButton from
  '~/components/ui/DownloadButton.vue'

import type {
  ReleaseInfo,
} from '~/types/release'

const {
  locale,
  t,
} = useI18n()

useHead(() => ({
  htmlAttrs: {
    lang:
      locale.value === 'fr'
        ? 'fr-FR'
        : 'en-US',
  },
}))

useSeoMeta({
  title: () =>
    t('seo.title'),

  description: () =>
    t('seo.description'),

  ogTitle: () =>
    t('seo.ogTitle'),

  ogDescription: () =>
    t('seo.ogDescription'),

  ogType: 'website',

  twitterCard:
    'summary_large_image',
})

const {
  data: release,
  pending,
} = await useFetch<ReleaseInfo>(
  '/api/release',
  {
    key: 'cliph-latest-release',
  },
)

const features = computed(() => [
  {
    title: t(
      'features.items.history.title',
    ),
    description: t(
      'features.items.history.description',
    ),
    icon: Database,
  },
  {
    title: t(
      'features.items.search.title',
    ),
    description: t(
      'features.items.search.description',
    ),
    icon: Search,
  },
  {
    title: t(
      'features.items.content.title',
    ),
    description: t(
      'features.items.content.description',
    ),
    icon: FileImage,
  },
  {
    title: t(
      'features.items.shortcut.title',
    ),
    description: t(
      'features.items.shortcut.description',
    ),
    icon: Keyboard,
  },
  {
    title: t(
      'features.items.privacy.title',
    ),
    description: t(
      'features.items.privacy.description',
    ),
    icon: ShieldCheck,
  },
  {
    title: t(
      'features.items.native.title',
    ),
    description: t(
      'features.items.native.description',
    ),
    icon: Zap,
  },
])

const releaseUrl = computed(
  () =>
    release.value?.downloadUrl
    ?? 'https://github.com/Hen17Ry/cliph/releases',
)

const releaseNotesUrl = computed(
  () =>
    release.value?.releaseUrl
    ?? 'https://github.com/Hen17Ry/cliph/releases',
)

const version = computed(
  () =>
    release.value?.version
    ?? 'v0.1.0',
)

const totalDownloads = computed(
  () =>
    new Intl.NumberFormat(
      locale.value === 'fr'
        ? 'fr-FR'
        : 'en-US',
    ).format(
      release.value?.totalDownloads
      ?? 0,
    ),
)
</script>

<template>
  <main class="cliph-page">
    <AppHeader />

    <HeroSection
      :release="release ?? null"
      :pending="pending"
    />

    <section
      id="features"
      class="section-shell"
    >
      <div class="page-container">
        <div class="section-label">
          {{ t('features.label') }}
        </div>

        <div
          class="
            mt-7 grid gap-8
            lg:grid-cols-[0.8fr_1.2fr]
          "
        >
          <div>
            <h2
              class="
                max-w-130
                text-[clamp(2.5rem,5vw,4.8rem)]
                font-[720]
                leading-[0.98]
                tracking-[-0.06em]
              "
            >
              {{ t('features.title') }}
              <span class="text-white/28">
                {{ t('features.titleMuted') }}
              </span>
            </h2>
          </div>

          <p
            class="
              max-w-155
              self-end text-lg
              leading-8 text-white/46
              lg:justify-self-end
            "
          >
            {{ t('features.description') }}
          </p>
        </div>

        <div
          class="
            mt-16 grid gap-4
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          <article
            v-for="feature in features"
            :key="feature.title"
            class="
              glass-panel group
              min-h-62.5
              rounded-[26px] p-7
              transition duration-500
              hover:-translate-y-1
              hover:border-[#ff4a87]/25
            "
          >
            <div
              class="
                grid size-12 place-items-center
                rounded-[15px]
                border border-white/8
                bg-white/4.5
                transition
                group-hover:bg-[#ff4a87]/10
              "
            >
              <component
                :is="feature.icon"
                class="
                  size-5 text-white/65
                  transition
                  group-hover:text-[#ff6d9e]
                "
              />
            </div>

            <h3
              class="
                mt-8 text-xl font-bold
                tracking-[-0.035em]
              "
            >
              {{ feature.title }}
            </h3>

            <p
              class="
                mt-3 text-sm leading-7
                text-white/42
              "
            >
              {{ feature.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section
      id="usage"
      class="section-shell"
    >
      <div class="page-container">
        <div
          class="
            glass-panel overflow-hidden
            rounded-[34px]
            bg-linear-to-br
            from-[#4b071f]/60
            via-[#14090e]
            to-[#09090b]
            p-7 md:p-12 lg:p-16
          "
        >
          <div class="section-label">
            {{ t('usage.label') }}
          </div>

          <h2
            class="
              mt-7 max-w-212.5
              text-[clamp(2.7rem,6vw,6rem)]
              font-[730]
              leading-[0.94]
              tracking-[-0.065em]
            "
          >
            {{ t('usage.title') }}
            <span class="text-white/28">
              {{ t('usage.titleMuted') }}
            </span>
          </h2>

          <div
            class="
              mt-14 grid gap-4
              md:grid-cols-3
            "
          >
            <article
              class="
                rounded-3xl
                border border-white/8
                bg-black/25 p-6
              "
            >
              <ClipboardCheck
                class="
                  size-6 text-[#ff6d9e]
                "
              />

              <div
                class="
                  mt-8 text-xs font-bold
                  text-white/28
                "
              >
                01
              </div>

              <h3
                class="
                  mt-2 text-2xl font-bold
                "
              >
                {{ t('usage.copy.title') }}
              </h3>

              <p
                class="
                  mt-3 text-sm leading-7
                  text-white/42
                "
              >
                {{ t('usage.copy.description') }}
              </p>
            </article>

            <article
              class="
                rounded-3xl
                border border-white/8
                bg-black/25 p-6
              "
            >
              <Keyboard
                class="
                  size-6 text-[#ff6d9e]
                "
              />

              <div
                class="
                  mt-8 text-xs font-bold
                  text-white/28
                "
              >
                02
              </div>

              <h3
                class="
                  mt-2 text-2xl font-bold
                "
              >
                {{ t('usage.open.title') }}
              </h3>

              <p
                class="
                  mt-3 text-sm leading-7
                  text-white/42
                "
              >
                {{ t('usage.open.description') }}
              </p>
            </article>

            <article
              class="
                rounded-3xl
                border border-white/8
                bg-black/25 p-6
              "
            >
              <Zap
                class="
                  size-6 text-[#ff6d9e]
                "
              />

              <div
                class="
                  mt-8 text-xs font-bold
                  text-white/28
                "
              >
                03
              </div>

              <h3
                class="
                  mt-2 text-2xl font-bold
                "
              >
                {{ t('usage.reuse.title') }}
              </h3>

              <p
                class="
                  mt-3 text-sm leading-7
                  text-white/42
                "
              >
                {{ t('usage.reuse.description') }}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section
      id="technology"
      class="section-shell"
    >
      <div class="page-container">
        <div
          class="
            grid items-center gap-14
            lg:grid-cols-2
          "
        >
          <div>
            <div class="section-label">
              {{ t('technology.label') }}
            </div>

            <h2
              class="
                mt-7 text-[clamp(2.7rem,5vw,5rem)]
                font-[730]
                leading-[0.98]
                tracking-[-0.06em]
              "
            >
              {{ t('technology.title') }}
            </h2>

            <p
              class="
                mt-7 max-w-142.5
                text-base leading-8
                text-white/45
              "
            >
              {{ t('technology.description') }}
            </p>
          </div>

          <div
            class="
              grid grid-cols-2 gap-3
            "
          >
            <div
              v-for="technology in [
                'Rust',
                'GTK 4',
                'Libadwaita',
                'SQLite',
                'XDG Portal',
                'systemd',
              ]"
              :key="technology"
              class="
                glass-panel grid
                min-h-32.5
                place-items-center
                rounded-[23px] p-5
                text-center text-lg
                font-bold tracking-[-0.03em]
                text-white/72
              "
            >
              {{ technology }}
            </div>
          </div>
        </div>

        <div
          class="
            mt-20 grid gap-4
            md:grid-cols-2
          "
        >
          <div
            class="
              glass-panel rounded-[28px]
              p-8
            "
          >
            <CloudOff
              class="
                size-7 text-[#ff6d9e]
              "
            />

            <h3
              class="
                mt-8 text-3xl font-bold
                tracking-[-0.045em]
              "
            >
              {{ t('technology.noCloud.title') }}
            </h3>

            <p
              class="
                mt-4 max-w-130
                text-sm leading-7
                text-white/42
              "
            >
              {{ t('technology.noCloud.description') }}
            </p>
          </div>

          <div
            class="
              glass-panel rounded-[28px]
              p-8
            "
          >
            <Database
              class="
                size-7 text-[#ff6d9e]
              "
            />

            <h3
              class="
                mt-8 text-3xl font-bold
                tracking-[-0.045em]
              "
            >
              {{ t('technology.storage.title') }}
            </h3>

            <p
              class="
                mt-4 max-w-130
                text-sm leading-7
                text-white/42
              "
            >
              {{ t('technology.storage.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      id="download"
      class="
        section-shell pb-24
      "
    >
      <div class="page-container">
        <div
          class="
            relative overflow-hidden
            rounded-[36px]
            border border-white/10
            bg-[#0b0b0d]
            px-6 py-20
            text-center
            md:px-12 md:py-28
          "
        >
          <div
            class="
              absolute left-1/2 top-1/2
              z-0 size-162.5
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#b40e4d]/20
              blur-[100px]
            "
          />

          <div class="relative z-10">
            <div
              class="
                section-label justify-center
              "
            >
              {{ t('download.label') }}
            </div>

            <h2
              class="
                mx-auto mt-8
                max-w-225
                text-[clamp(3rem,7vw,7rem)]
                font-[740]
                leading-[0.9]
                tracking-[-0.07em]
              "
            >
              {{ t('download.title') }}
            </h2>

            <p
              class="
                mx-auto mt-7
                max-w-155
                text-base leading-8
                text-white/45
              "
            >
              {{ t('download.description') }}
            </p>

            <div
              class="
                mt-10 flex justify-center
              "
            >
              <DownloadButton
                :href="releaseUrl"
                :loading="pending"
                :label="
                  t(
                    'common.downloadVersion',
                    { version },
                  )
                "
              />
            </div>

            <div
              class="
                mt-8 flex flex-wrap
                justify-center gap-5
                text-xs text-white/35
              "
            >
              <span>
                {{ t('download.package') }}
              </span>

              <span>
                {{
                  t(
                    'download.downloads',
                    {
                      count:
                        totalDownloads,
                    },
                  )
                }}
              </span>

              <span>
                {{ t('download.license') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer
      class="
        border-t border-white/[0.07]
        py-10
      "
    >
      <div
        class="
          page-container flex
          flex-col gap-5
          text-sm text-white/35
          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        <p>
          © 2026 ClipH By Henry Gossou.
        </p>

        <div
          class="
            flex flex-wrap gap-5
          "
        >
          <a
            href="https://github.com/Hen17Ry/cliph"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/henrygossou/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white"
          >
            LinkedIn
          </a>

          <a
            :href="releaseNotesUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white"
          >
            {{ t('footer.releaseNotes') }}
          </a>
        </div>
      </div>
    </footer>
  </main>
</template>
