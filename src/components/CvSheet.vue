<script setup>
import PunchCard from './PunchCard.vue'

defineProps({
  t: { type: Object, required: true },
  links: { type: Object, required: true },
})

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
</script>

<template>
  <article class="cv">
    <header class="top">
      <div>
        <p class="name">Carlos J. <span>Infante Ramos</span></p>
        <p class="role">{{ t.role }}</p>
        <p class="facts">{{ t.place }}. {{ t.since }}.</p>
      </div>
      <img src="/img/profile.jpg" alt="" width="400" height="400" />
    </header>

    <div class="columns">
      <div class="main">
        <section>
          <h2>{{ t.cv.profile }}</h2>
          <p v-for="paragraph in t.letter.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>

        <section>
          <h2>{{ t.work.title }}</h2>
          <p v-for="item in t.work.items" :key="item.term" class="item">
            <strong>{{ item.term }}</strong> {{ item.text }}
          </p>
        </section>

        <section>
          <h2>{{ t.career.title }}</h2>
          <table>
            <tbody>
              <tr v-for="row in t.career.rows" :key="row[0]">
                <td class="years">{{ row[0] }}</td>
                <td><strong>{{ row[1] }}</strong><br />{{ row[2] }}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

      <aside class="side">
        <section>
          <h2>{{ t.contact.title }}</h2>
          <p class="mono">{{ links.email }}</p>
          <p class="mono">{{ bare(links.site) }}</p>
          <p class="mono">{{ bare(links.linkedin) }}</p>
          <p class="mono">{{ bare(links.github) }}</p>
        </section>

        <section>
          <h2>{{ t.tools.title }}</h2>
          <dl>
            <div v-for="row in t.tools.rows" :key="row[0]">
              <dt>{{ row[0] }}</dt>
              <dd>{{ row[1] }}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>{{ t.studies.title }}</h2>
          <p v-for="line in t.studies.lines" :key="line">{{ line }}</p>
        </section>

        <PunchCard class="card" :text="t.card.text" :label="t.card.alt" />
      </aside>
    </div>
  </article>
</template>

<style scoped>
.cv {
  display: none;
}

@media print {
  .cv {
    display: block;
    font-family: var(--sans);
    font-size: 8.3pt;
    line-height: 1.36;
    color: var(--ink);
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  p {
    margin: 0 0 1.4mm;
  }
  .top {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8mm;
    padding-bottom: 4mm;
    border-bottom: 1.6pt solid var(--ink);
  }
  .name {
    margin: 0;
    font-weight: 800;
    font-stretch: 125%;
    font-size: 30pt;
    line-height: 0.92;
    letter-spacing: -0.03em;
  }
  .name span {
    display: block;
    color: var(--blue);
  }
  .role {
    margin: 3mm 0 0;
    font-weight: 600;
    font-stretch: 112%;
    font-size: 12pt;
  }
  .facts {
    margin: 0.6mm 0 0;
    color: var(--ink-soft);
  }
  .top img {
    width: 27mm;
    height: 27mm;
    object-fit: cover;
    padding: 1.6mm;
    background: var(--manila);
    border: 0.5pt solid var(--manila-edge);
  }

  .columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 54mm;
    gap: 6.5mm;
    margin-top: 3.5mm;
  }
  section {
    margin-bottom: 3.2mm;
    break-inside: avoid;
  }
  h2 {
    margin: 0 0 1.8mm;
    font-weight: 700;
    font-stretch: 112%;
    font-size: 9.6pt;
    line-height: 1.2;
    color: var(--blue);
  }
  .side section {
    padding-top: 2mm;
    border-top: 0.8pt solid var(--ink);
  }
  .side section:first-child {
    padding-top: 0;
    border-top: 0;
  }
  .main section + section {
    padding-top: 2.6mm;
    border-top: 0.8pt solid var(--ink);
  }
  .item {
    margin-bottom: 1.1mm;
  }
  .mono {
    margin-bottom: 0.7mm;
    font-family: var(--mono);
    font-size: 7.6pt;
    overflow-wrap: anywhere;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }
  td {
    padding: 0 0 1.4mm;
    vertical-align: top;
  }
  .years {
    width: 23mm;
    font-family: var(--mono);
    font-size: 7.6pt;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  dl {
    margin: 0;
  }
  dl div {
    margin-bottom: 1.4mm;
  }
  dt {
    color: var(--ink-soft);
  }
  dd {
    margin: 0;
    font-family: var(--mono);
    font-size: 7.6pt;
  }
  .card {
    margin-top: 1mm;
  }
}
</style>
