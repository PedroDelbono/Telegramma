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
</template>
