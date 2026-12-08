<script setup>
import { RouterLink } from 'vue-router'
import { whatsappUrl } from '../data/site'

// Para trocar uma foto temporária, defina `image` com o caminho em public/
// (ex.: 'assets/minha-foto.jpg'). Enquanto for null, o placeholder é exibido.
const heroPhoto = { image: null, label: 'cartela TeleGramma-P' }

// Bula e registro: enquanto estiverem vazios, o botão de download e o número
// do registro não aparecem no site. Preencha quando tiver os dados.
const label = {
  bulaUrl: 'assets/bula-telegramma-p.pdf', // arquivo em public/
  mapaRegistro: '', // ex.: '12345'
}

const targets = [
  {
    crop: 'Tomate',
    pests: [
      {
        name: 'Traça-do-tomateiro',
        species: 'Tuta absoluta',
        image: 'assets/praga-tuta-absoluta.png',
      },
      {
        name: 'Broca-grande-do-tomate',
        species: 'Helicoverpa zea',
        image: 'assets/praga-helicoverpa-zea-tomate.png',
      },
    ],
  },
  {
    crop: 'Milho',
    pests: [
      {
        name: 'Lagarta-do-cartucho-do-milho',
        species: 'Spodoptera frugiperda',
        image: 'assets/praga-spodoptera-frugiperda.png',
      },
      {
        name: 'Lagarta-da-espiga-do-milho',
        species: 'Helicoverpa zea',
        image: 'assets/praga-helicoverpa-zea-milho.png',
      },
    ],
  },
  {
    crop: 'Soja',
    pests: [
      {
        name: 'Lagarta-da-soja',
        species: 'Anticarsia gemmatalis',
        image: 'assets/praga-anticarsia-gemmatalis.png',
      },
      {
        name: 'Lagarta-falsa-medideira',
        species: 'Chrysodeixis includens',
        image: 'assets/praga-chrysodeixis-includens.png',
      },
    ],
  },
]

const actionSteps = [
  {
    title: 'Localiza',
    text: 'As fêmeas procuram os ovos das mariposas na lavoura.',
  },
  {
    title: 'Parasita',
    text: 'Depositam seus ovos no interior dos ovos da praga.',
  },
  {
    title: 'Interrompe',
    text: 'O parasitoide se desenvolve no interior do ovo hospedeiro, impedindo a formação da lagarta.',
  },
]

const applicationSteps = [
  {
    title: 'Identifique o momento certo',
    text: 'Monitore a presença de mariposas e os primeiros ovos da praga.',
  },
  {
    title: 'Distribua na área',
    text: 'Realize as liberações de maneira uniforme, seguindo a recomendação técnica para a cultura.',
  },
  {
    title: 'Mantenha o acompanhamento',
    text: 'Repita as liberações conforme a pressão da praga e a orientação técnica.',
  },
]

const advantages = [
  {
    title: 'Ação preventiva',
    text: 'Atua diretamente nos ovos das pragas, antes da eclosão das lagartas.',
  },
  {
    title: 'Aliado do manejo integrado',
    text: 'Pode ser integrado a outras estratégias de controle, respeitando a seletividade dos produtos utilizados.',
  },
  {
    title: 'Controle biológico',
    text: 'Utiliza um inimigo natural específico para atuar sobre ovos de insetos-praga.',
  },
  {
    title: 'Sem resíduos de inseticidas',
    text: 'O agente biológico não deixa resíduos químicos de inseticidas decorrentes da sua própria aplicação.',
  },
]

const stepNumber = (index) => String(index + 1).padStart(2, '0')
</script>

