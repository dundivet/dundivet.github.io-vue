<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'
import { content, links } from './content.js'
import { SUPPORTED, pathFor, rememberLocale } from './locale.js'

const props = defineProps({
  locale: { type: String, required: true },
})

const t = computed(() => content[props.locale])
const year = new Date().getFullYear()
// The content lists jobs newest first; a flowchart reads from the start.
const steps = computed(() => [...t.value.career.rows].reverse())

// The punch card is a picture: about a thousand elements and nothing to click.
// It arrives drawn in the prerendered HTML, so the browser is told never to
// hydrate it, and its code is not even downloaded for the page.
const PunchCard = defineAsyncComponent({
  loader: () => import('./components/PunchCard.vue'),
  hydrate: () => {},
})

// The CV sheet only matters when printing. It stays out of the prerendered
// HTML (it would repeat the page's text) and loads a moment after the page
// is up, when it no longer competes with it.
const CvSheet = defineAsyncComponent(() => import('./components/CvSheet.vue'))
const showCv = ref(false)
onMounted(() => {
  const whenIdle = window.requestIdleCallback || ((run) => setTimeout(run, 1))
  setTimeout(() => whenIdle(() => (showCv.value = true)), 2000)
})
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>

  <div class="page">
    <header class="masthead">
      <div class="bar">
        <span class="mark">dundivet</span>
        <a class="cv-link" :href="t.cv.file" download :title="t.cv.hint">{{ t.cv.button }} <span>PDF</span></a>
        <nav class="lang" :aria-label="t.language">
          <a
            v-for="code in SUPPORTED"
            :key="code"
            :href="pathFor(code)"
            :aria-current="locale === code ? 'page' : undefined"
            :title="content[code].langName"
            :lang="code"
            :hreflang="code"
            @click="rememberLocale(code)"
          >
            {{ code.toUpperCase() }}
          </a>
        </nav>
      </div>

      <div class="title">
        <h1>Carlos J. <span>Infante</span> <span>Ramos</span></h1>
        <figure class="mount">
          <img
            src="/img/profile.jpg"
            srcset="/img/profile-200.webp 200w, /img/profile-400.webp 400w"
            sizes="(min-width: 76rem) 262px, 22vw"
            :alt="t.photoAlt"
            width="400"
            height="400"
            fetchpriority="high"
          />
          <figcaption aria-hidden="true">Carlos J. Infante Ramos</figcaption>
        </figure>
      </div>
      <p class="role">{{ t.role }}</p>
      <p class="facts">{{ t.place }}. {{ t.since }}.</p>

      <figure class="deck">
        <PunchCard :text="t.card.text" :label="t.card.alt" />
        <figcaption>{{ t.card.caption }}</figcaption>
      </figure>
    </header>

    <main id="main">
      <section aria-labelledby="hello">
        <h2 id="hello">{{ t.letter.greeting }}</h2>
        <div class="body">
          <p v-for="paragraph in t.letter.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">{{ t.work.title }}</h2>
        <div class="body">
          <p class="intro">{{ t.work.intro }}</p>
          <p v-for="item in t.work.items" :key="item.term"><strong>{{ item.term }}</strong> {{ item.text }}</p>
        </div>
      </section>

      <section aria-labelledby="tools">
        <h2 id="tools">{{ t.tools.title }}</h2>
        <dl class="body spec">
          <div v-for="row in t.tools.rows" :key="row[0]">
            <dt>{{ row[0] }}</dt>
            <dd>{{ row[1] }}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="career">
        <h2 id="career">{{ t.career.title }}</h2>
        <ol class="body flow">
          <li class="terminal">{{ t.flow.start }}</li>
          <li v-for="(step, index) in steps" :key="step[0]" :class="{ current: index === steps.length - 1 }">
            <span class="years">{{ step[0] }}</span>
            <strong>{{ step[1] }}</strong>
            <span>{{ step[2] }}</span>
          </li>
        </ol>
      </section>

      <section aria-labelledby="studies">
        <h2 id="studies">{{ t.studies.title }}</h2>
        <div class="body">
          <p v-for="line in t.studies.lines" :key="line">{{ line }}</p>
        </div>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">{{ t.contact.title }}</h2>
        <div class="body">
          <div class="reply">
            <p>{{ t.contact.text }}</p>
            <p class="mail"><a :href="`mailto:${links.email}`">{{ links.email }}</a></p>
            <p>
              {{ t.contact.elsewhere }}:
              <a :href="links.linkedin" rel="me noopener">LinkedIn</a>,
              <a :href="links.github" rel="me noopener">GitHub</a>,
              <a :href="links.codersrank" rel="me noopener">CodersRank</a>
            </p>
          </div>
        </div>
      </section>
    </main>

    <footer class="colophon">
      <p>Carlos J. Infante Ramos, {{ year }}. {{ t.colophon }}</p>
    </footer>
  </div>

  <!-- Hidden on screen. This is what prints, and what the CV PDFs are made from. -->
  <CvSheet v-if="showCv" :t="t" :links="links" />
</template>
