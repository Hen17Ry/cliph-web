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

const copied = ref<string | null>(null)

async function copyCommand(command: string) {
  await navigator.clipboard.writeText(command)
  copied.value = command

  window.setTimeout(() => {
    if (copied.value === command) {
      copied.value = null
    }
  }, 1800)
}

const commands = {
  run: 'flatpak run com.cliph.ClipH',
  process: 'flatpak ps',
  reset: 'flatpak permission-reset com.cliph.ClipH',
  update: 'flatpak update com.cliph.ClipH',
  uninstall: 'flatpak uninstall --user com.cliph.ClipH',
  removeData: 'rm -rf ~/.var/app/com.cliph.ClipH',
  repair: 'flatpak repair',
  unused: 'flatpak uninstall --unused',
}

const steps = computed(() => [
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
      ? 'Cette vérification confirme que le fichier téléchargé est complet et identique à celui publié.'
      : 'This confirms that the downloaded file is complete and matches the published file.',
  },
  {
    number: '03',
    icon: PackageCheck,
    title: isFrench.value
      ? 'Installez ClipH'
      : 'Install ClipH',
    description: isFrench.value
      ? 'Suivez les commandes proposées dans le centre d’installation selon votre distribution.'
      : 'Follow the commands shown in the installation center for your distribution.',
  },
  {
    number: '04',
    icon: Play,
    title: isFrench.value
      ? 'Autorisez les intégrations système'
      : 'Allow system integrations',
    description: isFrench.value
      ? 'Au premier lancement, autorisez le raccourci global, le fonctionnement en arrière-plan et le démarrage automatique.'
      : 'On first launch, allow the global shortcut, background execution and automatic startup.',
  },
])

const faq = computed(() => [
  {
    question: isFrench.value
      ? 'ClipH envoie-t-il mes copies sur Internet ?'
      : 'Does ClipH send my clipboard data online?',
    answer: isFrench.value
      ? 'Non. L’historique est conservé localement sur votre ordinateur. Aucun compte n’est requis.'
      : 'No. Clipboard history is stored locally on your computer. No account is required.',
  },
  {
    question: isFrench.value
      ? 'Flatpak ou .deb ?'
      : 'Flatpak or .deb?',
    answer: isFrench.value
      ? 'Flatpak est recommandé pour la compatibilité entre distributions. Le .deb est une option native réservée à Ubuntu, Debian et leurs dérivées compatibles.'
      : 'Flatpak is recommended for cross-distribution compatibility. The .deb is a native option for compatible Ubuntu, Debian and derivatives.',
  },
  {
    question: isFrench.value
      ? 'Puis-je installer les deux paquets ?'
      : 'Can I install both packages?',
    answer: isFrench.value
      ? 'C’est déconseillé. Deux instances peuvent démarrer en arrière-plan et entrer en conflit sur Super + P.'
      : 'It is not recommended. Two instances may run in the background and conflict over Super + P.',
  },
  {
    question: isFrench.value
      ? 'Pourquoi le premier téléchargement Flatpak est-il parfois plus lourd ?'
      : 'Why can the first Flatpak installation be larger?',
    answer: isFrench.value
      ? 'Le runtime GNOME peut être téléchargé une seule fois si votre système ne le possède pas encore.'
      : 'The GNOME runtime may need to be downloaded once if it is not already installed.',
  },
  {
    question: isFrench.value
      ? 'ClipH fonctionne-t-il hors connexion ?'
      : 'Does ClipH work offline?',
    answer: isFrench.value
      ? 'Oui après installation. Une connexion peut seulement être nécessaire pour télécharger le runtime lors de la première installation.'
      : 'Yes after installation. A connection may only be needed to download the runtime during first install.',
  },
])
</script>

