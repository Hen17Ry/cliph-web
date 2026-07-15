<script setup lang="ts">
import {
  Braces,
  Check,
  Clipboard,
  FileText,
  Image,
  Search,
  ShieldCheck,
  Smile,
} from 'lucide-vue-next'

import DownloadButton from
  '~/components/ui/DownloadButton.vue'

import type {
  ReleaseInfo,
} from '~/types/release'

const props = defineProps<{
  release: ReleaseInfo | null
  pending: boolean
}>()

const {
  locale,
  t,
} = useI18n()

const releaseUrl = computed(
  () =>
    props.release?.downloadUrl
    ?? 'https://github.com/Hen17Ry/cliph/releases',
)

const version = computed(
  () =>
    props.release?.version
    ?? 'v0.1.0',
)

const numberLocale = computed(
  () =>
    locale.value === 'fr'
      ? 'fr-FR'
      : 'en-US',
)

const downloadCount = computed(
  () =>
    new Intl.NumberFormat(
      numberLocale.value,
    ).format(
      props.release?.totalDownloads
      ?? 0,
    ),
)

const formattedSize = computed(() => {
  const size =
    props.release?.size
    ?? 0

  if (!size) {
    return t('hero.preview.package')
  }

  const megabytes =
    size
    / 1024
    / 1024

  const formattedMegabytes =
    new Intl.NumberFormat(
      numberLocale.value,
      {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      },
    ).format(megabytes)

  return `${formattedMegabytes} ${t(
    'hero.preview.sizeUnit',
  )}`
})

const historyItems = computed(() => [
  {
    type: t(
      'hero.preview.items.textType',
    ),
    value: t(
      'hero.preview.items.textValue',
    ),
    icon: Clipboard,
    time: t(
      'hero.preview.items.now',
    ),
  },
  {
    type: t(
      'hero.preview.items.linkType',
    ),
    value:
      'https://github.com/Hen17Ry/cliph',
    icon: Search,
    time: '2 min',
  },
  {
    type: t(
      'hero.preview.items.imageType',
    ),
    value: t(
      'hero.preview.items.imageValue',
    ),
    icon: Image,
    time: '8 min',
  },
  {
    type: t(
      'hero.preview.items.fileType',
    ),
    value: t(
      'hero.preview.items.fileValue',
    ),
    icon: FileText,
    time: '14 min',
  },
])
</script>

