/**
 * Google Apps Script para receber confirmações de presença
 * e salvá-las em uma planilha do Google Sheets
 * 
 * INSTRUÇÕES DE CONFIGURAÇÃO:
 * 1. Acesse https://script.google.com/
 * 2. Crie um novo projeto
 * 3. Cole este código no editor
 * 4. Substitua 'SEU_ID_DA_PLANILHA' pelo ID da sua planilha
 * 5. Salve e implante como aplicativo web
 * 6. Copie a URL gerada e substitua 'YOUR_SCRIPT_ID' no HTML
 */

function doPost(e) {
  try {
    // LOG: Registrar início da execução
    console.log('=== INÍCIO DA EXECUÇÃO ===');
    console.log('Dados recebidos (e):', JSON.stringify(e));
    console.log('postData:', e.postData);
    console.log('parameter:', e.parameter);
    
    // Parse dos dados recebidos (pode vir como JSON ou FormData)
    let data;
    if (e.postData && e.postData.contents) {
      console.log('Tentando parse JSON...');
      try {
        data = JSON.parse(e.postData.contents);
        console.log('Dados parseados (JSON):', JSON.stringify(data));
      } catch (parseError) {
        console.log('Erro no parse JSON, usando parameter:', parseError);
        // Se não for JSON, assume que são dados de formulário
        data = e.parameter;
      }
    } else if (e.parameter) {
      console.log('Usando dados de parameter (FormData)');
      // Dados vêm como parâmetros de formulário
      data = e.parameter;
    } else {
      console.log('ERRO: Nenhum dado recebido');
      throw new Error('Nenhum dado recebido');
    }
    
    console.log('Dados finais processados:', JSON.stringify(data));
    
    // ID da sua planilha (encontre na URL da planilha)
    let SPREADSHEET_ID = '1FUviboOjf3MoHmdFETjsu1iqQUumF9N0gtv3W5XUv0Q';
    console.log('ID da planilha:', SPREADSHEET_ID);
    
    // Tenta abrir a planilha, se não conseguir, cria uma nova
    let sheet;
    try {
      console.log('Tentando abrir planilha existente...');
      sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
      console.log('Planilha existente aberta com sucesso');
    } catch (error) {
      console.log('Erro ao abrir planilha existente:', error);
      console.log('Criando nova planilha...');
      
      // Cria nova planilha
      const nomePlanilha = 'Confirmações Borboletas - ' + new Date().toLocaleDateString('pt-BR');
      const planilha = SpreadsheetApp.create(nomePlanilha);
      SPREADSHEET_ID = planilha.getId();
      sheet = planilha.getActiveSheet();
      
      console.log('Nova planilha criada:', planilha.getUrl());
      console.log('Novo ID da planilha:', SPREADSHEET_ID);
    }
    
    // Verifica se é a primeira execução (cria cabeçalhos)
    const lastRow = sheet.getLastRow();
    console.log('Última linha da planilha:', lastRow);
    
    if (lastRow === 0) {
      console.log('Criando cabeçalhos...');
      sheet.getRange(1, 1, 1, 6).setValues([
        ['Nome', 'Vai Comparecer', 'Convidados', 'Nomes Convidados', 'Data Confirmação', 'Evento']
      ]);
      
      // Formata o cabeçalho
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
      sheet.getRange(1, 1, 1, 6).setBackground('#8b5cf6');
      sheet.getRange(1, 1, 1, 6).setFontColor('white');
      console.log('Cabeçalhos criados');
    }
    
    // Adiciona os dados na próxima linha
    const newRow = [
      data.nome || '',
      data.comparecer || '',
      data.convidados || 0,
      data.nomesConvidados || '',
      data.dataConfirmacao || new Date().toLocaleString('pt-BR'),
      data.evento || 'Borboletas'
    ];
    
    console.log('Nova linha a ser adicionada:', JSON.stringify(newRow));
    console.log('Adicionando linha à planilha...');
    
    sheet.appendRow(newRow);
    console.log('Linha adicionada com sucesso');
    
    // Formata a nova linha
    const newLastRow = sheet.getLastRow();
    console.log('Nova última linha:', newLastRow);
    const range = sheet.getRange(newLastRow, 1, 1, 6);
    
    // Alterna cores das linhas para melhor visualização
    if (newLastRow % 2 === 0) {
      range.setBackground('#f8fafc');
    } else {
      range.setBackground('#ffffff');
    }
    
    // Ajusta largura das colunas
    sheet.autoResizeColumns(1, 6);
    
    console.log('=== EXECUÇÃO CONCLUÍDA COM SUCESSO ===');
    
    // Retorna sucesso
    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: 'Dados salvos com sucesso!'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('=== ERRO NA EXECUÇÃO ===');
    console.error('Erro ao processar dados:', error);
    console.error('Stack trace:', error.stack);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: false, message: 'Erro ao salvar dados: ' + error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Função para testar se o script está funcionando
  return ContentService
    .createTextOutput(JSON.stringify({status: 'OK', message: 'Script funcionando!'}))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * FUNÇÃO AUXILIAR: Criar planilha automaticamente
 * Execute esta função uma vez para criar a planilha automaticamente
 */
function criarPlanilha() {
  const nomePlanilha = 'Confirmações Borboletas - ' + new Date().toLocaleDateString('pt-BR');
  const planilha = SpreadsheetApp.create(nomePlanilha);
  
  // Configura a planilha
  const sheet = planilha.getActiveSheet();
  sheet.getRange(1, 1, 1, 6).setValues([
    ['Nome', 'Vai Comparecer', 'Convidados', 'Nomes Convidados', 'Data Confirmação', 'Evento']
  ]);
  
  // Formata o cabeçalho
  sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
  sheet.getRange(1, 1, 1, 6).setBackground('#8b5cf6');
  sheet.getRange(1, 1, 1, 6).setFontColor('white');
  
  // Ajusta largura das colunas
  sheet.autoResizeColumns(1, 6);
  
  console.log('Planilha criada:', planilha.getUrl());
  console.log('ID da planilha:', planilha.getId());
  
  return planilha.getId();
}

