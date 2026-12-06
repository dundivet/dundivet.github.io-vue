<script setup>
import { computed } from 'vue'
import { content, links } from './content.js'
import { useLocale } from './useLocale.js'

const { locale, supported } = useLocale()
const t = computed(() => content[locale.value])
const year = new Date().getFullYear()
const tools = computed(() => t.value.tools.rows.map(([label, list]) => [label, list.split(', ')]))
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>

  <header class="desk">
    <div class="monitor">
      <div class="screen">
        <img class="portrait" src="/img/profile.jpg" :alt="t.photoAlt" width="150" height="150" />
        <p class="line dim" aria-hidden="true">dundivet.github.io</p>
        <p class="line dim" aria-hidden="true">&gt; whoami</p>
        <h1>Carlos J. Infante Ramos</h1>
        <p class="line role">{{ t.role }}</p>
        <p class="line">{{ t.place }}</p>
        <p class="line dim">{{ t.since }}</p>
        <p class="line prompt" aria-hidden="true">{{ t.screen.ready }} &gt; <span class="cursor"></span></p>
      </div>
      <div class="panel">
        <span class="badge">dundivet</span>
        <div class="switches" role="group" :aria-label="t.screen.language">
          <button
            v-for="code in supported"
            :key="code"
            type="button"
            :aria-pressed="locale === code"
            :title="content[code].langName"
            :lang="code"
            @click="locale = code"
          >
            <i aria-hidden="true"></i>{{ code.toUpperCase() }}
          </button>
        </div>
      </div>
    </div>
  </header>
  <div class="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></div>

  <main id="main">
    <section class="column" aria-labelledby="hello">
      <h2 id="hello">{{ t.letter.greeting }}</h2>
      <p v-for="paragraph in t.letter.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </section>

    <section class="column" aria-labelledby="work">
      <h2 id="work">{{ t.work.title }}</h2>
      <p v-for="item in t.work.items" :key="item.term" class="entry">
        <strong>{{ item.term }}</strong> {{ item.text }}
      </p>
    </section>

    <section class="column" aria-labelledby="tools">
      <h2 id="tools">{{ t.tools.title }}</h2>
      <dl class="keys">
        <div v-for="[label, list] in tools" :key="label">
          <dt>{{ label }}</dt>
          <dd>
            <kbd v-for="tool in list" :key="tool">{{ tool }}</kbd>
          </dd>
        </div>
      </dl>
    </section>

    <section class="printout-wrap" aria-labelledby="career">
      <h2 id="career" class="column">{{ t.career.title }}</h2>
      <div class="printout">
        <table>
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
      </div>
    </section>

    <section class="column" aria-labelledby="studies">
      <h2 id="studies">{{ t.studies.title }}</h2>
      <p v-for="line in t.studies.lines" :key="line" class="entry">{{ line }}</p>
    </section>
  </main>

  <footer class="contact" aria-labelledby="contact">
    <div class="terminal">
      <h2 id="contact">{{ t.contact.title }}</h2>
      <p class="line dim">{{ t.contact.text }}</p>
      <p class="line mail">
        <span aria-hidden="true">&gt; mail </span><a :href="`mailto:${links.email}`">{{ links.email }}</a>
      </p>
      <p class="line">
        {{ t.contact.elsewhere }}:
        <a :href="links.linkedin" rel="me noopener">LinkedIn</a>,
        <a :href="links.github" rel="me noopener">GitHub</a>,
        <a :href="links.codersrank" rel="me noopener">CodersRank</a>
      </p>
    </div>
    <p class="colophon">Carlos J. Infante Ramos, {{ year }}. {{ t.colophon }}</p>
  </footer>
</template>
