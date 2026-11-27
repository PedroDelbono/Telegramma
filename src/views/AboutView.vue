<script setup>
import { whatsappUrl } from '../data/site'

// Para trocar uma foto temporária, defina `image` com o caminho em public/
// (ex.: 'assets/minha-foto.jpg'). Enquanto for null, o placeholder é exibido.
const heroPhoto = { image: null, label: 'lavoura / controle biológico em campo' }

const activities = [
  {
    index: '01 / Produção e comercialização',
    title: 'Agentes biológicos para o campo e para a criação',
    image: null,
    label: 'produção de agentes biológicos',
  },
  {
    index: '02 / Desenvolvimento de tecnologias',
    title: 'Processos em evolução contínua',
    text: 'Aprimoramos os processos de produção, com atenção à eficiência operacional, ao controle de qualidade e à inovação tecnológica.',
    image: null,
    label: 'laboratório / processos',
  },
  {
    index: '03 / Consultoria',
    title: 'Apoio em cada etapa.',
    text: 'Orientação sobre o uso dos produtos, planejamento de liberações e acompanhamento próximo dos nossos clientes.',
    image: null,
    label: 'orientação técnica em campo',
  },
]

const values = [
  {
    number: '01',
    title: 'Conhecimento científico',
    text: 'Decisões baseadas em conhecimento técnico e pesquisa, com formação em entomologia e controle biológico.',
  },
  {
    number: '02',
    title: 'Qualidade',
    text: 'Atenção a cada etapa do processo produtivo e aos produtos entregues.',
  },
  {
    number: '03',
    title: 'Inovação',
    text: 'Busca contínua por melhorias nos processos e por novas tecnologias.',
  },
  {
    number: '04',
    title: 'Sustentabilidade',
    text: 'Alternativas biológicas integradas ao Manejo Integrado de Pragas.',
  },
]
</script>

<template>
  <section class="page-hero page-hero-green about-hero">
    <div class="container about-hero-content">
      <div>
        <p class="eyebrow eyebrow-light">Quem somos</p>
        <h1>Biologia que cultiva novas possibilidades.</h1>
        <p class="page-hero-copy">
          Ciência, qualidade e inovação a serviço de uma agricultura com mais alternativas
          biológicas.
        </p>
      </div>
      <figure class="about-photo about-photo-on-dark">
        <img v-if="heroPhoto.image" :src="$asset(heroPhoto.image)" :alt="heroPhoto.label" />
        <figcaption v-else><strong>Foto temporária</strong> · {{ heroPhoto.label }}</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container about-history">
      <div class="about-founding">
        <div class="about-founding-label">
          <img :src="$asset('assets/telegramma-mark.png')" alt="" />
          <span>Fundação</span>
        </div>
        <strong class="about-year">2024</strong>
        <span class="about-place">Botucatu, SP</span>
      </div>
      <div class="about-history-copy">
        <p class="eyebrow">Nossa história</p>
        <h2>Do conhecimento científico ao campo.</h2>
        <p>
          A Telegramma foi fundada em 2024, em Botucatu (SP), mas sua história começou antes,
          no trabalho de desenvolver criações ao lado de parceiros da Faculdade de Ciências
          Agronômicas da Unesp.
        </p>
        <p>
          Dessa convivência com a ciência nasceu a vontade de levar o controle biológico mais
          longe, do laboratório ao campo. Seguimos lado a lado com a universidade e trabalhamos
          para que produtores e biofábricas tenham acesso a soluções biológicas de qualidade.
        </p>
      </div>
    </div>
  </section>

  <section class="about-mission">
    <div class="container">
      <p class="eyebrow eyebrow-light">Nossa missão</p>
      <h2>Ampliar o acesso a soluções biológicas para o manejo de pragas agrícolas.</h2>
      <p>Com conhecimento científico, qualidade e inovação.</p>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <p class="eyebrow">O que fazemos</p>
      <h2 class="about-section-title">Soluções biológicas, do laboratório à aplicação.</h2>

      <div class="about-activities">
        <article v-for="item in activities" :key="item.index" class="about-activity">
          <figure class="about-photo">
            <img v-if="item.image" :src="$asset(item.image)" :alt="item.label" />
            <figcaption v-else><strong>Foto temporária</strong> · {{ item.label }}</figcaption>
          </figure>
          <div class="about-activity-copy">
            <p class="eyebrow">{{ item.index }}</p>
            <h3>{{ item.title }}</h3>
            <p v-if="item.text">{{ item.text }}</p>
            <p v-else>
              TeleGramma-P (<em>Trichogramma pretiosum</em>) e ovos de
              <em>Ephestia kuehniella</em>, insumos usados em programas de controle biológico
              de pragas agrícolas.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p class="eyebrow">Nossos valores</p>
      <h2 class="about-section-title">O que guia o nosso trabalho.</h2>

      <div class="about-values">
        <article v-for="value in values" :key="value.number" class="about-value">
          <span>{{ value.number }}</span>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="contact-banner">
    <div class="container contact-banner-content">
      <div>
        <h2>Quer conhecer nosso trabalho de perto?</h2>
        <p>Fale com a equipe para tirar dúvidas ou conversar sobre parcerias.</p>
      </div>
      <a class="button button-light" :href="whatsappUrl" target="_blank" rel="noopener">
        Falar no WhatsApp
      </a>
    </div>
  </section>
</template>
