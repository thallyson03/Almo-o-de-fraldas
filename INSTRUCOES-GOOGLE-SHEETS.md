# 🦋 Integração com Google Sheets - Instruções Completas

## 📋 Passo a Passo para Configurar

### 1️⃣ Criar a Planilha
1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha
3. Nomeie como "Confirmações Borboletas"
4. **IMPORTANTE**: Copie o ID da planilha da URL:
   ```
   https://docs.google.com/spreadsheets/d/SEU_ID_AQUI/edit
   ```

### 2️⃣ Configurar Google Apps Script
1. Acesse [Google Apps Script](https://script.google.com)
2. Clique em "Novo Projeto"
3. Cole o código do arquivo `google-apps-script.js`
4. **Substitua** `'SEU_ID_DA_PLANILHA'` pelo ID copiado no passo 1
5. Salve o projeto (Ctrl+S)
6. Nomeie o projeto como "Confirmações Borboletas"

### 3️⃣ Implantar como Aplicativo Web
1. No Google Apps Script, clique em "Implantar" > "Nova implantação"
2. Escolha tipo: "Aplicativo Web"
3. Execute como: "Eu"
4. Quem tem acesso: "Qualquer pessoa"
5. Clique em "Implantar"
6. **IMPORTANTE**: Copie a URL gerada (algo como):
   ```
   https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 4️⃣ Atualizar o HTML
1. Abra o arquivo `index.htm`
2. Encontre a linha com `YOUR_SCRIPT_ID`
3. Substitua pela URL completa copiada no passo 3

### 5️⃣ Testar a Integração
1. Abra o convite no navegador
2. Preencha o formulário de confirmação
3. Verifique se os dados aparecem na planilha

## 🔧 Configurações Avançadas

### Personalizar Colunas da Planilha
Você pode modificar as colunas editando o código do Google Apps Script:

```javascript
// Cabeçalhos personalizados
['Nome', 'Email', 'Vai Comparecer', 'Convidados', 'Data Confirmação', 'Evento']

// Adicionar novas colunas
['Nome', 'Email', 'Telefone', 'Vai Comparecer', 'Convidados', 'Observações', 'Data Confirmação', 'Evento']
```

### Configurar Notificações por Email
Adicione este código no Google Apps Script para receber notificações:

```javascript
function enviarNotificacao(dados) {
  const email = 'seu-email@gmail.com';
  const assunto = 'Nova Confirmação - Borboletas';
  const corpo = `
    Nova confirmação recebida:
    
    Nome: ${dados.nome}
    Email: ${dados.email}
    Vai comparecer: ${dados.comparecer}
    Convidados: ${dados.convidados}
    Data: ${dados.dataConfirmacao}
  `;
  
  MailApp.sendEmail(email, assunto, corpo);
}
```

## 🛠️ Solução de Problemas

### Erro: "Script não encontrado"
- Verifique se a URL está correta
- Confirme se o script foi implantado corretamente
- Teste acessando a URL diretamente no navegador

### Erro: "Permissão negada"
- Verifique se o script tem permissão para acessar a planilha
- Confirme se a planilha está compartilhada com o email do script

### Dados não aparecem na planilha
- Verifique se o ID da planilha está correto
- Confirme se o script está ativo
- Verifique os logs do Google Apps Script

## 📊 Visualizar Dados

### Acessar a Planilha
1. Vá para [Google Sheets](https://sheets.google.com)
2. Encontre sua planilha "Confirmações Borboletas"
3. Os dados aparecerão automaticamente conforme as confirmações chegam

### Exportar Dados
- **Excel**: Arquivo > Download > Microsoft Excel
- **PDF**: Arquivo > Download > PDF
- **CSV**: Arquivo > Download > Valores separados por vírgula

## 🔒 Segurança

### Compartilhamento da Planilha
- Mantenha a planilha privada
- Compartilhe apenas com pessoas autorizadas
- Use "Visualizar" em vez de "Editar" para convidados

### Backup dos Dados
- Configure backup automático no Google Drive
- Exporte dados regularmente
- Mantenha cópias locais importantes

## 📱 Funcionalidades Extras

### Dashboard de Confirmações
Crie gráficos na planilha para visualizar:
- Total de confirmados
- Número de convidados por pessoa
- Confirmações por dia

### Filtros e Ordenação
- Use filtros para organizar dados
- Ordene por data de confirmação
- Filtre por status (sim/não)

## 🆘 Suporte

Se encontrar problemas:
1. Verifique os logs do Google Apps Script
2. Teste com dados simples primeiro
3. Confirme todas as URLs e IDs
4. Verifique permissões de acesso

---

**✨ Pronto! Suas confirmações agora serão salvas automaticamente no Google Sheets!**


