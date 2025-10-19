# 📊 Configuração do Google Sheets para o Convite

Este guia vai te ajudar a configurar a integração com o Google Sheets para receber as confirmações de presença automaticamente.

## 🎯 O que você vai conseguir

- ✅ **Confirmações automáticas** - dados salvos diretamente na planilha
- ✅ **Organização completa** - todas as informações em um local
- ✅ **Backup automático** - dados nunca se perdem
- ✅ **Visualização em tempo real** - veja as confirmações chegando

## 📋 Passo a Passo Completo

### **Passo 1: Criar uma Planilha no Google Sheets**

1. **Acesse:** https://sheets.google.com/
2. **Clique em:** "Planilha em branco"
3. **Renomeie:** "Confirmações Borboletas - [sua data]"
4. **Anote o ID da planilha** da URL:
   ```
   https://docs.google.com/spreadsheets/d/SEU_ID_AQUI/edit
   ```

### **Passo 2: Configurar o Google Apps Script**

1. **Acesse:** https://script.google.com/
2. **Clique em:** "Novo projeto"
3. **Cole o código** do arquivo `google-apps-script.js`
4. **Substitua** `'1FUviboOjf3MoHmdFETjsu1iqQUumF9N0gtv3W5XUv0Q'` pelo ID da sua planilha
5. **Salve o projeto** (Ctrl+S)
6. **Nomeie:** "Confirmações Borboletas"

### **Passo 3: Implantar como Aplicativo Web**

1. **No Apps Script, clique em:** "Implantar" → "Nova implantação"
2. **Tipo:** "Aplicativo Web"
3. **Configurações:**
   - **Descrição:** "API para receber confirmações"
   - **Executar como:** "Eu"
   - **Quem tem acesso:** "Qualquer pessoa"
4. **Clique em:** "Implantar"
5. **Autorize** quando solicitado
6. **Copie a URL** gerada (será algo como):
   ```
   https://script.google.com/macros/s/SEU_SCRIPT_ID/exec
   ```

### **Passo 4: Atualizar o HTML**

1. **Abra** o arquivo `index.htm`
2. **Localize** a linha:
   ```javascript
   const response = await fetch('https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec', {
   ```
3. **Substitua** `YOUR_SCRIPT_ID` pela URL que você copiou
4. **Salve** o arquivo

### **Passo 5: Testar a Integração**

1. **Abra** o convite no navegador
2. **Preencha** o formulário de confirmação
3. **Envie** a confirmação
4. **Verifique** se os dados apareceram na planilha

## 📊 Estrutura da Planilha

### **Colunas que serão criadas automaticamente:**

| Coluna | Descrição | Exemplo |
|--------|-----------|---------|
| **Nome** | Nome do convidado | João Silva |
| **Vai Comparecer** | Sim/Não | sim |
| **Convidados** | Número de pessoas | 3 |
| **Nomes Convidados** | Nomes dos acompanhantes | Maria, Ana, Pedro |
| **Data Confirmação** | Data/hora da confirmação | 18/10/2025 15:30:45 |
| **Evento** | Nome do evento | Borboletas - 18/10/2025 15:00 |

### **Formatação Automática:**

- ✅ **Cabeçalho roxo** com texto branco
- ✅ **Linhas alternadas** (branco/cinza claro)
- ✅ **Colunas ajustadas** automaticamente
- ✅ **Fonte em negrito** no cabeçalho

## 🔧 Configurações Avançadas

### **Personalizar a Planilha:**

1. **Adicionar colunas extras** no Apps Script
2. **Modificar formatação** (cores, fontes)
3. **Adicionar validações** de dados
4. **Criar gráficos** automáticos

### **Exemplo de dados que chegam:**

```json
{
  "nome": "Maria Silva",
  "comparecer": "sim",
  "convidados": 2,
  "nomesConvidados": "João Silva, Ana Silva",
  "dataConfirmacao": "18/10/2025 15:30:45",
  "evento": "Borboletas - 18/10/2025 15:00"
}
```

## 🚨 Solução de Problemas

### **Problema: "Erro ao enviar para Google Sheets"**

**Soluções:**
1. **Verifique** se a URL do script está correta
2. **Confirme** se o script foi implantado como "Qualquer pessoa"
3. **Teste** se o script funciona acessando a URL diretamente
4. **Verifique** se o ID da planilha está correto

### **Problema: "Dados não aparecem na planilha"**

**Soluções:**
1. **Confirme** se a planilha existe
2. **Verifique** se o ID da planilha está correto
3. **Execute** a função `criarPlanilha()` no Apps Script
4. **Verifique** as permissões da planilha

### **Problema: "Erro de autorização"**

**Soluções:**
1. **Reautorize** o script no Google Apps Script
2. **Verifique** se está logado na conta correta
3. **Execute** o script manualmente uma vez
4. **Verifique** se a planilha é sua

## 📱 Teste Rápido

### **Para testar se está funcionando:**

1. **Acesse** a URL do seu script diretamente:
   ```
   https://script.google.com/macros/s/SEU_SCRIPT_ID/exec
   ```
2. **Deveria aparecer:** `{"status":"OK","message":"Script funcionando!"}`
3. **Se aparecer erro:** verifique as configurações

## 🎯 Resultado Final

Após configurar corretamente, você terá:

- ✅ **Planilha automática** recebendo confirmações
- ✅ **Dados organizados** em tempo real
- ✅ **Backup seguro** no Google Drive
- ✅ **Fácil compartilhamento** com outros organizadores
- ✅ **Exportação** para Excel/PDF quando necessário

## 💡 Dicas Importantes

1. **Mantenha** a planilha privada para proteger dados pessoais
2. **Faça backup** regular da planilha
3. **Teste** sempre após fazer alterações
4. **Monitore** as confirmações regularmente
5. **Compartilhe** a planilha apenas com pessoas confiáveis

---

**🎉 Pronto! Agora suas confirmações serão salvas automaticamente no Google Sheets!**

