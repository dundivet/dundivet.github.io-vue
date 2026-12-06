<script setup>
import { computed } from 'vue'
import { content, links } from './content.js'
import { useLocale } from './useLocale.js'

const { locale, supported } = useLocale()
const t = computed(() => content[locale.value])
const year = new Date().getFullYear()
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>

  <div class="sheet">
    <nav class="lang" aria-label="Language / Idioma">
      <template v-for="(code, index) in supported" :key="code">
        <span v-if="index" aria-hidden="true">/</span>
        <button type="button" :aria-pressed="locale === code" :lang="code" @click="locale = code">
          {{ content[code].langName }}
        </button>
      </template>
    </nav>

    <header class="title-page">
      <div class="frame">
        <img class="portrait" src="/img/profile.jpg" :alt="t.photoAlt" width="132" height="168" />
        <h1>Carlos J. <span>Infante Ramos</span></h1>
        <div class="ornament" aria-hidden="true"><i></i></div>
        <p class="role">{{ t.role }}</p>
        <p class="place">{{ t.place }}</p>
        <p class="since">{{ t.since }}</p>
      </div>
    </header>

    <main id="main">
      <section class="letter" aria-labelledby="hello">
        <h2 id="hello">{{ t.letter.greeting }}</h2>
        <p v-for="paragraph in t.letter.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <p class="signature">{{ t.letter.signature }}</p>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">{{ t.work.title }}</h2>
        <p v-for="item in t.work.items" :key="item.term" class="entry">
          <strong>{{ item.term }}</strong> {{ item.text }}
        </p>
      </section>

      <section aria-labelledby="tools">
        <h2 id="tools">{{ t.tools.title }}</h2>
        <dl class="bench">
          <div v-for="row in t.tools.rows" :key="row[0]">
            <dt>{{ row[0] }}</dt>
            <dd>{{ row[1] }}</dd>
          </div>
        </dl>
      </section>

      <section class="wide" aria-labelledby="career">
        <h2 id="career">{{ t.career.title }}</h2>
        <table class="ledger">
          <thead>
            <tr>
              <th v-for="column in t.career.columns" :key="column" scope="col">{{ column }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in t.career.rows" :key="row[0]">
              <td class="years">{{ row[0] }}</td>
              <th scope="row">{{ row[1] }}</th>
              <td>{{ row[2] }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section aria-labelledby="studies">
        <h2 id="studies">{{ t.studies.title }}</h2>
        <p v-for="line in t.studies.lines" :key="line" class="entry">{{ line }}</p>
      </section>

      <section class="contact" aria-labelledby="contact">
        <div class="ornament" aria-hidden="true"><i></i></div>
        <h2 id="contact">{{ t.contact.title }}</h2>
        <p>{{ t.contact.text }}</p>
        <p class="mail"><a :href="`mailto:${links.email}`">{{ links.email }}</a></p>
        <p class="elsewhere">
          {{ t.contact.elsewhere }}:
          <a :href="links.linkedin" rel="me noopener">LinkedIn</a>,
          <a :href="links.github" rel="me noopener">GitHub</a>,
          <a :href="links.codersrank" rel="me noopener">CodersRank</a>.
        </p>
      </section>
    </main>

    <footer class="colophon">
      <p>{{ t.colophon }}</p>
      <p>Carlos J. Infante Ramos, {{ year }}.</p>
    </footer>
  </div>
</template>
