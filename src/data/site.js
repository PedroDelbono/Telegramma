export const company = {
  name: 'Telegramma Agentes Biológicos e Consultoria',
  legalName: 'Telegramma Agentes Biológicos e Consultoria Ltda.',
  email: 'comercial@telegramma.com.br',
  phone: '(14) 99905-4409',
  address: 'Rua Prudente de Morais, 1375 - Botucatu/SP - CEP 18607-760',
  addressLines: ['Rua Prudente de Morais, 1375', 'Botucatu/SP · CEP 18607-760'],
  // Campos vazios não aparecem no site. Preencha quando tiver os dados.
  cnpj: '',
  instagram: '', // ex.: 'https://instagram.com/telegramma'
  linkedin: '', // ex.: 'https://linkedin.com/company/telegramma'
}

export const whatsappUrl = `https://wa.me/55${company.phone.replace(/\D/g, '')}`
