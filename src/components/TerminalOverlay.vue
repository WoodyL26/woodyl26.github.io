<script setup>
// The hidden extra: press ~ (or the footer button) to explore the site by typing commands.
import { ref, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { site, about, projects, skills, experience } from '../content.js'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['close'])

const input = ref('')
const lines = ref([])
const history = ref([])
let historyIndex = -1
const inputEl = ref(null)
const screenEl = ref(null)

const out = (text = '', kind = 'out') => lines.value.push({ text, kind })

const commands = {
  help() {
    out('Commands you can type:')
    out('  about        who I am')
    out('  projects     what I have built')
    out('  skills       what I work with')
    out('  experience   where I have worked')
    out('  contact      how to reach me')
    out('  cv           open my CV')
    out('  github       open my GitHub')
    out('  coffee       order a drink')
    out('  clear        clear the screen')
    out('  exit         close the terminal')
  },
  whoami() {
    out(`${site.name} (${site.nickname})`)
  },
  about() {
    about.forEach((p) => {
      out(p)
      out()
    })
    out(site.availability)
  },
  projects() {
    projects.forEach((p, i) => {
      out(`[${i + 1}] ${p.title}`)
      out(`    ${p.summary}`)
      out(`    Built with ${p.tech.join(', ')}`)
      out()
    })
    out('Scroll the page to see screenshots and case studies.')
  },
  skills() {
    skills.forEach((s) => out(`${s.area.padEnd(24)}${s.items.join(', ')}`))
  },
  experience() {
    experience.forEach((e) => out(`${e.when.padEnd(18)}${e.role}, ${e.org}`))
  },
  contact() {
    out(`email     ${site.email}`)
    out(`github    ${site.github}`)
    if (site.linkedin) out(`linkedin  ${site.linkedin}`)
  },
  cv() {
    out('Opening my CV in a new tab...')
    window.open(site.cv, '_blank', 'noopener')
  },
  github() {
    out('Opening GitHub in a new tab...')
    window.open(site.github, '_blank', 'noopener')
  },
  coffee() {
    out('Brewing one iced latte, less sugar.')
    out('Order ready. While you drink it: type "projects".')
  },
  sudo(args) {
    if (args.join(' ') === 'hire wilson') {
      out('Permission granted. Email me and let us make it official:')
      out(site.email)
    } else {
      out('Nice try. Type "help" to see what you can do.')
    }
  },
  clear() {
    lines.value = []
  },
  exit() {
    emit('close')
  },
}

function run() {
  const raw = input.value.trim()
  input.value = ''
  if (!raw) return
  out(`wilson@portfolio:~$ ${raw}`, 'cmd')
  history.value.unshift(raw)
  historyIndex = -1
  const [name, ...args] = raw.toLowerCase().split(/\s+/)
  const cmd = commands[name]
  if (cmd) cmd(args)
  else out(`Command not found: ${name}. Type "help" to see the commands.`, 'err')
  out()
}

function onKey(e) {
  if (e.key === 'ArrowUp' && history.value.length) {
    historyIndex = Math.min(historyIndex + 1, history.value.length - 1)
    input.value = history.value[historyIndex]
    e.preventDefault()
  } else if (e.key === 'ArrowDown') {
    historyIndex = Math.max(historyIndex - 1, -1)
    input.value = historyIndex === -1 ? '' : history.value[historyIndex]
    e.preventDefault()
  }
}

function onGlobalKey(e) {
  if (props.open && e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (isOpen) => {
    if (!isOpen) return
    if (!lines.value.length) {
      out(`Welcome to Wilson's terminal. Type "help" to start.`)
      out()
    }
    await nextTick()
    inputEl.value?.focus()
  },
)

watch(
  () => lines.value.length,
  async () => {
    await nextTick()
    if (screenEl.value) screenEl.value.scrollTop = screenEl.value.scrollHeight
  },
)

onMounted(() => window.addEventListener('keydown', onGlobalKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKey))
</script>

<template>
  <Transition name="term">
    <div v-if="open" class="backdrop" @click.self="emit('close')">
      <div class="term" role="dialog" aria-modal="true" aria-label="Terminal">
        <div class="bar">
          <span>wilson@portfolio: ~</span>
          <button type="button" class="close" @click="emit('close')">Close (Esc)</button>
        </div>
        <div ref="screenEl" class="screen" @click="inputEl?.focus()">
          <p v-for="(l, i) in lines" :key="i" :class="l.kind">{{ l.text || ' ' }}</p>
          <form class="prompt" @submit.prevent="run">
            <label for="term-input">wilson@portfolio:~$</label>
            <input
              id="term-input"
              ref="inputEl"
              v-model="input"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              @keydown="onKey"
            />
          </form>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(22, 17, 14, 0.55);
}

.term {
  width: min(100%, 46rem);
  height: min(80vh, 32rem);
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  background: #1b1512;
  color: #e9e1da;
  font-family: var(--mono);
  font-size: 0.875rem;
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.6);
}

.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.55rem 0.9rem;
  background: #2a211c;
  color: #b0a399;
}

.close {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.close:hover {
  color: #fff;
}

.screen {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.1rem;
  line-height: 1.55;
}

.screen p {
  white-space: pre-wrap;
  margin: 0;
}

.cmd,
.prompt label {
  color: #74c7a0;
}

.err {
  color: #f0a58a;
}

.prompt {
  display: flex;
  gap: 0.6rem;
}

.prompt label {
  flex: none;
}

.prompt input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  caret-color: #74c7a0;
}

.prompt input:focus {
  outline: none;
}

.term-enter-active,
.term-leave-active {
  transition: opacity 0.18s;
}

.term-enter-from,
.term-leave-to {
  opacity: 0;
}
</style>