<template>
  <main class="cliph-page min-h-screen">
    <AppHeader />

    <section class="relative overflow-hidden pt-36 pb-16">
      <div class="hero-glow left-1/2 top-12 -translate-x-1/2" />

      <div class="page-container relative z-10">
        <div class="section-label">
          {{ isFrench ? 'Documentation' : 'Documentation' }}
        </div>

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
              ? 'Ce guide vous accompagne depuis le téléchargement jusqu’à l’utilisation quotidienne, la mise à jour et le dépannage.'
              : 'This guide takes you from download to daily use, updates and troubleshooting.'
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
            {{ isFrench ? 'Ouvrir le centre d’installation' : 'Open installation center' }}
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
            {{ isFrench ? 'Aller au dépannage' : 'Go to troubleshooting' }}
          </a>
        </div>
      </div>
    </section>

    <section class="section-shell pt-8">
      <div class="page-container">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="step in steps"
            :key="step.number"
            class="glass-panel rounded-[26px] p-6"
          >
            <component
              :is="step.icon"
              class="size-6 text-[#ff6d9e]"
            />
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
          {{ isFrench ? 'Première utilisation' : 'First use' }}
        </div>

        <div class="mt-7 grid gap-5 lg:grid-cols-3">
          <article class="glass-panel rounded-[28px] p-7">
            <ClipboardCopy class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              1. {{ isFrench ? 'Copiez' : 'Copy' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Utilisez Ctrl + C normalement pour copier un texte, une image, un lien ou un fichier.' : 'Use Ctrl + C normally to copy text, images, links or files.' }}
            </p>
          </article>

          <article class="glass-panel rounded-[28px] p-7">
            <Keyboard class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              2. Super + P
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Appuyez sur Super + P pour afficher ou masquer ClipH depuis n’importe quelle application.' : 'Press Super + P to show or hide ClipH from any application.' }}
            </p>
          </article>

          <article class="glass-panel rounded-[28px] p-7">
            <Search class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              3. {{ isFrench ? 'Retrouvez' : 'Find' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Recherchez votre contenu, sélectionnez-le, puis collez-le dans l’application de votre choix.' : 'Search your history, select an item, then paste it into any application.' }}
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
              ? ' la croix masque la fenêtre sans arrêter ClipH. L’application reste active pour continuer à enregistrer votre presse-papiers.'
              : ' closing the window hides it without stopping ClipH. The app keeps running to capture clipboard history.'
          }}
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="glass-panel rounded-[28px] p-7">
            <RefreshCw class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Mise à jour' : 'Updates' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{
                isFrench
                  ? 'Pour un bundle téléchargé depuis GitHub, téléchargez la nouvelle version puis réinstallez-la. Lorsque ClipH sera publié sur Flathub, les mises à jour pourront être gérées directement par Flatpak.'
                  : 'For a bundle downloaded from GitHub, download the new release and reinstall it. Once ClipH is on Flathub, updates can be managed directly by Flatpak.'
              }}
            </p>
            <CommandCard
              class="mt-6"
              :command="commands.update"
              :copied="copied === commands.update"
              @copy="copyCommand(commands.update)"
            />
          </div>

          <div class="glass-panel rounded-[28px] p-7">
            <Trash2 class="size-7 text-[#ff6d9e]" />
            <h2 class="mt-7 text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Désinstallation' : 'Uninstall' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Cette commande supprime l’application Flatpak, sans forcément supprimer toutes les données locales.' : 'This removes the Flatpak app without necessarily deleting all local data.' }}
            </p>
            <CommandCard
              class="mt-6"
              :command="commands.uninstall"
              :copied="copied === commands.uninstall"
              @copy="copyCommand(commands.uninstall)"
            />
          </div>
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
          <TroubleshootingCard
            :title="isFrench ? 'ClipH ne s’affiche pas dans le menu' : 'ClipH is missing from the app menu'"
            :description="isFrench ? 'Lancez-le une première fois depuis le terminal, puis déconnectez-vous et reconnectez-vous si nécessaire.' : 'Launch it once from a terminal, then log out and back in if necessary.'"
            :command="commands.run"
            :copied="copied === commands.run"
            @copy="copyCommand(commands.run)"
          />

          <TroubleshootingCard
            :title="isFrench ? 'Super + P ne répond pas' : 'Super + P does not respond'"
            :description="isFrench ? 'Réinitialisez les autorisations de portail puis relancez ClipH. Votre environnement de bureau doit prendre en charge GlobalShortcuts.' : 'Reset portal permissions and relaunch ClipH. Your desktop environment must support GlobalShortcuts.'"
            :command="commands.reset"
            :copied="copied === commands.reset"
            @copy="copyCommand(commands.reset)"
          />

          <TroubleshootingCard
            :title="isFrench ? 'Vérifier que ClipH tourne' : 'Check that ClipH is running'"
            :description="isFrench ? 'La commande liste les applications Flatpak actives.' : 'This command lists active Flatpak applications.'"
            :command="commands.process"
            :copied="copied === commands.process"
            @copy="copyCommand(commands.process)"
          />

          <TroubleshootingCard
            :title="isFrench ? 'Réparer Flatpak' : 'Repair Flatpak'"
            :description="isFrench ? 'Utilisez cette commande si des runtimes ou objets Flatpak semblent endommagés.' : 'Use this if Flatpak runtimes or objects appear damaged.'"
            :command="commands.repair"
            :copied="copied === commands.repair"
            @copy="copyCommand(commands.repair)"
          />
        </div>
      </div>
    </section>

    <section class="section-shell">
      <div class="page-container">
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="glass-panel rounded-[28px] p-7">
            <h2 class="text-3xl font-bold tracking-[-0.045em]">
              {{ isFrench ? 'Où sont stockées les données ?' : 'Where is data stored?' }}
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
              {{ isFrench ? 'Supprimer aussi les données' : 'Also delete local data' }}
            </h2>
            <p class="mt-4 text-sm leading-7 text-white/45">
              {{ isFrench ? 'Attention : cette commande efface définitivement l’historique local du Flatpak.' : 'Warning: this permanently deletes the local Flatpak history.' }}
            </p>
            <CommandCard
              class="mt-6"
              :command="commands.removeData"
              :copied="copied === commands.removeData"
              @copy="copyCommand(commands.removeData)"
            />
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
            class="glass-panel group rounded-[24px] p-6"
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

