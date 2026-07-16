<script setup lang="ts">
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Download,
  FileCheck2,
  FileCode2,
  Info,
  Laptop,
  Package,
  ShieldCheck,
  Terminal,
} from 'lucide-vue-next'

import AppHeader from
  '~/components/layout/AppHeader.vue'

import type {
  ReleaseAsset,
  ReleaseInfo,
} from '~/types/release'

const {
  locale,
} = useI18n()

useSeoMeta({
  title: () =>
    locale.value === 'fr'
      ? 'Télécharger et installer ClipH'
      : 'Download and install ClipH',
  description: () =>
    locale.value === 'fr'
      ? 'Téléchargez ClipH pour Linux et suivez le guide d’installation Flatpak ou Debian.'
      : 'Download ClipH for Linux and follow the Flatpak or Debian installation guide.',
})

const {
  data: release,
  pending,
} = await useFetch<ReleaseInfo>(
  '/api/release',
  {
    key: 'cliph-installation-release',
  },
)

const isFrench = computed(
  () => locale.value === 'fr',
)

const version = computed(
  () => release.value?.version ?? 'v0.2.0',
)

const releaseUrl = computed(
  () =>
    release.value?.releaseUrl
    ?? 'https://github.com/Hen17Ry/cliph/releases/latest',
)

const copiedCommand = ref<string | null>(null)
const selectedDistribution = ref('ubuntu')

interface DistributionGuide {
  id: string
  name: string
  family: string
  status: 'tested' | 'expected' | 'partial'
  installFlatpak: string
  portalPackage?: string
  recommendation: string
}

const distributions = computed<DistributionGuide[]>(() => [
  {
    id: 'ubuntu',
    name: 'Ubuntu',
    family: 'Debian',
    status: 'tested',
    installFlatpak:
      'sudo apt update && sudo apt install flatpak xdg-desktop-portal xdg-desktop-portal-gnome',
    recommendation: isFrench.value
      ? 'Flatpak recommandé. Le paquet .deb est aussi disponible pour les versions compatibles.'
      : 'Flatpak recommended. The .deb package is also available for compatible versions.',
  },
  {
    id: 'debian',
    name: 'Debian',
    family: 'Debian',
    status: 'expected',
    installFlatpak:
      'sudo apt update && sudo apt install flatpak xdg-desktop-portal xdg-desktop-portal-gtk',
    recommendation: isFrench.value
      ? 'Flatpak recommandé pour éviter les écarts de versions GTK et Libadwaita.'
      : 'Flatpak is recommended to avoid GTK and Libadwaita version differences.',
  },
  {
    id: 'mint',
    name: 'Linux Mint',
    family: 'Debian',
    status: 'expected',
    installFlatpak:
      'sudo apt update && sudo apt install flatpak xdg-desktop-portal xdg-desktop-portal-gtk',
    recommendation: isFrench.value
      ? 'Flatpak est le choix conseillé. Le raccourci global reste à valider selon Cinnamon.'
      : 'Flatpak is recommended. The global shortcut still needs validation on Cinnamon.',
  },
  {
    id: 'fedora',
    name: 'Fedora Workstation',
    family: 'Fedora',
    status: 'expected',
    installFlatpak:
      'sudo dnf install flatpak xdg-desktop-portal xdg-desktop-portal-gnome',
    recommendation: isFrench.value
      ? 'Utilisez le Flatpak. Le paquet .deb ne convient pas à Fedora.'
      : 'Use Flatpak. The .deb package is not intended for Fedora.',
  },
  {
    id: 'kali',
    name: 'Kali Linux',
    family: 'Debian',
    status: 'partial',
    installFlatpak:
      'sudo apt update && sudo apt install flatpak xdg-desktop-portal xdg-desktop-portal-gtk',
    recommendation: isFrench.value
      ? 'L’application devrait fonctionner via Flatpak. Super + P et l’autostart restent à valider sous Xfce.'
      : 'The app should work through Flatpak. Super + P and autostart still need validation on Xfce.',
  },
  {
    id: 'arch',
    name: 'Arch Linux',
    family: 'Arch',
    status: 'expected',
    installFlatpak:
      'sudo pacman -S flatpak xdg-desktop-portal xdg-desktop-portal-gtk',
    recommendation: isFrench.value
      ? 'Utilisez le Flatpak x86_64.'
      : 'Use the x86_64 Flatpak package.',
  },
  {
    id: 'opensuse',
    name: 'openSUSE',
    family: 'SUSE',
    status: 'expected',
    installFlatpak:
      'sudo zypper install flatpak xdg-desktop-portal xdg-desktop-portal-gtk',
    recommendation: isFrench.value
      ? 'Utilisez le Flatpak x86_64.'
      : 'Use the x86_64 Flatpak package.',
  },
])

