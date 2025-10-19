# 🔍 Debug - Google Sheets Não Registra Dados

## 🚨 Problema Identificado

A API está sendo executada com sucesso (status: "Concluído") mas **não está registrando dados** na planilha.

## 🔧 Solução com Logs de Debug

### **1. Código Atualizado com Logs**

✅ **Atualizei o `google-apps-script.js`** com logs detalhados para identificar onde está o problema.

### **2. Como Ver os Logs**

#### **Passo 1: Atualizar o Script**
1. **Abra:** https://script.google.com/
2. **Vá para seu projeto** "Projeto sem título"
3. **Cole o código atualizado** do arquivo `google-apps-script.js`
4. **Salve** (Ctrl+S)

#### **Passo 2: Reimplantar**
1. **Clique:** "Implantar" → "Gerenciar implantações"
2. **Clique no ícone** de configurações (engrenagem)
3. **Clique:** "Nova versão"
4. **Clique:** "Implantar"

#### **Passo 3: Testar e Ver Logs**
1. **Teste o formulário** novamente
2. **Vá para:** "Execuções" (ícone de relógio)
3. **Clique na execução** mais recente
4. **Veja os logs** na seção "Registros do Cloud"

### **3. O que Procurar nos Logs**

#### **✅ Logs de Sucesso:**
```
=== INÍCIO DA EXECUÇÃO ===
Dados recebidos (e): {...}
Usando dados de parameter (FormData)
Dados finais processados: {...}
ID da planilha: 1FUviboOjf3MoHmdFETjsu1iqQUumF9N0gtv3W5XUv0Q
Abrindo planilha...
Planilha aberta com sucesso
Última linha da planilha: 0
Criando cabeçalhos...
Cabeçalhos criados
Nova linha a ser adicionada: [...]
Adicionando linha à planilha...
Linha adicionada com sucesso
Nova última linha: 2
=== EXECUÇÃO CONCLUÍDA COM SUCESSO ===
```

#### **❌ Logs de Erro:**
```
=== ERRO NA EXECUÇÃO ===
Erro ao processar dados: [erro específico]
Stack trace: [detalhes do erro]
```

## 🎯 Possíveis Causas e Soluções

### **Causa 1: ID da Planilha Incorreto**
**Sintoma:** Erro ao abrir planilha
**Solução:**
1. **Verifique o ID** da planilha na URL
2. **Atualize** no código se necessário

### **Causa 2: Permissões da Planilha**
**Sintoma:** Erro de acesso à planilha
**Solução:**
1. **Abra a planilha** no Google Sheets
2. **Clique:** "Compartilhar"
3. **Adicione:** seu email com permissão "Editor"

### **Causa 3: Dados Não Chegando**
**Sintoma:** "Nenhum dado recebido" nos logs
**Solução:**
1. **Verifique** se o formulário está enviando dados
2. **Teste** com `teste-conexao.html`

### **Causa 4: Planilha Não Existe**
**Sintoma:** Erro ao abrir planilha por ID
**Solução:**
1. **Execute** a função `criarPlanilha()` no Apps Script
2. **Copie o novo ID** gerado
3. **Atualize** no código

## 🧪 Teste Rápido

### **Teste 1: Verificar se Script Funciona**
```javascript
// Cole no console do Apps Script e execute
function testarScript() {
  console.log('Teste iniciado');
  const SPREADSHEET_ID = '1FUviboOjf3MoHmdFETjsu1iqQUumF9N0gtv3W5XUv0Q';
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
  console.log('Planilha aberta:', sheet.getName());
  console.log('Última linha:', sheet.getLastRow());
}
```

### **Teste 2: Criar Planilha Nova**
```javascript
// Execute esta função no Apps Script
function criarPlanilhaTeste() {
  const planilha = SpreadsheetApp.create('Teste Borboletas - ' + new Date().toISOString());
  console.log('Nova planilha criada:', planilha.getUrl());
  console.log('ID:', planilha.getId());
  return planilha.getId();
}
```

## 📋 Checklist de Debug

- [ ] **Script atualizado** com logs de debug
- [ ] **Script reimplantado** com nova versão
- [ ] **Teste realizado** no formulário
- [ ] **Logs verificados** na seção "Execuções"
- [ ] **ID da planilha** verificado e correto
- [ ] **Permissões da planilha** configuradas
- [ ] **Planilha existe** e é acessível

## 🚨 Se Ainda Não Funcionar

### **Opção 1: Recriar Planilha**
1. **Execute:** `criarPlanilha()` no Apps Script
2. **Copie o novo ID**
3. **Atualize** no código
4. **Reimplante** o script

### **Opção 2: Verificar Permissões**
1. **Abra a planilha** no Google Sheets
2. **URL:** https://docs.google.com/spreadsheets/d/SEU_ID/edit
3. **Compartilhe** com seu email como "Editor"

### **Opção 3: Teste com Planilha Pública**
1. **Crie planilha nova**
2. **Defina como "Qualquer pessoa com o link pode editar"**
3. **Teste novamente**

## 💡 Dicas Importantes

1. **Sempre verifique os logs** após cada teste
2. **Mantenha o backup** no localStorage funcionando
3. **Teste com dados simples** primeiro
4. **Verifique se a planilha** realmente existe
5. **Use o arquivo de teste** para debug isolado

---

**🎯 Com os logs de debug, vamos identificar exatamente onde está o problema!**





