<script setup>
import { computed } from 'vue'
import { content, links } from './content.js'
import { useLocale } from './useLocale.js'
import CareerPipeline from './components/CareerPipeline.vue'

const { locale, supported } = useLocale()
const t = computed(() => content[locale.value])
</script>

<template>
  <a class="skip" href="#main">{{ t.skip }}</a>

  <header class="hero">
    <div class="wrap">
      <nav class="topbar" aria-label="Primary">
        <a class="brand" href="#top">dundivet</a>
        <ul class="navlinks">
          <li><a href="#work">{{ t.nav.work }}</a></li>
          <li><a href="#stack">{{ t.nav.stack }}</a></li>
          <li><a href="#career">{{ t.nav.career }}</a></li>
          <li><a href="#contact">{{ t.nav.contact }}</a></li>
        </ul>
        <div class="lang" role="group" aria-label="Language / Idioma">
          <button
            v-for="code in supported"
            :key="code"
            type="button"
            :aria-pressed="locale === code"
            :title="content[code].langName"
            @click="locale = code"
          >
            {{ code.toUpperCase() }}
          </button>
        </div>
      </nav>

      <div id="top" class="intro">
        <div class="who">
          <img src="/img/profile.jpg" :alt="t.photoAlt" width="72" height="72" />
          <p>
            <strong>Carlos J. Infante Ramos</strong>
            <span>{{ t.role }}</span>
          </p>
        </div>
        <h1>{{ t.headline }}</h1>
        <p class="lede">{{ t.lede }}</p>
        <p class="place">{{ t.place }}</p>
        <ul class="actions">
          <li><a class="primary" :href="`mailto:${links.email}`">{{ t.contact.emailLabel }}</a></li>
          <li><a :href="links.linkedin" rel="me noopener">LinkedIn</a></li>
          <li><a :href="links.github" rel="me noopener">GitHub</a></li>
          <li><a :href="links.codersrank" rel="me noopener">CodersRank</a></li>
        </ul>
      </div>
    </div>
  </header>

  <main id="main">
    <section id="work" class="band">
      <div class="wrap">
        <h2>{{ t.work.title }}</h2>
        <dl class="work">
          <div v-for="item in t.work.items" :key="item.term" class="row">
            <dt>{{ item.term }}</dt>
            <dd>{{ item.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="stack" class="band tinted">
      <div class="wrap">
        <h2>{{ t.stack.title }}</h2>
        <div class="stack">
          <div v-for="(group, index) in t.stack.groups" :key="group">
            <h3>{{ group }}</h3>
            <ul>
              <li v-for="tool in t.stackItems[index]" :key="tool">{{ tool }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="career" class="band">
      <div class="wrap">
        <h2>{{ t.career.title }}</h2>
        <p class="note">{{ t.career.note }}</p>
        <CareerPipeline
          :stages="t.career.stages"
          :current-label="t.career.current"
          :done-label="t.career.done"
        />

        <h2 class="second">{{ t.education.title }}</h2>
        <dl class="work">
          <div v-for="item in t.education.items" :key="item.name" class="row">
            <dt>{{ item.name }}</dt>
            <dd>{{ item.detail }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </main>

  <footer id="contact" class="contact">
    <div class="wrap">
      <h2>{{ t.contact.title }}</h2>
      <p>{{ t.contact.text }}</p>
      <p class="mail"><a :href="`mailto:${links.email}`">{{ links.email }}</a></p>
      <ul class="actions">
        <li><a :href="links.linkedin" rel="me noopener">LinkedIn</a></li>
        <li><a :href="links.github" rel="me noopener">GitHub</a></li>
        <li><a :href="links.codersrank" rel="me noopener">CodersRank</a></li>
      </ul>
      <p class="fine">© {{ new Date().getFullYear() }} Carlos J. Infante Ramos. {{ t.footer }}</p>
    </div>
  </footer>
</template>
