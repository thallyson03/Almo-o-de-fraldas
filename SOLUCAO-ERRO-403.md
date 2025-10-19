# 🚨 Solução para Erro 403 (Forbidden) - Google Sheets

## ❌ Problema Identificado

```
POST https://script.google.com/macros/s/SEU_SCRIPT_ID/exec net::ERR_ABORTED 403 (Forbidden)
```

Este erro indica que o Google Apps Script não tem as permissões corretas para receber dados externos.

## 🔧 Soluções (em ordem de prioridade)

### **Solução 1: Reconfigurar Permissões do Script**

1. **Acesse:** https://script.google.com/
2. **Abra seu projeto** "Confirmações Borboletas"
3. **Clique em:** "Implantar" → "Gerenciar implantações"
4. **Clique no ícone** de configurações (engrenagem)
5. **Altere para:**
   - **Executar como:** "Eu"
   - **Quem tem acesso:** "Qualquer pessoa"
6. **Clique:** "Salvar"
7. **Teste novamente**

### **Solução 2: Recriar a Implantação**

1. **No Apps Script, clique:** "Implantar" → "Nova implantação"
2. **Tipo:** "Aplicativo Web"
3. **Configurações:**
   - **Descrição:** "API Confirmações v2"
   - **Executar como:** "Eu"
   - **Quem tem acesso:** "Qualquer pessoa"
4. **Clique:** "Implantar"
5. **Copie a NOVA URL** gerada
6. **Substitua no HTML** a URL antiga pela nova

### **Solução 3: Verificar Autorizações**

1. **No Apps Script, clique:** "Autorizar" (se aparecer)
2. **Selecione sua conta** Google
3. **Clique:** "Avançado" → "Ir para [nome do projeto] (não seguro)"
4. **Clique:** "Permitir"
5. **Teste novamente**

### **Solução 4: Testar Script Diretamente**

1. **Acesse a URL** do seu script diretamente:
   ```
   https://script.google.com/macros/s/SEU_SCRIPT_ID/exec
   ```
2. **Deveria aparecer:** `{"status":"OK","message":"Script funcionando!"}`
3. **Se der erro:** o script não está configurado corretamente

## 🧪 Teste de Conectividade

### **Teste 1: Verificar Acesso**
```bash
# Cole esta URL no navegador (substitua SEU_SCRIPT_ID)
https://script.google.com/macros/s/SEU_SCRIPT_ID/exec
```

**Resultado esperado:**
```json
{"status":"OK","message":"Script funcionando!"}
```

### **Teste 2: Testar com cURL**
```bash
curl -X POST "https://script.google.com/macros/s/SEU_SCRIPT_ID/exec" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nome=Teste&comparecer=sim&convidados=1"
```

### **Teste 3: Usar o arquivo de teste**
1. **Abra:** `teste-conexao.html`
2. **Cole sua URL** do script
3. **Preencha dados** de teste
4. **Clique:** "Testar Conexão"

## 🔄 Alternativa: Usar Modo GET (Temporário)

Se o POST continuar dando erro, você pode usar GET temporariamente:

### **Modificar o HTML:**
```javascript
// Substitua o fetch POST por GET com parâmetros na URL
const params = new URLSearchParams({
  nome: formData.name,
  comparecer: formData.attend,
  convidados: formData.guests,
  nomesConvidados: formData.guestsNames,
  dataConfirmacao: new Date().toLocaleString('pt-BR'),
  evento: 'Borboletas - 18/10/2025 15:00'
});

const response = await fetch(`https://script.google.com/macros/s/SEU_SCRIPT_ID/exec?${params}`, {
  method: 'GET',
  mode: 'no-cors'
});
```

### **Modificar o Apps Script:**
```javascript
function doGet(e) {
  // Mesmo código do doPost, mas usando e.parameter
  let data = e.parameter;
  // ... resto do código igual
}
```

## 🎯 Checklist de Verificação

- [ ] **Script implantado** como "Aplicativo Web"
- [ ] **Executar como:** "Eu"
- [ ] **Quem tem acesso:** "Qualquer pessoa"
- [ ] **Script autorizado** (sem erros de permissão)
- [ ] **URL acessível** diretamente no navegador
- [ ] **Planilha existe** e ID está correto
- [ ] **Teste realizado** com `teste-conexao.html`

## 🚨 Se Nada Funcionar

### **Opção 1: Recriar do Zero**
1. **Excluir** o projeto atual no Apps Script
2. **Criar novo projeto**
3. **Colar código** atualizado
4. **Configurar** permissões corretamente
5. **Implantar** como aplicativo web

### **Opção 2: Usar Apenas Local Storage**
Se o Google Sheets não funcionar, o sistema já tem backup local:
- ✅ **Dados salvos** no navegador
- ✅ **Modal de presentes** funciona normalmente
- ✅ **Experiência completa** para o usuário

## 💡 Dicas Importantes

1. **Sempre teste** a URL diretamente primeiro
2. **Verifique permissões** antes de testar o formulário
3. **Use o arquivo de teste** para debug
4. **Mantenha backup** dos dados no localStorage
5. **Teste em navegador anônimo** para evitar cache

## 📞 Suporte Adicional

Se o problema persistir:
1. **Verifique** se a conta Google tem permissões
2. **Teste** com outra conta Google
3. **Verifique** se o Google Apps Script está habilitado
4. **Consulte** a documentação oficial do Google Apps Script

---

**🎯 O erro 403 é geralmente resolvido reconfigurando as permissões do script!**