const activeDistribution = computed(
  () =>
    distributions.value.find(
      distribution =>
        distribution.id === selectedDistribution.value,
    ) ?? distributions.value[0],
)

const installFlatpakCommand = computed(
  () => {
    const filename =
      release.value?.assets.flatpak?.filename
      ?? 'ClipH-0.2.0-x86_64.flatpak'

    return `flatpak install --user ./${filename}`
  },
)

const verifyFlatpakCommand = computed(
  () => {
    const filename =
      release.value?.assets.flatpakChecksum?.filename
      ?? 'ClipH-0.2.0-x86_64.flatpak.sha256'

    return `sha256sum -c ${filename}`
  },
)

const verifyDebCommand = computed(
  () => {
    const filename =
      release.value?.assets.debChecksum?.filename
      ?? 'cliph_0.2.0_amd64.deb.sha256'

    return `sha256sum -c ${filename}`
  },
)

const installDebCommand = computed(
  () => {
    const filename =
      release.value?.assets.deb?.filename
      ?? 'cliph_0.2.0_amd64.deb'

    return `sudo apt install ./${filename}`
  },
)

function formatSize(
  asset: ReleaseAsset | null | undefined,
) {
  if (!asset?.size) {
    return '—'
  }

  return `${new Intl.NumberFormat(
    isFrench.value ? 'fr-FR' : 'en-US',
    {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    },
  ).format(asset.size / 1024 / 1024)} ${
    isFrench.value ? 'Mo' : 'MB'
  }`
}

async function copyCommand(command: string) {
  await navigator.clipboard.writeText(command)
  copiedCommand.value = command

  window.setTimeout(() => {
    if (copiedCommand.value === command) {
      copiedCommand.value = null
    }
  }, 1800)
}

function assetUrl(
  asset: ReleaseAsset | null | undefined,
) {
  return asset?.downloadUrl ?? releaseUrl.value
}

function statusLabel(status: DistributionGuide['status']) {
  if (isFrench.value) {
    return {
      tested: 'Testé sur Ubuntu 26.04 GNOME',
      expected: 'Compatibilité attendue — à valider',
      partial: 'Fonctionnalités à valider',
    }[status]
  }

  return {
    tested: 'Tested on Ubuntu 26.04 GNOME',
    expected: 'Expected compatibility — not certified yet',
    partial: 'Some features still need validation',
  }[status]
}
</script>

