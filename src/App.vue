<script setup>
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { company, whatsappUrl } from './data/site'

const route = useRoute()
const menuOpen = ref(false)
const currentYear = new Date().getFullYear()

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="container header-content">
        <RouterLink class="brand" to="/" aria-label="Telegramma - página inicial">
          <img class="brand-mark" :src="$asset('assets/telegramma-mark.png')" alt="" />
          <span class="brand-name">
            <img class="brand-wordmark" :src="$asset('assets/telegramma-wordmark.png')" alt="" />
            <small>Agentes biológicos e consultoria</small>
          </span>
        </RouterLink>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="main-navigation"
          @click="menuOpen = !menuOpen"
        >
          <span class="sr-only">{{ menuOpen ? 'Fechar menu' : 'Abrir menu' }}</span>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-navigation" class="main-navigation" :class="{ 'is-open': menuOpen }">
          <RouterLink to="/">Início</RouterLink>
          <RouterLink to="/quem-somos">Quem somos</RouterLink>
          <RouterLink to="/produtos">Produtos</RouterLink>
          <RouterLink class="nav-contact" to="/contato">Contato</RouterLink>
        </nav>
      </div>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <RouterLink class="footer-brand" to="/">{{ company.legalName }}</RouterLink>
          <p>Ciência e tecnologia a serviço do controle biológico.</p>
        </div>

        <nav class="footer-links" aria-label="Rodapé">
          <RouterLink to="/">Início</RouterLink>
          <RouterLink to="/quem-somos">Quem somos</RouterLink>
          <RouterLink to="/produtos">Produtos</RouterLink>
          <RouterLink to="/contato">Contato</RouterLink>
        </nav>

        <div class="footer-columns">
          <div>
            <span class="footer-label">Endereço</span>
            <p><template v-for="(line, i) in company.addressLines" :key="line"><br v-if="i" />{{ line }}</template></p>
          </div>
          <div>
            <span class="footer-label">Telefone</span>
            <p>
              <a :href="whatsappUrl" target="_blank" rel="noopener">{{ company.phone }} (WhatsApp)</a>
            </p>
          </div>
          <div>
            <span class="footer-label">E-mail</span>
            <p><a :href="`mailto:${company.email}`">{{ company.email }}</a></p>
          </div>
          <div v-if="company.cnpj">
            <span class="footer-label">CNPJ</span>
            <p>{{ company.cnpj }}</p>
          </div>
        </div>

        <div class="footer-bottom">
          <div v-if="company.instagram || company.linkedin" class="footer-social">
            <a v-if="company.instagram" :href="company.instagram" target="_blank" rel="noopener">Instagram</a>
            <a v-if="company.linkedin" :href="company.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          </div>
          <small>© {{ currentYear }} Telegramma. Todos os direitos reservados.</small>
        </div>
      </div>
    </footer>
  </div>
</template>
