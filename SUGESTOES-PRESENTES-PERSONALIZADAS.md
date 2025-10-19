# 🎁 Sistema de Sugestões de Presentes Personalizadas

## 📋 Como Funciona

O sistema permite enviar convites únicos para cada convidado com sugestões de presentes específicas baseadas no **tamanho da fralda** escolhido. Cada tamanho tem sugestões personalizadas com diferentes marcas, preços e quantidades.

## 🔗 URLs Personalizadas

### **Estrutura da URL:**
```
https://seudominio.com/index.htm?size=TAMANHO&name=NOME
```

### **Parâmetros Disponíveis:**
- `size` - Tamanho da fralda (RN, P, M, G, GG, default)
- `name` - Nome do convidado (opcional)

## 📝 Exemplos de URLs

### **Para Fraldas RN (Recém-Nascido):**
```
https://seudominio.com/index.htm?size=RN&name=Maria%20e%20João
```
- Mostra sugestões específicas para fraldas RN
- Título personalizado: "Sugestões de Fraldas RN para Maria e João 👶"
- Inclui: Huggies, Pampers, Monica, Pom Pom + Kit RN Premium

### **Para Fraldas P (Pequeno):**
```
https://seudominio.com/index.htm?size=P&name=Ana
```
- Mostra sugestões para fraldas P (3-6kg)
- Título personalizado: "Sugestões de Fraldas P para Ana 👶"
- Inclui: Marcas premium e nacionais + Kit P Crescimento

### **Para Fraldas M (Médio):**
```
https://seudominio.com/index.htm?size=M&name=Primo%20Lucas
```
- Mostra sugestões para fraldas M (5-9kg) - o mais versátil!
- Título personalizado: "Sugestões de Fraldas M para Primo Lucas 👶"
- Inclui: 6 opções incluindo kits M Versátil e M/G Transição

### **Para Fraldas G (Grande):**
```
https://seudominio.com/index.htm?size=G&name=Família%20Silva
```
- Mostra sugestões para fraldas G (8-12kg)
- Título personalizado: "Sugestões de Fraldas G para Família Silva 👶"
- Inclui: Fraldas para bebês ativos + Kit G Ativo

### **Para Fraldas GG (Extra Grande):**
```
https://seudominio.com/index.htm?size=GG&name=Padrinho%20Carlos
```
- Mostra sugestões para fraldas GG (11kg+)
- Título personalizado: "Sugestões de Fraldas GG para Padrinho Carlos 👶"
- Inclui: Fraldas para bebês grandinhos + Kit GG Grandão

### **Convite Geral (sem parâmetros):**
```
https://seudominio.com/index.htm
```
- Mostra sugestões gerais com todos os tamanhos
- Título: "Sugestões Gerais de Fraldas 👶"
- Inclui: Kits variados, premium, econômico e vale presente

## 🎯 Tamanhos de Fraldas e Suas Sugestões

### **👶 RN (Recém-Nascido) - 0 a 3 meses (até 5kg)**
- **Huggies Confort Plus RN** - Proteção extra + recorte umbilical (R$ 45-65)
- **Pampers Premium Care RN** - Proteção 360° premium (R$ 50-70)
- **Monica RN** - Qualidade nacional (R$ 35-50)
- **Pom Pom RN** - Tecnologia brasileira (R$ 30-45)
- **Kit RN Premium** - 2 pacotes premium (R$ 80-120)

### **👶 P (Pequeno) - 3 a 6 meses (3-6kg)**
- **Huggies Confort Plus P** - Ajuste anatômico (R$ 50-70)
- **Pampers Premium Care P** - Proteção de 12h (R$ 55-75)
- **Monica P** - Qualidade nacional (R$ 40-55)
- **Pom Pom P** - Custo-benefício (R$ 35-50)
- **Kit P Crescimento** - Pacote especial (R$ 85-125)

### **👶 M (Médio) - 6 a 12 meses (5-9kg) - O mais versátil!**
- **Huggies Confort Plus M** - Flexibilidade extra (R$ 55-75)
- **Pampers Premium Care M** - Proteção noturna (R$ 60-80)
- **Monica M** - Qualidade nacional (R$ 45-60)
- **Pom Pom M** - Econômicas (R$ 40-55)
- **Kit M Versátil** - O mais usado! (R$ 90-130)
- **Kit M/G Transição** - Entre tamanhos (R$ 100-150)

### **👶 G (Grande) - 12 a 18 meses (8-12kg)**
- **Huggies Confort Plus G** - Para bebês ativos (R$ 60-80)
- **Pampers Premium Care G** - Proteção de movimento (R$ 65-85)
- **Monica G** - Qualidade nacional (R$ 50-65)
- **Pom Pom G** - Para bebês grandes (R$ 45-60)
- **Kit G Ativo** - Em movimento (R$ 95-135)

### **👶 GG (Extra Grande) - 18+ meses (11kg+)**
- **Huggies Confort Plus GG** - Para bebês grandes (R$ 65-85)
- **Pampers Premium Care GG** - Máxima proteção (R$ 70-90)
- **Monica GG** - Qualidade nacional (R$ 55-70)
- **Pom Pom GG** - Para grandinhos (R$ 50-65)
- **Kit GG Grandão** - Grandes e ativos (R$ 100-140)