<template>
  <main class="cliph-page min-h-screen">
    <AppHeader />

    <section class="relative overflow-hidden pt-36 pb-16">
      <div class="hero-glow left-1/2 top-10 -translate-x-1/2" />

      <div class="page-container relative z-10 text-center">
        <div class="section-label justify-center">
          {{ isFrench ? 'Centre d’installation' : 'Installation center' }}
        </div>

        <h1
          class="
            mx-auto mt-7 max-w-240
            text-[clamp(3rem,7vw,6.8rem)]
            font-[750] leading-[0.92]
            tracking-[-0.07em]
          "
        >
          {{ isFrench ? 'Télécharger ClipH' : 'Download ClipH' }}
          <span class="text-gradient">{{ version }}</span>
        </h1>

        <p
          class="
            mx-auto mt-7 max-w-180
            text-base leading-8 text-white/50
          "
        >
          {{
            isFrench
              ? 'Choisissez le paquet adapté à votre distribution. Flatpak est recommandé pour la majorité des systèmes Linux x86_64.'
              : 'Choose the package that matches your distribution. Flatpak is recommended for most x86_64 Linux systems.'
          }}
        </p>

        <div
          class="
            mx-auto mt-8 flex max-w-200
            flex-wrap justify-center gap-3
            text-xs text-white/42
          "
        >
          <span class="rounded-full border border-white/10 bg-white/4 px-4 py-2">
            Linux x86_64
          </span>
          <span class="rounded-full border border-white/10 bg-white/4 px-4 py-2">
            Flatpak + Debian
          </span>
          <span class="rounded-full border border-white/10 bg-white/4 px-4 py-2">
            GPL-3.0-or-later
          </span>
          <span class="rounded-full border border-white/10 bg-white/4 px-4 py-2">
            Super + P
          </span>
        </div>
      </div>
    </section>

    <section class="section-shell pt-8">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <article
            class="
              glass-panel relative overflow-hidden
              rounded-[30px] border-[#ff4a87]/25
              p-7 md:p-9
            "
          >
            <div
              class="
                absolute right-5 top-5
                rounded-full bg-[#ff4a87]/12
                px-3 py-1.5 text-[10px]
                font-bold uppercase tracking-[0.12em]
                text-[#ff82aa]
              "
            >
              {{ isFrench ? 'Recommandé' : 'Recommended' }}
            </div>

            <Package class="size-8 text-[#ff6d9e]" />

            <h2 class="mt-8 text-4xl font-bold tracking-[-0.05em]">
              Flatpak
            </h2>

            <p class="mt-4 max-w-145 text-sm leading-7 text-white/45">
              {{
                isFrench
                  ? 'Le meilleur choix pour Ubuntu, Debian, Fedora, Kali, Linux Mint, Arch, openSUSE et les autres distributions disposant de Flatpak.'
                  : 'The best choice for Ubuntu, Debian, Fedora, Kali, Linux Mint, Arch, openSUSE and other distributions with Flatpak.'
              }}
            </p>

            <div class="mt-7 space-y-3 text-sm text-white/58">
              <div class="flex items-center gap-3">
                <CheckCircle2 class="size-4 text-[#ff6d9e]" />
                {{ isFrench ? 'Bibliothèques isolées du système' : 'System-independent libraries' }}
              </div>
              <div class="flex items-center gap-3">
                <CheckCircle2 class="size-4 text-[#ff6d9e]" />
                {{ isFrench ? 'Runtime GNOME récupéré automatiquement' : 'GNOME runtime downloaded automatically' }}
              </div>
              <div class="flex items-center gap-3">
                <CheckCircle2 class="size-4 text-[#ff6d9e]" />
                {{ isFrench ? 'Données isolées par utilisateur' : 'Per-user isolated data' }}
              </div>
            </div>

            <div
              class="
                mt-8 rounded-2xl border border-white/8
                bg-black/25 p-4 text-xs text-white/40
              "
            >
              <div class="font-semibold text-white/68">
                {{ release?.assets.flatpak?.filename ?? 'ClipH-0.2.0-x86_64.flatpak' }}
              </div>
              <div class="mt-1">
                {{ formatSize(release?.assets.flatpak) }} · x86_64
              </div>
            </div>

            <a
              :href="assetUrl(release?.assets.flatpak)"
              class="
                mt-6 inline-flex w-full items-center
                justify-center gap-3 rounded-full
                bg-white px-6 py-4
                text-sm font-bold text-black
                transition hover:bg-[#ffe9f1]
              "
            >
              <Download class="size-4" />
              {{ isFrench ? 'Télécharger le Flatpak' : 'Download Flatpak' }}
            </a>

            <a
              :href="assetUrl(release?.assets.flatpakChecksum)"
              class="
                mt-3 inline-flex w-full items-center
                justify-center gap-2 rounded-full
                border border-white/10 px-6 py-3.5
                text-xs font-semibold text-white/65
                transition hover:bg-white/5
              "
            >
              <FileCheck2 class="size-4" />
              {{ isFrench ? 'Télécharger l’empreinte SHA-256' : 'Download SHA-256 checksum' }}
            </a>
          </article>

          <article class="glass-panel rounded-[30px] p-7 md:p-9">
            <FileCode2 class="size-8 text-[#ff6d9e]" />

            <h2 class="mt-8 text-4xl font-bold tracking-[-0.05em]">
              Debian `.deb`
            </h2>

            <p class="mt-4 max-w-145 text-sm leading-7 text-white/45">
              {{
                isFrench
                  ? 'Paquet natif destiné à Ubuntu, Debian et leurs dérivées compatibles. Il dépend davantage des versions de bibliothèques présentes sur le système.'
                  : 'Native package for compatible Ubuntu, Debian and derivatives. It depends more heavily on the libraries available on the system.'
              }}
            </p>

            <div class="mt-7 space-y-3 text-sm text-white/58">
              <div class="flex items-center gap-3">
                <CheckCircle2 class="size-4 text-[#ff6d9e]" />
                {{ isFrench ? 'Installation avec APT' : 'APT installation' }}
              </div>
              <div class="flex items-center gap-3">
                <CheckCircle2 class="size-4 text-[#ff6d9e]" />
                {{ isFrench ? 'Service utilisateur systemd' : 'systemd user service' }}
              </div>
              <div class="flex items-center gap-3">
                <AlertTriangle class="size-4 text-amber-300" />
                {{ isFrench ? 'Non destiné à Fedora, Arch ou openSUSE' : 'Not intended for Fedora, Arch or openSUSE' }}
              </div>
            </div>

            <div
              class="
                mt-8 rounded-2xl border border-white/8
                bg-black/25 p-4 text-xs text-white/40
              "
            >
              <div class="font-semibold text-white/68">
                {{ release?.assets.deb?.filename ?? 'cliph_0.2.0_amd64.deb' }}
              </div>
              <div class="mt-1">
                {{ formatSize(release?.assets.deb) }} · amd64
              </div>
            </div>

            <a
              :href="assetUrl(release?.assets.deb)"
              class="
                mt-6 inline-flex w-full items-center
                justify-center gap-3 rounded-full
                border border-white/14 bg-white/5
                px-6 py-4 text-sm font-bold
                text-white transition hover:bg-white/9
              "
            >
              <Download class="size-4" />
              {{ isFrench ? 'Télécharger le .deb' : 'Download .deb' }}
            </a>

            <div class="mt-3 grid gap-3 sm:grid-cols-2">
              <a
                :href="assetUrl(release?.assets.debChecksum)"
                class="
                  inline-flex items-center justify-center
                  gap-2 rounded-full border
                  border-white/10 px-4 py-3.5
                  text-xs font-semibold text-white/65
                  transition hover:bg-white/5
                "
              >
                <FileCheck2 class="size-4" />
                SHA-256
              </a>
              <a
                :href="assetUrl(release?.assets.installer)"
                class="
                  inline-flex items-center justify-center
                  gap-2 rounded-full border
                  border-white/10 px-4 py-3.5
                  text-xs font-semibold text-white/65
                  transition hover:bg-white/5
                "
              >
                <Terminal class="size-4" />
                install-cliph.sh
              </a>
            </div>
          </article>
        </div>

        <div
          class="
            mt-5 flex items-start gap-3
            rounded-2xl border border-amber-300/15
            bg-amber-300/5 p-5
            text-sm leading-7 text-white/55
          "
        >
          <AlertTriangle class="mt-1 size-5 shrink-0 text-amber-300" />
          <p>
            {{
              isFrench
                ? 'N’installez pas le Flatpak et le .deb en même temps. Deux instances pourraient démarrer en arrière-plan et entrer en conflit sur le raccourci Super + P.'
                : 'Do not install the Flatpak and .deb at the same time. Two background instances could conflict over the Super + P shortcut.'
            }}
          </p>
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="section-label">
          {{ isFrench ? 'Guide par distribution' : 'Distribution guide' }}
        </div>

        <div class="mt-7 grid gap-7 lg:grid-cols-[0.7fr_1.3fr]">
          <div class="glass-panel rounded-[28px] p-5">
            <label
              for="distribution"
              class="text-sm font-semibold text-white/72"
            >
              {{ isFrench ? 'Votre distribution Linux' : 'Your Linux distribution' }}
            </label>

            <select
              id="distribution"
              v-model="selectedDistribution"
              class="
                mt-4 w-full rounded-2xl
                border border-white/10
                bg-[#101014] px-4 py-3.5
                text-sm text-white outline-none
                focus:border-[#ff4a87]/50
              "
            >
              <option
                v-for="distribution in distributions"
                :key="distribution.id"
                :value="distribution.id"
              >
                {{ distribution.name }}
              </option>
            </select>

            <div class="mt-6 rounded-2xl bg-white/[0.035] p-4">
              <div class="text-xs uppercase tracking-[0.12em] text-white/30">
                {{ activeDistribution?.family }}
              </div>
              <div class="mt-2 text-sm font-semibold text-white/70">
                {{ statusLabel(activeDistribution?.status ?? 'expected') }}
              </div>
              <p class="mt-3 text-sm leading-7 text-white/42">
                {{ activeDistribution?.recommendation }}
              </p>
            </div>
          </div>

          <div class="space-y-4">
            <div class="glass-panel rounded-[24px] p-5 md:p-6">
              <div class="flex items-center gap-3">
                <Laptop class="size-5 text-[#ff6d9e]" />
                <h3 class="text-lg font-bold">
                  1. {{ isFrench ? 'Installer Flatpak et le portail' : 'Install Flatpak and the portal' }}
                </h3>
              </div>
              <div class="mt-4 flex gap-3 rounded-2xl bg-black/35 p-4">
                <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                  {{ activeDistribution?.installFlatpak }}
                </code>
                <button
                  type="button"
                  class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                  @click="copyCommand(activeDistribution?.installFlatpak ?? '')"
                >
                  <CheckCircle2
                    v-if="copiedCommand === activeDistribution?.installFlatpak"
                    class="size-4 text-emerald-300"
                  />
                  <ClipboardCopy v-else class="size-4 text-white/55" />
                </button>
              </div>
            </div>

            <div class="glass-panel rounded-[24px] p-5 md:p-6">
              <div class="flex items-center gap-3">
                <ShieldCheck class="size-5 text-[#ff6d9e]" />
                <h3 class="text-lg font-bold">
                  2. {{ isFrench ? 'Vérifier le téléchargement' : 'Verify the download' }}
                </h3>
              </div>
              <div class="mt-4 flex gap-3 rounded-2xl bg-black/35 p-4">
                <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                  {{ verifyFlatpakCommand }}
                </code>
                <button
                  type="button"
                  class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                  @click="copyCommand(verifyFlatpakCommand)"
                >
                  <CheckCircle2
                    v-if="copiedCommand === verifyFlatpakCommand"
                    class="size-4 text-emerald-300"
                  />
                  <ClipboardCopy v-else class="size-4 text-white/55" />
                </button>
              </div>
              <p class="mt-3 text-xs text-white/35">
                {{ isFrench ? 'Le résultat attendu se termine par : OK' : 'The expected result ends with: OK' }}
              </p>
            </div>

            <div class="glass-panel rounded-[24px] p-5 md:p-6">
              <div class="flex items-center gap-3">
                <Package class="size-5 text-[#ff6d9e]" />
                <h3 class="text-lg font-bold">
                  3. {{ isFrench ? 'Installer ClipH' : 'Install ClipH' }}
                </h3>
              </div>
              <div class="mt-4 flex gap-3 rounded-2xl bg-black/35 p-4">
                <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                  {{ installFlatpakCommand }}
                </code>
                <button
                  type="button"
                  class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                  @click="copyCommand(installFlatpakCommand)"
                >
                  <CheckCircle2
                    v-if="copiedCommand === installFlatpakCommand"
                    class="size-4 text-emerald-300"
                  />
                  <ClipboardCopy v-else class="size-4 text-white/55" />
                </button>
              </div>
            </div>

            <div class="glass-panel rounded-[24px] p-5 md:p-6">
              <div class="flex items-center gap-3">
                <Terminal class="size-5 text-[#ff6d9e]" />
                <h3 class="text-lg font-bold">
                  4. {{ isFrench ? 'Lancer ClipH' : 'Launch ClipH' }}
                </h3>
              </div>
              <div class="mt-4 flex gap-3 rounded-2xl bg-black/35 p-4">
                <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                  flatpak run com.cliph.ClipH
                </code>
                <button
                  type="button"
                  class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                  @click="copyCommand('flatpak run com.cliph.ClipH')"
                >
                  <CheckCircle2
                    v-if="copiedCommand === 'flatpak run com.cliph.ClipH'"
                    class="size-4 text-emerald-300"
                  />
                  <ClipboardCopy v-else class="size-4 text-white/55" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="glass-panel rounded-[28px] p-7">
            <Info class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Prérequis' : 'Requirements' }}
            </h2>
            <ul class="mt-6 space-y-4 text-sm leading-7 text-white/48">
              <li>• {{ isFrench ? 'Un ordinateur Linux x86_64 / amd64.' : 'An x86_64 / amd64 Linux computer.' }}</li>
              <li>• {{ isFrench ? 'Une session graphique Wayland ou X11.' : 'A Wayland or X11 graphical session.' }}</li>
              <li>• {{ isFrench ? 'Flatpak installé pour le paquet recommandé.' : 'Flatpak installed for the recommended package.' }}</li>
              <li>• {{ isFrench ? 'Une connexion Internet au premier lancement si le runtime GNOME manque.' : 'An Internet connection during first installation if the GNOME runtime is missing.' }}</li>
              <li>• {{ isFrench ? 'Un portail XDG compatible pour Super + P et l’autostart.' : 'A compatible XDG portal for Super + P and autostart.' }}</li>
            </ul>
          </div>

          <div class="glass-panel rounded-[28px] p-7">
            <ShieldCheck class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Premier lancement' : 'First launch' }}
            </h2>
            <p class="mt-5 text-sm leading-7 text-white/48">
              {{
                isFrench
                  ? 'Votre bureau peut demander l’autorisation d’utiliser le raccourci global, de fonctionner en arrière-plan et de démarrer automatiquement. Acceptez ces autorisations pour profiter de l’expérience complète.'
                  : 'Your desktop may ask for permission to use the global shortcut, run in the background and start automatically. Allow them for the complete experience.'
              }}
            </p>
            <div class="mt-6 rounded-2xl border border-[#ff4a87]/18 bg-[#ff4a87]/6 p-5">
              <div class="text-sm font-bold text-white/78">Super + P</div>
              <p class="mt-2 text-xs leading-6 text-white/42">
                {{ isFrench ? 'Affiche ou masque ClipH depuis n’importe quelle application.' : 'Shows or hides ClipH from any application.' }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-shell pb-24">
      <div class="page-container">
        <div class="section-label">
          {{ isFrench ? 'Installation Debian rapide' : 'Quick Debian installation' }}
        </div>

        <div class="mt-7 glass-panel rounded-[30px] p-7 md:p-9">
          <p class="max-w-190 text-sm leading-7 text-white/48">
            {{
              isFrench
                ? 'Pour Ubuntu ou Debian compatibles, vous pouvez utiliser le paquet natif. Téléchargez le .deb et son empreinte, puis exécutez les commandes suivantes dans le dossier de téléchargement.'
                : 'On compatible Ubuntu or Debian systems, you can use the native package. Download the .deb and its checksum, then run these commands from the download directory.'
            }}
          </p>

          <div class="mt-7 grid gap-4 lg:grid-cols-2">
            <div class="rounded-2xl bg-black/35 p-5">
              <div class="text-xs uppercase tracking-[0.12em] text-white/28">
                {{ isFrench ? 'Vérifier' : 'Verify' }}
              </div>
              <code class="mt-3 block overflow-x-auto text-xs leading-6 text-white/62">
                {{ verifyDebCommand }}
              </code>
            </div>
            <div class="rounded-2xl bg-black/35 p-5">
              <div class="text-xs uppercase tracking-[0.12em] text-white/28">
                {{ isFrench ? 'Installer' : 'Install' }}
              </div>
              <code class="mt-3 block overflow-x-auto text-xs leading-6 text-white/62">
                {{ installDebCommand }}
              </code>
            </div>
          </div>
        </div>

        <div class="mt-12 text-center">
          <NuxtLink
            to="/docs/getting-started"
            class="
              inline-flex items-center gap-3
              rounded-full border border-white/12
              bg-white/5 px-7 py-4
              text-sm font-bold text-white
              transition hover:bg-white/9
            "
          >
            {{ isFrench ? 'Lire le guide complet de prise en main' : 'Read the complete getting started guide' }}
          </NuxtLink>
        </div>

        <div class="mt-10 text-center text-xs text-white/30">
          <span v-if="pending">
            {{ isFrench ? 'Chargement des fichiers de la release…' : 'Loading release files…' }}
          </span>
          <a
            v-else
            :href="releaseUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-white"
          >
            {{ isFrench ? 'Voir tous les fichiers sur GitHub' : 'View all files on GitHub' }}
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
