<script setup>
import { RouterLink } from 'vue-router'
import { whatsappUrl } from '../data/site'

const reasons = [
  {
    title: 'Produção especializada',
    text: 'Criação voltada a agentes biológicos, com processos padronizados.',
  },
  {
    title: 'Equipe especializada',
    text: 'Profissionais com formação em entomologia e controle biológico acompanham a produção e o atendimento técnico.',
  },
  {
    title: 'Orientação técnica',
    text: 'Orientação sobre uso e disponibilidade direto com a equipe.',
  },
  {
    title: 'Controle de qualidade',
    text: 'Atenção a cada etapa, da criação à entrega.',
  },
]
</script>

<template>
  <section class="hero">
    <div class="container hero-content">
      <div class="hero-copy">
        <h1>Ciência e inovação a serviço do controle biológico</h1>
        <p class="hero-description">
          Soluções e tecnologias para o manejo de pragas agrícolas com conhecimento,
          qualidade e inovação.
        </p>
        <div class="hero-actions">
          <RouterLink class="button button-light" to="/contato">Solicitar orçamento</RouterLink>
          <a class="text-link text-link-light" :href="whatsappUrl" target="_blank" rel="noopener">
            Falar no WhatsApp <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div class="hero-illustration" aria-hidden="true">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <span class="hero-leaf leaf-one"></span>
        <span class="hero-leaf leaf-two"></span>
        <span class="hero-leaf leaf-three"></span>
        <span class="hero-dot dot-one"></span>
        <span class="hero-dot dot-two"></span>
        <span class="hero-dot dot-three"></span>
        <div class="hero-seal"><span>VIDA</span><strong>+</strong></div>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Nossas soluções</p>
          <h2>Soluções biológicas para o seu manejo</h2>
        </div>
        <RouterLink class="text-link" to="/produtos">Ver todos os produtos <span aria-hidden="true">→</span></RouterLink>
      </div>

      <div class="solution-grid">
        <RouterLink class="solution-card" to="/produtos/trichogramma-pretiosum">
          <div class="solution-visual" aria-hidden="true">
            <span class="solution-symbol symbol-egg"><i></i></span>
          </div>
          <span class="card-index">01 / PARASITOIDE DE OVOS</span>
          <h3>TeleGramma-P (<em>Trichogramma pretiosum</em>)</h3>
          <p>Vespa parasitoide que ataca ovos de lepidópteros-praga e interrompe o ciclo antes da eclosão da lagarta.</p>
          <span class="card-link">Conhecer o produto <span aria-hidden="true">→</span></span>
        </RouterLink>
        <RouterLink class="solution-card" to="/produtos/ovos-de-ephestia">
          <div class="solution-visual" aria-hidden="true">
            <span class="solution-symbol symbol-seed"><i></i><i></i></span>
          </div>
          <span class="card-index">02 / INSUMO BIOLÓGICO</span>
          <h3>Ovos de <em>Ephestia kuehniella</em></h3>
          <p>Hospedeiro alternativo para a criação de parasitoides, predadores e outros organismos benéficos.</p>
          <span class="card-link">Conhecer o produto <span aria-hidden="true">→</span></span>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p class="eyebrow">Por que a Telegramma</p>
      <div class="reasons-grid">
        <article v-for="reason in reasons" :key="reason.title" class="reason-item">
          <h3>{{ reason.title }}</h3>
          <p>{{ reason.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container home-about">
      <figure class="about-photo">
        <figcaption><strong>Foto temporária</strong> · biofábrica / equipe</figcaption>
      </figure>
      <div class="home-about-copy">
        <p class="eyebrow">Quem somos</p>
        <h2>Biologia que cultiva novas possibilidades.</h2>
        <p>
          A Telegramma produz e comercializa soluções biológicas e desenvolve tecnologias para
          o manejo de pragas agrícolas. Unimos conhecimento científico, qualidade de processos
          e inovação.
        </p>
        <RouterLink class="text-link" to="/quem-somos">Conheça nossa história <span aria-hidden="true">→</span></RouterLink>
      </div>
    </div>
  </section>

  <section class="contact-banner">
    <div class="container contact-banner-content">
      <div>
        <p class="eyebrow eyebrow-light">Vamos conversar?</p>
        <h2>Vamos avançar juntos no controle biológico?</h2>
        <p>Conte o que você precisa e nossa equipe retorna o contato.</p>
      </div>
      <a class="button button-light" :href="whatsappUrl" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </section>

  <a
    class="whatsapp-float"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener"
    aria-label="Falar no WhatsApp"
    title="Falar no WhatsApp"
  >
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.62l6.02-1.58a11.33 11.33 0 0 0 5.44 1.39h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04"/>
    </svg>
  </a>
</template>