## 🛠️ Como Personalizar as Sugestões

### **1. Adicionar Novos Tamanhos de Fraldas**

No arquivo `index.htm`, na classe `DiaperSuggestions`, adicione:

```javascript
'novotamanho': {
  title: 'Fraldas Novo Tamanho 👶',
  description: 'Para bebês de X a Y meses (peso)',
  diapers: [
    {
      name: 'Nova Marca - Tamanho',
      description: 'Descrição da fralda',
      price: 'R$ 50-100',
      quantity: 'XX unidades',
      emoji: '👶'
    }
  ]
}
```

### **2. Modificar Sugestões Existentes**

Edite o objeto `diaperDatabase` na classe `DiaperSuggestions`:

```javascript
'RN': {
  title: 'Fraldas Recém-Nascido (RN) 👶',
  description: 'Para bebês de 0 a 3 meses (até 5kg)',
  diapers: [
    // Adicione, remova ou modifique fraldas aqui
  ]
}
```

### **3. Adicionar Novas Marcas**

Para cada tamanho, adicione novas marcas:

```javascript
{
  name: 'Nova Marca RN',
  description: 'Descrição da nova marca',
  price: 'R$ 40-60',
  quantity: '36 unidades',
  emoji: '🇧🇷'
}
```

### **4. Personalizar Kits**

Modifique os kits existentes ou crie novos:

```javascript
{
  name: 'Kit Personalizado',
  description: 'Pacote com suas preferências',
  price: 'R$ 80-120',
  quantity: '60 unidades',
  emoji: '📦'
}
```

## 📱 Como Enviar os Convites

### **Método 1: WhatsApp**
1. Escolha o tamanho de fralda mais adequado para o convidado
2. Copie a URL personalizada: `https://seudominio.com/index.htm?size=TAMANHO&name=NOME`
3. Cole no WhatsApp com uma mensagem personalizada
4. Exemplo: "Oi Maria! Você está convidada para nosso chá de fraldas! Preparei sugestões especiais de fraldas RN para você: [URL]"

### **Método 2: Email**
1. Use a URL personalizada como link no email
2. Adicione texto explicando o tamanho escolhido
3. Exemplo: "Preparei sugestões de fraldas P especialmente para você, ideal para bebês de 3 a 6 meses!"

### **Método 3: Mensagem de Texto**
1. Envie a URL personalizada por SMS
2. Adicione contexto sobre o tamanho escolhido
3. Exemplo: "Convite para chá de fraldas! Sugestões de fraldas M (o mais versátil): [URL]"

## 🎨 Personalização Visual

### **Cores e Temas**
- As sugestões seguem o tema de borboletas
- Cores: roxo (#8b5cf6) e rosa (#ec4899)
- Gradientes suaves e elegantes

### **Layout Responsivo**
- Adapta-se a dispositivos móveis
- Grid de presentes rápidos
- Categorias com badges coloridas

## 📊 Funcionalidades Extras

### **Presentes Rápidos**
- Grid com 6 opções rápidas
- Preços acessíveis
- Emojis temáticos

### **Categorização**
- Cada presente tem uma categoria
- Badges coloridas para identificação
- Organização visual clara

### **Preços Indicativos**
- Faixa de preços realista
- Ajuda na escolha do presente
- Considera diferentes orçamentos

## 🔧 Configurações Avançadas

### **Adicionar Links para Compras**
Modifique o HTML das sugestões para incluir links:

```javascript
const giftsHTML = giftData.gifts.map(gift => `
  <div class="gift-suggestion">
    <div class="gift-name">${gift.emoji} ${gift.name}</div>
    <div class="gift-description">${gift.description}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
      <span class="gift-category">${gift.category}</span>
      <span class="gift-price">${gift.price}</span>
    </div>
    <a href="${gift.link}" class="gift-link" target="_blank">Ver produto</a>
  </div>
`).join('');
```

### **Integração com Google Sheets**
As sugestões podem ser integradas com o sistema de confirmações para rastrear quais presentes foram escolhidos.

## 📋 Lista de Verificação

### **Antes de Enviar:**
- [ ] Testar todas as URLs personalizadas
- [ ] Verificar se as sugestões estão adequadas
- [ ] Confirmar preços atualizados
- [ ] Testar em dispositivos móveis
- [ ] Validar nomes dos convidados

### **Após Enviar:**
- [ ] Monitorar confirmações
- [ ] Ajustar sugestões conforme feedback
- [ ] Atualizar preços se necessário
- [ ] Adicionar novos tipos de convidados

## 🎯 Vantagens do Sistema

### **Para o Organizador:**
- ✅ Convites personalizados por tamanho de fralda
- ✅ Controle sobre quais tamanhos receber
- ✅ Sugestões organizadas por necessidade
- ✅ Facilita a escolha dos convidados
- ✅ Evita duplicação de tamanhos

### **Para os Convidados:**
- ✅ Sugestões específicas para o tamanho escolhido
- ✅ Preços e quantidades claros
- ✅ Opções para diferentes orçamentos (premium, nacional, econômico)
- ✅ Informações detalhadas sobre cada produto
- ✅ Experiência personalizada e útil

---

**🎁 Seu sistema de sugestões personalizadas está pronto para encantar cada convidado com presentes perfeitos!**


