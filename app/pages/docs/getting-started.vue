<script setup lang="ts">
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  Keyboard,
  PackageCheck,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-vue-next'

import AppHeader from
  '~/components/layout/AppHeader.vue'

const {
  locale,
} = useI18n()

const isFrench = computed(
  () => locale.value === 'fr',
)

useSeoMeta({
  title: () =>
    isFrench.value
      ? 'Guide de prise en main ClipH'
      : 'ClipH getting started guide',
  description: () =>
    isFrench.value
      ? 'Installez, configurez et utilisez ClipH rapidement sur Linux.'
      : 'Install, configure and use ClipH quickly on Linux.',
})

const copiedCommand = ref<string | null>(null)

async function copyCommand(command: string) {
  await navigator.clipboard.writeText(command)
  copiedCommand.value = command

  window.setTimeout(() => {
    if (copiedCommand.value === command) {
      copiedCommand.value = null
    }
  }, 1800)
}

const setupSteps = computed(() => [
  {
    number: '01',
    icon: FileText,
    title: isFrench.value
      ? 'Téléchargez le bon paquet'
      : 'Download the right package',
    description: isFrench.value
      ? 'Choisissez le Flatpak pour la majorité des distributions Linux x86_64. Utilisez le .deb uniquement sur Ubuntu, Debian ou une dérivée compatible.'
      : 'Choose Flatpak for most x86_64 Linux distributions. Use the .deb only on compatible Ubuntu, Debian or derivatives.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: isFrench.value
      ? 'Vérifiez l’empreinte SHA-256'
      : 'Verify the SHA-256 checksum',
    description: isFrench.value
      ? 'Cette vérification confirme que le téléchargement est complet et identique au fichier publié.'
      : 'This confirms that the download is complete and matches the published file.',
  },
  {
    number: '03',
    icon: PackageCheck,
    title: isFrench.value
      ? 'Installez ClipH'
      : 'Install ClipH',
    description: isFrench.value
      ? 'Le centre d’installation fournit les commandes adaptées à Ubuntu, Debian, Fedora, Kali, Arch et openSUSE.'
      : 'The installation center provides commands for Ubuntu, Debian, Fedora, Kali, Arch and openSUSE.',
  },
  {
    number: '04',
    icon: Play,
    title: isFrench.value
      ? 'Autorisez les intégrations'
      : 'Allow integrations',
    description: isFrench.value
      ? 'Autorisez le raccourci global, l’exécution en arrière-plan et le démarrage automatique au premier lancement.'
      : 'Allow the global shortcut, background execution and automatic startup on first launch.',
  },
])

const dailySteps = computed(() => [
  {
    number: '1',
    icon: ClipboardCopy,
    title: isFrench.value ? 'Copiez' : 'Copy',
    description: isFrench.value
      ? 'Utilisez Ctrl + C normalement pour copier un texte, une image, un lien ou un fichier.'
      : 'Use Ctrl + C normally to copy text, images, links or files.',
  },
  {
    number: '2',
    icon: Keyboard,
    title: 'Super + P',
    description: isFrench.value
      ? 'Affichez ou masquez ClipH depuis n’importe quelle application.'
      : 'Show or hide ClipH from any application.',
  },
  {
    number: '3',
    icon: Search,
    title: isFrench.value ? 'Retrouvez' : 'Find',
    description: isFrench.value
      ? 'Recherchez un élément, sélectionnez-le puis collez-le dans votre application.'
      : 'Search for an item, select it and paste it into your application.',
  },
])

const troubleshooting = computed(() => [
  {
    title: isFrench.value
      ? 'ClipH n’apparaît pas dans le menu'
      : 'ClipH is missing from the app menu',
    description: isFrench.value
      ? 'Lancez ClipH une première fois, puis déconnectez-vous et reconnectez-vous si le menu n’est pas actualisé.'
      : 'Launch ClipH once, then log out and back in if the app menu has not refreshed.',
    command: 'flatpak run com.cliph.ClipH',
  },
  {
    title: isFrench.value
      ? 'Super + P ne répond pas'
      : 'Super + P does not respond',
    description: isFrench.value
      ? 'Réinitialisez les autorisations du portail, relancez ClipH et acceptez à nouveau le raccourci.'
      : 'Reset portal permissions, relaunch ClipH and allow the shortcut again.',
    command: 'flatpak permission-reset com.cliph.ClipH',
  },
  {
    title: isFrench.value
      ? 'Vérifier que ClipH est actif'
      : 'Check that ClipH is running',
    description: isFrench.value
      ? 'Cette commande affiche les applications Flatpak actuellement actives.'
      : 'This command displays currently running Flatpak applications.',
    command: 'flatpak ps',
  },
  {
    title: isFrench.value
      ? 'Réparer l’installation Flatpak'
      : 'Repair the Flatpak installation',
    description: isFrench.value
      ? 'Utilisez cette commande si un runtime ou un objet Flatpak semble endommagé.'
      : 'Use this if a Flatpak runtime or object appears damaged.',
    command: 'flatpak repair',
  },
])

