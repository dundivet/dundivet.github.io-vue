<script setup>
import { computed } from 'vue'
import { content, links } from './content.js'
import { useLocale } from './useLocale.js'
import PunchCard from './components/PunchCard.vue'
import CvSheet from './components/CvSheet.vue'

const { locale, supported } = useLocale()
const t = computed(() => content[locale.value])
const year = new Date().getFullYear()
// The content lists jobs newest first; a flowchart reads from the start.
const steps = computed(() => [...t.value.career.rows].reverse())
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>

  <div class="page">
    <header class="masthead">
      <div class="bar">
        <span class="mark">dundivet</span>
        <a class="cv-link" :href="t.cv.file" download :title="t.cv.hint">{{ t.cv.button }} <span>PDF</span></a>
        <div class="lang" role="group" :aria-label="t.language">
          <button
            v-for="code in supported"
            :key="code"
            type="button"
            :aria-pressed="locale === code"
            :title="content[code].langName"
            :lang="code"
            @click="locale = code"
          >
            {{ code.toUpperCase() }}
          </button>
        </div>
      </div>

      <div class="title">
        <h1>Carlos J. <span>Infante</span> <span>Ramos</span></h1>
        <figure class="mount">
          <img src="/img/profile.jpg" :alt="t.photoAlt" width="400" height="400" />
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
  <CvSheet :t="t" :links="links" />
</template>