<template>
  <section class="page-hero page-hero-green product-hero">
    <div class="container about-hero-content">
      <div>
        <RouterLink class="back-link" to="/#produtos">← Todos os produtos</RouterLink>
        <p class="eyebrow eyebrow-light">Controle biológico de pragas agrícolas</p>
        <h1>Proteção da lavoura começa antes da lagarta.</h1>
        <p class="product-hero-name">TeleGramma-P (<em>Trichogramma pretiosum</em>)</p>
        <p class="page-hero-copy">
          Uma solução biológica para o controle de pragas, que atua nos ovos das mariposas antes
          da eclosão das lagartas.
        </p>
        <div class="hero-actions">
          <RouterLink class="button button-light" to="/contato">Solicite um orçamento</RouterLink>
        </div>
      </div>
      <figure class="about-photo about-photo-on-dark">
        <img v-if="heroPhoto.image" :src="$asset(heroPhoto.image)" :alt="heroPhoto.label" />
        <figcaption v-else><strong>Foto temporária</strong> · {{ heroPhoto.label }}</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container reading-layout">
      <div class="reading-heading">
        <p class="eyebrow">Sobre o produto</p>
        <h2>O que é o <span class="nowrap">TeleGramma-P</span></h2>
      </div>
      <div class="reading-copy">
        <p>
          O TeleGramma-P é um produto biológico à base de <em>Trichogramma pretiosum</em>, uma
          pequena vespa parasitoide utilizada no manejo de importantes pragas agrícolas.
        </p>
        <p>
          Indicado para o manejo integrado de pragas em culturas como tomate, milho e soja, o
          TeleGramma-P atua de forma preventiva sobre lepidópteros, ainda na fase de ovo. Pode
          ser combinado a outras ferramentas de controle, desde que se considere a seletividade
          dos produtos ao parasitoide.
        </p>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Pragas-alvo</p>
          <h2>Indicado para o controle de:</h2>
        </div>
      </div>
      <div class="pest-grid">
        <div v-for="target in targets" :key="target.crop" class="pest-column">
          <h3 class="pest-crop">{{ target.crop }}</h3>
          <figure v-for="pest in target.pests" :key="pest.name" class="pest-card">
            <div class="pest-photo">
              <img
                v-if="pest.image"
                :src="$asset(pest.image)"
                :alt="`${pest.name} (${pest.species})`"
                loading="lazy"
              />
              <span v-else>Foto temporária</span>
            </div>
            <figcaption>
              <strong>{{ pest.name }}</strong>
              <em>{{ pest.species }}</em>
            </figcaption>
          </figure>
        </div>
      </div>
      <p class="fine-print pest-note">Em todas as culturas nas quais os alvos ocorrem.</p>
      <div class="hero-actions section-actions">
        <RouterLink class="button button-dark" to="/contato">
          Solicitar orçamento <span aria-hidden="true">→</span>
        </RouterLink>
        <a class="text-link" :href="whatsappUrl" target="_blank" rel="noopener">
          Falar no WhatsApp <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Modo de ação</p>
          <h2 class="heading-wide">Como o TeleGramma-P interrompe o ciclo das pragas?</h2>
        </div>
      </div>
      <figure class="infographic-frame">
        <img
          :src="$asset('assets/trichogramma-ciclo.png')"
          alt="Ilustração das etapas do parasitoide: oviposição no ovo da praga, desenvolvimento, pupação e emergência do adulto."
        />
      </figure>
      <div class="steps-grid">
        <article v-for="(step, index) in actionSteps" :key="step.title">
          <span>{{ stepNumber(index) }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </article>
      </div>
      <p class="steps-note">
        O controle acontece antes que a lagarta comece a causar danos à cultura.
      </p>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Aplicação</p>
          <h2 class="heading-wide">Como aplicar o TeleGramma-P na sua lavoura?</h2>
        </div>
      </div>
      <div class="steps-grid steps-grid-flush">
        <article v-for="(step, index) in applicationSteps" :key="step.title">
          <span>{{ stepNumber(index) }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </article>
      </div>
      <div class="reference-note highlight-note">
        <p>
          <strong>O segredo está no momento da liberação.</strong> O <em>Trichogramma</em> deve
          estar presente na lavoura quando os ovos da praga estiverem disponíveis.
        </p>
      </div>
      <p class="fine-print">
        A dose e o número de liberações dependem da praga, da cultura e da infestação. Estão
        descritos na bula, e a nossa equipe ajuda a definir o manejo para a sua área.
      </p>

      <div class="advantages">
        <p class="eyebrow">Vantagens de uso</p>
        <div class="advantages-grid">
          <article v-for="item in advantages" :key="item.title" class="advantage-item">
            <h3><span aria-hidden="true">✓</span>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container split-callout">
      <div>
        <p class="eyebrow">Como adquirir</p>
        <h2>Cartelas ou a granel: a opção ideal para a sua operação.</h2>
      </div>
      <div>
        <p>
          Informe sua cultura, área de cultivo e modalidade de liberação desejada. Nossa equipe
          avalia sua necessidade, orienta sobre a melhor opção e apresenta uma proposta de
          fornecimento.
        </p>
        <div class="hero-actions section-actions">
          <RouterLink class="button button-dark" to="/contato">
            Solicitar orçamento <span aria-hidden="true">→</span>
          </RouterLink>
          <a class="text-link" :href="whatsappUrl" target="_blank" rel="noopener">
            Falar no WhatsApp <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tinted section-compact">
    <div class="container label-layout">
      <div>
        <p class="eyebrow">Bula e registro</p>
        <h2>Leia a bula antes de usar.</h2>
        <p class="label-copy">
          Consulte sempre um engenheiro agrônomo e faça o manejo integrado de pragas. Produto
          dispensado de receituário agronômico.
        </p>
      </div>
      <div class="label-actions">
        <a
          v-if="label.bulaUrl"
          class="button button-dark"
          :href="$asset(label.bulaUrl)"
          target="_blank"
          rel="noopener"
        >
          Baixar bula (PDF) <span aria-hidden="true">↓</span>
        </a>
        <RouterLink v-else class="button button-dark" to="/contato">
          Solicitar bula <span aria-hidden="true">→</span>
        </RouterLink>
        <span v-if="label.mapaRegistro" class="label-pill">
          Registro MAPA nº {{ label.mapaRegistro }}
        </span>
      </div>
    </div>
  </section>

  <section class="contact-banner">
    <div class="container contact-banner-content">
      <div>
        <p class="eyebrow eyebrow-light">Consulte disponibilidade</p>
        <h2>Solicitar orçamento do <span class="nowrap">TeleGramma-P.</span></h2>
        <p>Fale com a nossa equipe sobre quantidades e condições de fornecimento.</p>
      </div>
      <div class="hero-actions contact-banner-actions">
        <RouterLink class="button button-light" to="/contato">
          Solicitar orçamento <span aria-hidden="true">→</span>
        </RouterLink>
        <a class="text-link text-link-light" :href="whatsappUrl" target="_blank" rel="noopener">
          WhatsApp <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>