<script lang="ts">
import { defineComponent, h } from 'vue'
import { CheckCircle2, ClipboardCopy } from 'lucide-vue-next'

export const CommandCard = defineComponent({
  props: {
    command: {
      type: String,
      required: true,
    },
    copied: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['copy'],
  setup(props, { emit, attrs }) {
    return () => h(
      'div',
      {
        ...attrs,
        class: [
          'flex gap-3 rounded-2xl bg-black/35 p-4',
          attrs.class,
        ],
      },
      [
        h(
          'code',
          {
            class: 'min-w-0 flex-1 overflow-x-auto text-xs leading-6 text-white/62',
          },
          props.command,
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 hover:bg-white/7',
            onClick: () => emit('copy'),
          },
          [
            h(
              props.copied ? CheckCircle2 : ClipboardCopy,
              {
                class: props.copied
                  ? 'size-4 text-emerald-300'
                  : 'size-4 text-white/55',
              },
            ),
          ],
        ),
      ],
    )
  },
})

export const TroubleshootingCard = defineComponent({
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    command: {
      type: String,
      required: true,
    },
    copied: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['copy'],
  setup(props, { emit }) {
    return () => h(
      'article',
      {
        class: 'glass-panel rounded-[24px] p-6',
      },
      [
        h('h3', {
          class: 'text-xl font-bold tracking-[-0.03em]',
        }, props.title),
        h('p', {
          class: 'mt-3 max-w-200 text-sm leading-7 text-white/45',
        }, props.description),
        h(CommandCard, {
          class: 'mt-5',
          command: props.command,
          copied: props.copied,
          onCopy: () => emit('copy'),
        }),
      ],
    )
  },
})
</script>
