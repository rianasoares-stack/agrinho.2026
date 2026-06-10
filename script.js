// ============================================
// SCRIPT - FUTURO SUSTENTÁVEL
// Funcionalidades: Acessibilidade e Calculadora de Consumo de Água
// ============================================

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== 1. BOTÃO DE ACESSIBILIDADE ==========
    const botaoAcessibilidade = document.getElementById('botaoAcessibilidade');
    const painelAcessibilidade = document.getElementById('painelAcessibilidade');
    const btnAcessibilidade = document.querySelector('.btn-acessibilidade');
    
    // Abrir/fechar painel de acessibilidade
    if (btnAcessibilidade) {
        btnAcessibilidade.addEventListener('click', function() {
            painelAcessibilidade.classList.toggle('visivel');
        });
    }
    
    // Fechar painel se clicar fora
    document.addEventListener('click', function(event) {
        if (!botaoAcessibilidade.contains(event.target)) {
            painelAcessibilidade.classList.remove('visivel');
        }
    });
    
    // ========== 2. AUMENTAR FONTE ==========
    const aumentarFonte = document.getElementById('aumentarFonte');
    let tamanhoAtual = 'media'; // media, grande, pequena
    
    function aplicarTamanhoFonte(tamanho) {
        // Remove classes existentes
        document.body.classList.remove('fonte-pequena', 'fonte-media', 'fonte-grande');
        document.body.classList.add(tamanho);
    }
    
    if (aumentarFonte) {
        aumentarFonte.addEventListener('click', function() {
            if (tamanhoAtual === 'media') {
                aplicarTamanhoFonte('fonte-grande');
                tamanhoAtual = 'grande';
            } else if (tamanhoAtual === 'pequena') {
                aplicarTamanhoFonte('fonte-media');
                tamanhoAtual = 'media';
            } else if (tamanhoAtual === 'grande') {
                // já está grande, mantém
                alert('A fonte já está no tamanho máximo!');
            }
        });
    }
    
    // ========== 3. DIMINUIR FONTE ==========
    const diminuirFonte = document.getElementById('diminuirFonte');
    
    if (diminuirFonte) {
        diminuirFonte.addEventListener('click', function() {
            if (tamanhoAtual === 'media') {
                aplicarTamanhoFonte('fonte-pequena');
                tamanhoAtual = 'pequena';
            } else if (tamanhoAtual === 'grande') {
                aplicarTamanhoFonte('fonte-media');
                tamanhoAtual = 'media';
            } else if (tamanhoAtual === 'pequena') {
                alert('A fonte já está no tamanho mínimo!');
            }
        });
    }
    
    // ========== 4. ALTO CONTRASTE ==========
    const altoContraste = document.getElementById('altoContraste');
    let contrasteAtivo = false;
    
    if (altoContraste) {
        altoContraste.addEventListener('click', function() {
            if (!contrasteAtivo) {
                document.body.classList.add('alto-contraste');
                contrasteAtivo = true;
                altoContraste.textContent = '🌓 Modo Normal';
            } else {
                document.body.classList.remove('alto-contraste');
                contrasteAtivo = false;
                altoContraste.textContent = '🌓 Alto Contraste';
            }
        });
    }
    
    // ========== 5. FUNCIONALIDADE PRINCIPAL: CALCULADORA DE CONSUMO DE ÁGUA ==========
    const botaoCalcular = document.getElementById('calcularConsumo');
    const litrosDia = document.getElementById('litrosDia');
    const areaHectares = document.getElementById('areaHectares');
    const resultadoDiv = document.getElementById('resultadoCalculadora');
    
    // Função para calcular consumo por hectare
    function calcularConsumoAgua() {
        // Pegar os valores digitados
        let litros = parseFloat(litrosDia.value);
        let area = parseFloat(areaHectares.value);
        
        // Validar entradas
        if (isNaN(litros) || litros <= 0) {
            resultadoDiv.innerHTML = '<p style="color: red;">❌ Por favor, digite um valor válido para litros/dia (maior que zero).</p>';
            return;
        }
        
        if (isNaN(area) || area <= 0) {
            resultadoDiv.innerHTML = '<p style="color: red;">❌ Por favor, digite um valor válido para a área em hectares (maior que zero).</p>';
            return;
        }
        
        // Calcular consumo por hectare por dia
        let consumoPorHectare = litros / area;
        
        // Classificar o consumo
        let classificacao = '';
        let dica = '';
        let classeResultado = '';
        
        if (consumoPorHectare <= 3500) {
            classificacao = '✅ CONSUMO BAIXO';
            dica = 'Parabéns! Seu consumo de água está dentro do ideal. Continue praticando uma irrigação eficiente!';
            classeResultado = 'desperdicio-baixo';
        } else if (consumoPorHectare <= 6000) {
            classificacao = '⚠️ CONSUMO MÉDIO';
            dica = 'Seu consumo está moderado. Considere adotar irrigação por gotejamento e monitorar a umidade do solo para reduzir ainda mais.';
            classeResultado = 'desperdicio-medio';
        } else {
            classificacao = '🔴 CONSUMO ALTO - DESPERDÍCIO SIGNIFICATIVO';
            dica = 'Atenção! Seu consumo de água está muito acima do recomendado. Sugestões: troque para irrigação por gotejamento, regue à noite e verifique vazamentos.';
            classeResultado = 'desperdicio-alto';
        }
        
        // Exibir resultado formatado
        resultadoDiv.innerHTML = `
            <h3>📊 Resultado da Análise</h3>
            <p><strong>Consumo por hectare/dia:</strong> ${consumoPorHectare.toFixed(2)} litros</p>
            <p><strong>Classificação:</strong> ${classificacao}</p>
            <p><strong>💧 Dica personalizada:</strong> ${dica}</p>
            <hr>
            <p><small>Comparativo: O ideal é consumir até 3.500 litros/hectare/dia para culturas como milho e soja.</small></p>
        `;
        
        // Aplicar classe de estilo ao resultado
        resultadoDiv.className = 'resultado ' + classeResultado;
    }
    
    // Adicionar evento ao botão calcular
    if (botaoCalcular) {
        botaoCalcular.addEventListener('click', calcularConsumoAgua);
    }
    
    // Executar cálculo inicial para mostrar exemplo
    calcularConsumoAgua();
    
    // ========== 6. FECHAR PAINEL DE ACESSIBILIDADE AO ROLAR A PÁGINA ==========
    window.addEventListener('scroll', function() {
        painelAcessibilidade.classList.remove('visivel');
    });
});
