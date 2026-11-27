<script setup>
import { ref } from 'vue'
import { company } from '../data/site'

const interests = ['TeleGramma-P', 'Ovos de Ephestia', 'Consultoria', 'Outro']

const form = ref({
  name: '',
  phone: '',
  email: '',
  city: '',
  interest: '',
  message: '',
  consent: false,
})
const notice = ref('')
const noticeType = ref('info')

function submitForm() {
  if (!company.email) {
    noticeType.value = 'error'
    notice.value =
      'O e-mail comercial ainda não foi configurado. Adicione o endereço em src/data/site.js para habilitar o envio.'
    return
  }

  const f = form.value
  const subject = encodeURIComponent(`Contato pelo site - ${f.interest}`)
  const body = encodeURIComponent(
    [
      `Nome: ${f.name}`,
      `Telefone/WhatsApp: ${f.phone}`,
      `E-mail: ${f.email || '-'}`,
      `Cidade/Estado: ${f.city}`,
      `Interesse: ${f.interest}`,
      '',
      f.message || '',
      '',
      'Concordo que a Telegramma use meus dados para responder a este contato.',
    ].join('\n'),
  )

  window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
  noticeType.value = 'info'
  notice.value = 'Abrimos seu aplicativo de e-mail para você enviar a mensagem.'
}
</script>

<template>
  <section class="page-hero page-hero-green contact-page-hero">
    <div class="container">
      <p class="eyebrow eyebrow-light">Contato</p>
      <h1>Vamos conversar sobre controle biológico?</h1>
      <p class="page-hero-copy">
        Nossa equipe pode ajudar você a conhecer os produtos, as aplicações e as possibilidades
        de parceria.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container contact-layout">
      <div class="contact-intro">
        <p class="eyebrow">Fale com a Telegramma</p>
        <h2>Conte um pouco sobre o que você precisa.</h2>
        <p>
          Preencha o formulário para preparar uma mensagem no seu aplicativo de e-mail. O site
          não armazena nem envia seus dados para um servidor.
        </p>
        <div class="contact-details">
          <div v-if="company.email">
            <span>E-mail</span>
            <a :href="`mailto:${company.email}`">{{ company.email }}</a>
          </div>
          <div v-if="company.phone">
            <span>Telefone e WhatsApp</span>
            <a :href="`tel:${company.phone.replace(/\D/g, '')}`">{{ company.phone }}</a>
          </div>
          <p v-if="!company.email && !company.phone" class="fine-print">
            Os dados comerciais ainda não foram adicionados ao site.
          </p>
        </div>
      </div>

      <form class="contact-form" @submit.prevent="submitForm">
        <label>
          Nome *
          <input v-model.trim="form.name" name="name" autocomplete="name" required />
        </label>
        <div class="form-row">
          <label>
            Telefone/WhatsApp *
            <input
              v-model.trim="form.phone"
              type="tel"
              name="phone"
              autocomplete="tel"
              placeholder="(00) 00000-0000"
              required
            />
          </label>
          <label>
            E-mail
            <input v-model.trim="form.email" type="email" name="email" autocomplete="email" />
          </label>
        </div>
        <div class="form-row">
          <label>
            Cidade/Estado *
            <input
              v-model.trim="form.city"
              name="city"
              autocomplete="address-level2"
              placeholder="Ex.: Botucatu/SP"
              required
            />
          </label>
          <label>
            Interesse *
            <select v-model="form.interest" name="interest" required>
              <option value="" disabled>Selecione</option>
              <option v-for="item in interests" :key="item" :value="item">{{ item }}</option>
            </select>
          </label>
        </div>
        <label>
          Mensagem
          <textarea v-model.trim="form.message" name="message" rows="5"></textarea>
        </label>
        <label class="form-consent">
          <input v-model="form.consent" type="checkbox" name="consent" required />
          <span>Concordo que a Telegramma use meus dados para responder a este contato.</span>
        </label>
        <p class="fine-print form-required-note">* Campos obrigatórios</p>
        <p v-if="notice" class="form-notice" :class="`notice-${noticeType}`" role="status">
          {{ notice }}
        </p>
        <button class="button button-dark" type="submit">Enviar mensagem <span aria-hidden="true">→</span></button>
      </form>
    </div>
  </section>
</template>