const maintenance = computed(() => [
  {
    icon: RefreshCw,
    title: isFrench.value ? 'Mettre à jour' : 'Update',
    description: isFrench.value
      ? 'Pour une future publication sur Flathub, cette commande installera les mises à jour disponibles. Pour le bundle GitHub actuel, vous pouvez aussi télécharger puis réinstaller la nouvelle version.'
      : 'For a future Flathub release, this installs available updates. For the current GitHub bundle, you can also download and reinstall the new release.',
    command: 'flatpak update com.cliph.ClipH',
  },
  {
    icon: Trash2,
    title: isFrench.value ? 'Désinstaller' : 'Uninstall',
    description: isFrench.value
      ? 'Supprime l’application Flatpak. Les données locales peuvent rester présentes jusqu’à leur suppression manuelle.'
      : 'Removes the Flatpak app. Local data may remain until manually deleted.',
    command: 'flatpak uninstall --user com.cliph.ClipH',
  },
])

const faq = computed(() => [
  {
    question: isFrench.value
      ? 'ClipH envoie-t-il mes copies sur Internet ?'
      : 'Does ClipH send clipboard data online?',
    answer: isFrench.value
      ? 'Non. L’historique reste stocké localement et aucun compte n’est requis.'
      : 'No. History stays on your device and no account is required.',
  },
  {
    question: isFrench.value
      ? 'Flatpak ou .deb ?'
      : 'Flatpak or .deb?',
    answer: isFrench.value
      ? 'Flatpak est recommandé pour la compatibilité entre distributions. Le .deb est réservé aux systèmes Debian et Ubuntu compatibles.'
      : 'Flatpak is recommended across distributions. The .deb is for compatible Debian and Ubuntu systems.',
  },
  {
    question: isFrench.value
      ? 'Puis-je installer les deux ?'
      : 'Can I install both?',
    answer: isFrench.value
      ? 'C’est déconseillé : deux instances peuvent entrer en conflit sur le raccourci Super + P.'
      : 'It is not recommended because two instances may conflict over Super + P.',
  },
  {
    question: isFrench.value
      ? 'ClipH fonctionne-t-il hors connexion ?'
      : 'Does ClipH work offline?',
    answer: isFrench.value
      ? 'Oui après installation. Internet peut seulement être nécessaire pour télécharger le runtime Flatpak la première fois.'
      : 'Yes after installation. Internet may only be needed to download the Flatpak runtime the first time.',
  },
])
</script>