<template>
  <section
    id="top"
    class="
      relative flex min-h-screen
      items-center overflow-hidden
      pt-32 pb-20
    "
  >
    <div
      class="
        hero-glow
        left-1/2 top-[12%]
        -translate-x-1/2
      "
    />

    <div
      class="
        pointer-events-none absolute
        left-[8%] top-40
        size-2 rounded-full
        bg-[#ff4a87]
        shadow-[0_0_24px_8px_rgba(255,74,135,0.4)]
      "
    />

    <div
      class="
        page-container relative
        grid items-center gap-16
        lg:grid-cols-[1.03fr_0.97fr]
        lg:gap-14
      "
    >
      <div class="relative z-10">
        <div
          class="
            fade-up mb-7 inline-flex
            items-center gap-2
            rounded-full border
            border-white/10
            bg-white/4.5
            px-3.5 py-2
            text-[11px] font-semibold
            uppercase tracking-[0.13em]
            text-white/65
            backdrop-blur-xl
          "
        >
          <span
            class="
              relative flex size-2
            "
          >
            <span
              class="
                absolute inline-flex
                size-full animate-ping
                rounded-full
                bg-[#ff4a87]/70
              "
            />

            <span
              class="
                relative inline-flex
                size-2 rounded-full
                bg-[#ff4a87]
              "
            />
          </span>

          {{ t('hero.badge') }}

          <span class="text-white/25">
            •
          </span>

          {{ version }}
        </div>

        <h1
          class="
            fade-up fade-up-delay-1
            max-w-190
            text-[clamp(3.4rem,7.5vw,7rem)]
            font-[750]
            leading-[0.91]
            tracking-[-0.072em]
            text-white
          "
        >
          {{ t('hero.titleBefore') }}
          <span class="text-gradient">
            {{ t('hero.titleAccent') }}
          </span>

          <br>

          {{ t('hero.titleAfter') }}
        </h1>

        <p
          class="
            fade-up fade-up-delay-2
            mt-8 max-w-152.5
            text-[clamp(1rem,1.35vw,1.18rem)]
            leading-8 text-white/52
          "
        >
          {{ t('hero.description') }}
        </p>

        <div
          class="
            fade-up fade-up-delay-3
            mt-9 flex flex-col
            items-start gap-4
            sm:flex-row sm:items-center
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

          <a
            href="#features"
            class="
              inline-flex items-center
              gap-2 rounded-full
              px-5 py-4
              text-sm font-semibold
              text-white/64
              transition
              hover:bg-white/5
              hover:text-white
            "
          >
            {{ t('hero.discover') }}

            <span
              aria-hidden="true"
              class="
                transition-transform
                group-hover:translate-x-1
              "
            >
              ↓
            </span>
          </a>
        </div>

        <div
          class="
            fade-up fade-up-delay-4
            mt-9 flex flex-wrap
            items-center gap-x-6
            gap-y-3 text-[12px]
            text-white/38
          "
        >
          <span
            class="inline-flex items-center gap-2"
          >
            <Check
              class="
                size-3.5
                text-[#ff5c92]
              "
            />

            {{ t('hero.ubuntuDebian') }}
          </span>

          <span
            class="inline-flex items-center gap-2"
          >
            <ShieldCheck
              class="
                size-3.5
                text-[#ff5c92]
              "
            />

            {{ t('hero.localData') }}
          </span>

          <span
            class="inline-flex items-center gap-2"
          >
            <Braces
              class="
                size-3.5
                text-[#ff5c92]
              "
            />

            {{ t('hero.openSource') }}
          </span>
        </div>
      </div>

      <div
        class="
          fade-up fade-up-delay-3
          relative mx-auto w-full
          max-w-147.5
          lg:max-w-none
        "
      >
        <div
          class="
            absolute -inset-10 -z-10
            rounded-full
            bg-[#b40e4d]/15
            blur-[70px]
          "
        />

        <div
          class="
            glass-panel relative
            overflow-hidden
            rounded-[30px] p-3
            shadow-[0_45px_140px_rgba(0,0,0,0.65)]
          "
        >
          <div
            class="
              overflow-hidden
              rounded-[23px]
              border border-white/7.5
              bg-[#0b0b0e]
            "
          >
            <div
              class="
                flex h-14.5
                items-center
                justify-between
                border-b border-white/[0.07]
                px-5
              "
            >
              <div
                class="
                  flex items-center gap-2
                "
              >
                <span
                  class="
                    size-2.5 rounded-full
                    bg-[#ff5f57]
                  "
                />

                <span
                  class="
                    size-2.5 rounded-full
                    bg-[#febc2e]
                  "
                />

                <span
                  class="
                    size-2.5 rounded-full
                    bg-[#28c840]
                  "
                />
              </div>

              <span
                class="
                  text-[11px] font-semibold
                  tracking-[0.12em]
                  text-white/32
                "
              >
                CLIPH
              </span>

              <div class="w-13" />
            </div>

            <div class="p-4 md:p-5">
              <div
                class="
                  flex items-center gap-3
                  rounded-[17px]
                  border border-white/[0.07]
                  bg-white/[0.035]
                  px-4 py-3.5
                "
              >
                <Search
                  class="
                    size-4
                    text-white/38
                  "
                />

                <span
                  class="
                    flex-1 text-[13px]
                    text-white/28
                  "
                >
                  {{ t('hero.preview.search') }}
                </span>

                <kbd
                  class="
                    rounded-md border
                    border-white/10
                    bg-black/35
                    px-2 py-1
                    text-[10px]
                    text-white/35
                  "
                >
                  Super H
                </kbd>
              </div>

              <div
                class="
                  mt-4 flex items-center
                  justify-between
                "
              >
                <div
                  class="
                    flex gap-1 rounded-full
                    border border-white/6
                    bg-white/2.5
                    p-1
                  "
                >
                  <button
                    type="button"
                    class="
                      rounded-full bg-white
                      px-3 py-1.5
                      text-[10px] font-bold
                      text-black
                    "
                  >
                    {{ t('hero.preview.history') }}
                  </button>

                  <button
                    type="button"
                    class="
                      rounded-full px-3
                      py-1.5 text-[10px]
                      font-medium text-white/35
                    "
                  >
                    {{ t('hero.preview.emojis') }}
                  </button>
                </div>

                <Smile
                  class="
                    size-4
                    text-white/24
                  "
                />
              </div>

              <div class="mt-4 space-y-2.5">
                <div
                  v-for="(
                    item,
                    index
                  ) in historyItems"
                  :key="item.value"
                  class="
                    group flex items-center
                    gap-3 rounded-[17px]
                    border border-white/5.5
                    bg-white/2.5
                    p-3.5 transition
                    hover:border-[#ff4a87]/25
                    hover:bg-[#ff4a87]/4.5
                  "
                  :class="
                    index === 0
                      ? 'border-[#ff4a87]/25 bg-[#ff4a87]/5.5'
                      : ''
                  "
                >
                  <div
                    class="
                      grid size-10 shrink-0
                      place-items-center
                      rounded-[13px]
                      border border-white/[0.07]
                      bg-white/4.5
                    "
                  >
                    <component
                      :is="item.icon"
                      class="
                        size-4.25
                        text-white/60
                      "
                    />
                  </div>

                  <div
                    class="
                      min-w-0 flex-1
                    "
                  >
                    <div
                      class="
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.12em]
                        text-[#ff6c9d]/70
                      "
                    >
                      {{ item.type }}
                    </div>

                    <div
                      class="
                        mt-1 truncate
                        text-[12px]
                        text-white/68
                      "
                    >
                      {{ item.value }}
                    </div>
                  </div>

                  <span
                    class="
                      shrink-0 text-[9px]
                      text-white/22
                    "
                  >
                    {{ item.time }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="
            glass-panel absolute
            -bottom-6 -left-6
            hidden rounded-[19px]
            px-5 py-4
            shadow-2xl sm:block
          "
        >
          <div
            class="
              text-[9px] font-semibold
              uppercase tracking-[0.14em]
              text-white/30
            "
          >
            {{ t('hero.preview.downloads') }}
          </div>

          <div
            class="
              mt-1 text-2xl
              font-bold tracking-[-0.04em]
              text-white
            "
          >
            {{ downloadCount }}
          </div>
        </div>

        <div
          class="
            glass-panel absolute
            -right-5 top-20
            hidden rounded-[18px]
            px-4 py-3
            sm:block
          "
        >
          <div
            class="
              flex items-center gap-2
              text-[10px] font-semibold
              text-white/55
            "
          >
            <span
              class="
                size-2 rounded-full
                bg-[#36d678]
                shadow-[0_0_10px_rgba(54,214,120,0.6)]
              "
            />

            {{ formattedSize }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
