<script setup>
import { RouterLink } from 'vue-router'
import { whatsappUrl } from '../data/site'

const applications = [
  {
    icon: 'wasp',
    title: 'Parasitoides de ovos',
    text: 'Hospedeiro alternativo para criação e multiplicação de parasitoides do gênero <em>Trichogramma</em>.',
  },
  {
    icon: 'larva',
    title: 'Insetos predadores',
    text: 'Alimento utilizado na criação de predadores, como crisopídeos, incluindo <em>Chrysoperla externa</em>.',
  },
  {
    icon: 'mite',
    title: 'Ácaros predadores',
    text: 'Fonte alimentar utilizada em sistemas de criação de determinados ácaros predadores.',
  },
  {
    icon: 'dish',
    title: 'Pesquisa e desenvolvimento',
    text: 'Utilização em estudos de biologia, nutrição, comportamento e desenvolvimento de inimigos naturais.',
  },
]

const supplyItems = [
  'Quantidade e frequência dos pedidos',
  'Ovos viáveis ou inviabilizados, conforme o uso',
  'Condições e prazo de entrega, de acordo com a sua localização',
]

const audiences = [
  'Biofábricas e empresas produtoras de parasitoides e predadores',
  'Laboratórios de criação de insetos e ácaros',
  'Universidades e instituições de pesquisa',
  'Empresas de desenvolvimento de tecnologias biológicas',
]
</script>

<template>
  <section class="detail-hero detail-hero-ephestia">
    <div class="container detail-hero-split">
      <div class="detail-hero-content">
        <RouterLink class="back-link" to="/#produtos">← Todos os produtos</RouterLink>
        <p class="eyebrow eyebrow-light">Insumo para controle biológico</p>
        <h1>Ovos de <em>Ephestia kuehniella</em></h1>
        <p class="detail-hero-lead">
          Um hospedeiro alternativo versátil para a criação de agentes de controle biológico.
        </p>
        <div class="hero-actions">
          <RouterLink class="button button-light" to="/contato">Solicitar orçamento</RouterLink>
          <a class="text-link text-link-light" :href="whatsappUrl" target="_blank" rel="noopener">
            Falar no WhatsApp <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
    <div class="ephestia-pattern" aria-hidden="true">
      <span></span><span></span><span></span><span></span><span></span><span></span>
    </div>
  </section>

  <section class="section">
    <div class="container reading-layout reading-layout-center">
      <div class="reading-heading">
        <p class="eyebrow">Conheça o produto</p>
        <h2>Um insumo versátil para a criação de inimigos naturais.</h2>
      </div>
      <div class="reading-copy">
        <p>
          Os ovos de <em>Ephestia kuehniella</em> são utilizados como alimento e hospedeiro
          alternativo na criação de diferentes organismos benéficos, incluindo parasitoides e
          predadores empregados em programas de controle biológico de pragas agrícolas.
        </p>
        <p>
          Conhecida como traça-da-farinha, <em>Ephestia kuehniella</em> é uma espécie de
          lepidóptero cujos ovos são um insumo estratégico para biofábricas, laboratórios e
          empresas especializadas em controle biológico.
        </p>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Principais aplicações</p>
          <h2>Um recurso para diferentes criações.</h2>
        </div>
        <p>Utilizado em sistemas controlados de criação e multiplicação de organismos benéficos.</p>
      </div>
      <div class="application-cards">
        <article v-for="item in applications" :key="item.title" class="application-card">
          <span class="application-icon" aria-hidden="true">
            <svg v-if="item.icon === 'wasp'" viewBox="0 0 32 32">
              <ellipse cx="17" cy="18" rx="7" ry="3.2" transform="rotate(-25 17 18)" />
              <circle cx="9.5" cy="21.5" r="2.2" />
              <path d="M14 15c-2-5-7-7-9-5s2 5 7 6M17 14c1-5 6-8 8-6s-1 6-6 7M8 20l-3-3M8 20l-4 1M14 21l-1 5M18 20l1 5M21 19l3 4" />
              <path d="M18.5 16.5l1.5 3.2M21 15.4l1.4 3" />
            </svg>
            <svg v-else-if="item.icon === 'larva'" viewBox="0 0 32 32">
              <path d="M4 18c0-3 2-5 5-5h15c2.5 0 4 1.6 4 3.6S26.5 20 24 20H9" />
              <path d="M10 13v7M14 13v7M18 13v7M22 13v7" />
              <circle cx="7" cy="16" r="0.8" />
              <path d="M8 20l-1 3M12 20l-1 3M16 20l-1 3M20 20l-1 3M24 20l-1 3M5 14l-2-3" />
            </svg>
            <svg v-else-if="item.icon === 'mite'" viewBox="0 0 32 32">
              <ellipse cx="16" cy="18" rx="5.5" ry="6.5" />
              <circle cx="16" cy="10" r="2.5" />
              <path d="M11 15l-5-4M11 18H5M11 21l-5 4M21 15l5-4M21 18h6M21 21l5 4M15 8l-2-3M17 8l2-3" />
              <circle cx="16" cy="18" r="1.6" />
            </svg>
            <svg v-else viewBox="0 0 32 32">
              <ellipse cx="16" cy="17" rx="11" ry="6" />
              <path d="M5 17v2c0 3.3 4.9 6 11 6s11-2.7 11-6v-2" />
              <circle cx="12" cy="16" r="1" /><circle cx="16" cy="18" r="1" /><circle cx="19" cy="15" r="1" />
              <circle cx="14" cy="14" r="0.8" /><circle cx="21" cy="18" r="0.8" />
            </svg>
          </span>
          <h3>{{ item.title }}</h3>
          <p v-html="item.text"></p>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container audience-layout">
      <div>
        <p class="eyebrow">Fornecimento</p>
        <h2>Fornecimento sob medida.</h2>
        <p class="layout-lead">
          Conte o que você precisa e organizamos o fornecimento para a sua operação.
        </p>
      </div>
      <div>
        <ul class="audience-list">
          <li v-for="item in supplyItems" :key="item">{{ item }}</li>
        </ul>
        <div class="reference-note">
          <p class="eyebrow">Referência</p>
          <strong>Em 1 g, há aproximadamente 36.000 ovos.</strong>
        </div>
        <p class="fine-print">
          Para receber seu orçamento, conte a quantidade que precisa, a frequência, o que pretende
          criar e a sua cidade.
        </p>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container audience-layout">
      <div>
        <p class="eyebrow">Para quem é indicado?</p>
        <h2>Para quem trabalha com biologia aplicada.</h2>
      </div>
      <div>
        <ul class="audience-list">
          <li v-for="audience in audiences" :key="audience">{{ audience }}</li>
        </ul>
        <p class="fine-print">
          Insumo para criação de organismos benéficos, não indicado para aplicação direta na lavoura.
        </p>
      </div>
    </div>
  </section>

  <section class="contact-banner">
    <div class="container contact-banner-stacked">
      <p class="eyebrow eyebrow-light">Consulte disponibilidade</p>
      <h2>Vamos definir o fornecimento para a sua operação?</h2>
      <p>Consulte quantidades e condições de fornecimento.</p>
      <RouterLink class="button button-light" to="/contato">Solicitar orçamento <span aria-hidden="true">→</span></RouterLink>
    </div>
  </section>
</template>