<template>
  <main class="cliph-page min-h-screen">
    <AppHeader />

    <section class="relative overflow-hidden pt-36 pb-16">
      <div class="hero-glow left-1/2 top-12 -translate-x-1/2" />

      <div class="page-container relative z-10">
        <div class="section-label">Documentation</div>

        <h1
          class="
            mt-7 max-w-230
            text-[clamp(3rem,7vw,6.4rem)]
            font-[750] leading-[0.92]
            tracking-[-0.07em]
          "
        >
          {{ isFrench ? 'Prendre ClipH en main.' : 'Get started with ClipH.' }}
        </h1>

        <p class="mt-7 max-w-180 text-base leading-8 text-white/50">
          {{
            isFrench
              ? 'Du téléchargement au dépannage, voici tout ce qu’il faut pour utiliser ClipH rapidement et sereinement.'
              : 'From download to troubleshooting, here is everything you need to use ClipH quickly and confidently.'
          }}
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <NuxtLink
            to="/download"
            class="
              rounded-full bg-white px-6 py-3.5
              text-sm font-bold text-black
              transition hover:bg-[#ffe9f1]
            "
          >
            {{ isFrench ? 'Centre d’installation' : 'Installation center' }}
          </NuxtLink>
          <a
            href="#troubleshooting"
            class="
              rounded-full border border-white/12
              bg-white/5 px-6 py-3.5
              text-sm font-semibold text-white/75
              transition hover:bg-white/9
            "
          >
            {{ isFrench ? 'Dépannage' : 'Troubleshooting' }}
          </a>
        </div>
      </div>
    </section>

    <section class="section-shell pt-8">
      <div class="page-container">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="step in setupSteps"
            :key="step.number"
            class="glass-panel rounded-[26px] p-6"
          >
            <component :is="step.icon" class="size-6 text-[#ff6d9e]" />
            <div class="mt-7 text-xs font-bold text-white/25">
              {{ step.number }}
            </div>
            <h2 class="mt-2 text-xl font-bold tracking-[-0.035em]">
              {{ step.title }}
            </h2>
            <p class="mt-3 text-sm leading-7 text-white/43">
              {{ step.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="section-label">
          {{ isFrench ? 'Utilisation quotidienne' : 'Daily use' }}
        </div>

        <div class="mt-7 grid gap-5 lg:grid-cols-3">
          <article
            v-for="step in dailySteps"
            :key="step.number"
            class="glass-panel rounded-[28px] p-7"
          >
            <component :is="step.icon" class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ step.number }}. {{ step.title }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ step.description }}
            </p>
          </article>
        </div>

        <div
          class="
            mt-5 rounded-[24px]
            border border-[#ff4a87]/18
            bg-[#ff4a87]/6 p-6
            text-sm leading-7 text-white/55
          "
        >
          <strong class="text-white/82">
            {{ isFrench ? 'À savoir :' : 'Good to know:' }}
          </strong>
          {{
            isFrench
              ? ' la croix masque la fenêtre sans arrêter ClipH. L’application continue à surveiller le presse-papiers en arrière-plan.'
              : ' closing the window hides it without stopping ClipH. The app keeps watching the clipboard in the background.'
          }}
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <article
            v-for="item in maintenance"
            :key="item.command"
            class="glass-panel rounded-[28px] p-7"
          >
            <component :is="item.icon" class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ item.title }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ item.description }}
            </p>
            <div class="mt-6 flex gap-3 rounded-2xl bg-black/35 p-4">
              <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                {{ item.command }}
              </code>
              <button
                type="button"
                class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                @click="copyCommand(item.command)"
              >
                <CheckCircle2
                  v-if="copiedCommand === item.command"
                  class="size-4 text-emerald-300"
                />
                <ClipboardCopy v-else class="size-4 text-white/55" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section
      id="troubleshooting"
      class="section-shell"
    >
      <div class="page-container">
        <div class="section-label">
          {{ isFrench ? 'Dépannage' : 'Troubleshooting' }}
        </div>

        <h2
          class="
            mt-7 max-w-190
            text-[clamp(2.7rem,5vw,5rem)]
            font-[730] leading-[0.98]
            tracking-[-0.06em]
          "
        >
          {{ isFrench ? 'Les solutions aux problèmes courants.' : 'Solutions to common issues.' }}
        </h2>

        <div class="mt-10 space-y-4">
          <article
            v-for="item in troubleshooting"
            :key="item.command"
            class="glass-panel rounded-[24px] p-6"
          >
            <h3 class="text-xl font-bold tracking-[-0.03em]">
              {{ item.title }}
            </h3>
            <p class="mt-3 max-w-200 text-sm leading-7 text-white/45">
              {{ item.description }}
            </p>
            <div class="mt-5 flex gap-3 rounded-2xl bg-black/35 p-4">
              <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                {{ item.command }}
              </code>
              <button
                type="button"
                class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                @click="copyCommand(item.command)"
              >
                <CheckCircle2
                  v-if="copiedCommand === item.command"
                  class="size-4 text-emerald-300"
                />
                <ClipboardCopy v-else class="size-4 text-white/55" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="glass-panel rounded-[28px] p-7">
            <h2 class="text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Emplacement des données' : 'Data locations' }}
            </h2>
            <div class="mt-6 space-y-4">
              <div class="rounded-2xl bg-black/30 p-5">
                <div class="text-xs uppercase tracking-[0.12em] text-white/28">Flatpak</div>
                <code class="mt-2 block text-xs text-white/62">~/.var/app/com.cliph.ClipH/data/cliph/</code>
              </div>
              <div class="rounded-2xl bg-black/30 p-5">
                <div class="text-xs uppercase tracking-[0.12em] text-white/28">Debian / native</div>
                <code class="mt-2 block text-xs text-white/62">~/.local/share/cliph/</code>
              </div>
            </div>
          </div>

          <div class="glass-panel rounded-[28px] p-7">
            <AlertTriangle class="size-7 text-amber-300" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Supprimer définitivement les données' : 'Permanently delete data' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Attention : cette commande efface définitivement l’historique local du Flatpak.' : 'Warning: this permanently deletes the local Flatpak history.' }}
            </p>
            <div class="mt-6 flex gap-3 rounded-2xl bg-black/35 p-4">
              <code class="min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62">
                rm -rf ~/.var/app/com.cliph.ClipH
              </code>
              <button
                type="button"
                class="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7"
                @click="copyCommand('rm -rf ~/.var/app/com.cliph.ClipH')"
              >
                <CheckCircle2
                  v-if="copiedCommand === 'rm -rf ~/.var/app/com.cliph.ClipH'"
                  class="size-4 text-emerald-300"
                />
                <ClipboardCopy v-else class="size-4 text-white/55" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-shell pb-24">
      <div class="page-container">
        <div class="section-label">FAQ</div>

        <div class="mt-7 grid gap-4 lg:grid-cols-2">
          <details
            v-for="item in faq"
            :key="item.question"
            class="glass-panel rounded-[24px] p-6"
          >
            <summary class="cursor-pointer list-none text-lg font-bold text-white/82">
              {{ item.question }}
            </summary>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ item.answer }}
            </p>
          </details>
        </div>

        <div class="mt-12 text-center">
          <NuxtLink
            to="/download"
            class="
              inline-flex rounded-full bg-white
              px-7 py-4 text-sm font-bold
              text-black transition hover:bg-[#ffe9f1]
            "
          >
            {{ isFrench ? 'Télécharger ClipH' : 'Download ClipH' }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
