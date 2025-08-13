// Dados dos funcionários
const funcionarios = [
    {nome: "Adenilso Rodrigues da Cruz", setor: "SEMED 21414/2017", matricula: "2349"},
    {nome: "Adriele Fernandes de Paula Silva", setor: "SEMED 21414/2017", matricula: "2358"},
    {nome: "Aline Fidelis Ferreira", setor: "SEMAS 21657/2017", matricula: "2201"},
    {nome: "Aline Sousa Lopes", setor: "SEMED 21414/2017", matricula: "2411"},
    {nome: "Alzely Lucas dos Santos", setor: "SEMAS 21657/2017", matricula: "1328", isGestor: true},
    {nome: "Ana Paula Ferreira", setor: "SEMED 21414/2017", matricula: "2590"},
    {nome: "Anna Carolyne da Silva Lima", setor: "SEMAS 21657/2017", matricula: "2577"},
    {nome: "Aparecida Fernandes de Oliveira", setor: "SEMED 21414/2017", matricula: "1855"},
    {nome: "Brenda de Oliveira Dalfior da Cruz", setor: "SEMED 21414/2017", matricula: "2031"},
    {nome: "Cassio da Silva Melo", setor: "SEMED 21414/2017", matricula: "2532"},
    {nome: "Claudio Alves Paixao", setor: "SEMED 21414/2017", matricula: "2350"},
    {nome: "Cleusa Maria Fernandes", setor: "SEMED 21414/2017", matricula: "1862"},
    {nome: "Davi Lucas Gomes Chaves", setor: "SEMED 21414/2017", matricula: "2196"},
    {nome: "Dayse Gomes Coelho", setor: "SEMED 21414/2017", matricula: "1840"},
    {nome: "Edna Andrades Ferreira", setor: "SEMAS 21657/2017", matricula: "2143"},
    {nome: "Edna Rufina Borges", setor: "SEMED 21414/2017", matricula: "1779", isGestor: true},
    {nome: "Edvânia Rufino Borges", setor: "SEMED 21414/2017", matricula: "2305"},
    {nome: "Elizabeth Fernandes de Moura", setor: "SEMED 21414/2017", matricula: "1839"},
    {nome: "Elizamela Silva Campos", setor: "SEMED 21414/2017", matricula: "2267"},
    {nome: "Emilly Mayra Mendes", setor: "SEMED 21414/2017", matricula: "2596"},
    {nome: "Fabio Joaquim de Jesus", setor: "SEMAS 21657/2017", matricula: "2362"},
    {nome: "Geane Alves de Oliveira", setor: "SEMAS 21657/2017", matricula: "2175"},
    {nome: "Geraldo Vieira dos Santos", setor: "SEMAS 21657/2017", matricula: "2361"},
    {nome: "Ilma Maria de Castro", setor: "SEMAS 21657/2017", matricula: "2416"},
    {nome: "Ingrid Ferreira de Souza", setor: "SEMAS 21657/2017", matricula: "2571"},
    {nome: "Jayne Victoria Silva Santos", setor: "SEMAS 21657/2017", matricula: "2603"},
    {nome: "Joyce Naila de Paula Santos", setor: "SEMED 21414/2017", matricula: "2227"},
    {nome: "Julia Hellen Viana Fernandes", setor: "SEMED 21414/2017", matricula: "2592"},
    {nome: "Leonardo Pereira Barbosa", setor: "SEMAS 21657/2017", matricula: "2289"},
    {nome: "Liliane Aparecida de Oliveira", setor: "SEMAS 21657/2017", matricula: "2194"},
    {nome: "Lucia Maria do Carmo", setor: "SEMED 21414/2017", matricula: "2527"},
    {nome: "Luciana Cunha da Fonseca Aguiar", setor: "SEMAS 21657/2017", matricula: "1660"},
    {nome: "Magno Rosa da Cruz", setor: "SEMAS 21657/2017", matricula: "2203"},
    {nome: "Marcio Rodrigues dos Santos", setor: "SEMAS 21657/2017", matricula: "631"},
    {nome: "Maria Diniz Campos Azevedo", setor: "SEMED 21414/2017", matricula: "2272"},
    {nome: "Mariana Cristina de Oliveira", setor: "SEMED 21414/2017", matricula: "1837"},
    {nome: "Mauricio Mesquita Lopes", setor: "SEMED 21414/2017", matricula: "2064"},
    {nome: "Odair Ferreira de Oliveira", setor: "SEMED 21414/2017", matricula: "2566"},
    {nome: "Pamela Eduarda de Araujo Souza", setor: "SEMAS 21657/2017", matricula: "2218"},
    {nome: "Patricia Marcelino Mariano", setor: "SEMED 21414/2017", matricula: "1844"},
    {nome: "Paulo Alves de Oliveira", setor: "SEMAS 21657/2017", matricula: "2015"},
    {nome: "Rafaela Oliveira Leite", setor: "SEMED 21414/2017", matricula: "1847"},
    {nome: "Sandra Esteves da Cruz", setor: "SEMAS 21657/2017", matricula: "2422"},
    {nome: "Sheila Batista Lima", setor: "SEMAS 21657/2017", matricula: "2426"},
    {nome: "Shirlene Aparecida dos Reis Sousa", setor: "SEMED 21414/2017", matricula: "2481"},
    {nome: "Simeir Nogueira Monteiro Neves", setor: "SEMAS 21657/2017", matricula: "2604"},
    {nome: "Sirlene Marques", setor: "SEMED 21414/2017", matricula: "1841"},
    {nome: "Sirley Rodrigues Andrade", setor: "SEMAS 21657/2017", matricula: "2288"},
    {nome: "Tatiana de Sousa", setor: "SEMED 21414/2017", matricula: "2483"},
    {nome: "Tatiane Pereira dos Reis", setor: "SEMAS 21657/2017", matricula: "2396"},
    {nome: "Tricilia Fernandes Marques", setor: "SEMED 21414/2017", matricula: "2427"},
    {nome: "Yasmim de Jesus Rosario", setor: "SEMAS 21657/2017", matricula: "2570"},
    {nome: "Zelia Maria Pinheiro", setor: "SEMAS 21657/2017", matricula: "2121"},
    {nome: "Zenilton Rodrigues Coelho", setor: "VESPASIANO 008/2017", matricula: "2458"}
];

// Definição dos grupos de critérios
const gruposCriterios = {
    grupo1: {
        nome: "Preparo e Qualificação",
        criterios: [
            "conhecimentoTecnico",
            "capacidadeAnalitica", 
            "introducaoNovasPraticas",
            "organizacao",
            "comunicacao",
            "geracaoConhecimento",
            "autodesenvolvimento"
        ]
    },
    grupo2: {
        nome: "Capacidade de Trabalho em Equipe",
        criterios: [
            "interacao",
            "interlocucao",
            "cooperacao",
            "motivacao"
        ]
    },
    grupo3: {
        nome: "Compromisso com Resultados",
        criterios: [
            "orientacaoEficiencia",
            "buscaOrientacao",
            "focoSuperacao"
        ]
    },
    grupo4: {
        nome: "Visão Institucional",
        criterios: [
            "interesseInstituicao",
            "compromissoValores",
            "articulacao"
        ]
    },
    grupo5: {
        nome: "Características Comportamentais",
        criterios: [
            "equilibrio",
            "relacionamentoInterpessoal",
            "iniciativa",
            "automotivacao",
            "empatia",
            "discricao",
            "disciplina",
            "capacidadeConcentracao"
        ]
    }
};

// Variáveis globais
let avaliacoes = JSON.parse(localStorage.getItem('avaliacoes')) || [];
let usuarioLogado = null;
let isGestor = false;

// Inicialização da página
document.addEventListener('DOMContentLoaded', function() {
    configurarLogin();
    carregarFuncionarios();
    carregarSetores();
    configurarFormulario();
    configurarBotoesAvaliacao();
});

// === SISTEMA DE LOGIN ===

function configurarLogin() {
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        realizarLogin();
    });
}

function realizarLogin() {
    const matricula = document.getElementById('loginMatricula').value;
    const senha = document.getElementById('loginSenha').value;
    
    // Validar credenciais
    const funcionario = funcionarios.find(f => f.matricula === matricula);
    
    if (!funcionario) {
        alert('Matrícula não encontrada!');
        return;
    }
    
    if (senha !== matricula) {
        alert('Senha incorreta! Use sua matrícula como senha.');
        return;
    }
    
    // Login bem-sucedido
    usuarioLogado = funcionario;
    isGestor = funcionario.isGestor || false;
    
    mostrarSistema();
    
    if (isGestor) {
        configurarInterfaceGestor();
    } else {
        configurarInterfaceUsuario();
    }
}

function acessoGestor() {
    const senha = prompt('Digite a senha do gestor:');
    if (senha === 'gestor123') { // Senha padrão do gestor
        usuarioLogado = {nome: 'Administrador Geral', matricula: 'ADMIN', setor: 'ADMINISTRAÇÃO', isGestor: true};
        isGestor = true;
        mostrarSistema();
        configurarInterfaceGestorAdmin();
    } else {
        alert('Senha do gestor incorreta!');
    }
}

function mostrarSistema() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainSystem').style.display = 'block';
}

function configurarInterfaceUsuario() {
    // Configurar informações do usuário
    document.getElementById('userInfo').textContent = 
        `${usuarioLogado.nome} (${usuarioLogado.matricula})`;
    
    // Restringir seleção de funcionário para autoavaliação
    const funcionarioSelect = document.getElementById('funcionario');
    funcionarioSelect.innerHTML = `<option value="${usuarioLogado.matricula}" selected>${usuarioLogado.nome}</option>`;
    funcionarioSelect.value = usuarioLogado.matricula;
    funcionarioSelect.disabled = true;
    
    // Restringir tipo de avaliação
    const tipoSelect = document.getElementById('tipoAvaliacao');
    tipoSelect.innerHTML = '<option value="autoavaliacao" selected>Autoavaliação (Funcionário)</option>';
    tipoSelect.value = 'autoavaliacao';
    tipoSelect.disabled = true;
    
    // Ocultar aba de comparação
    document.getElementById('comparacaoTab').style.display = 'none';
}

function configurarInterfaceGestor() {
    // Configurar informações do gestor (Edna ou Alzely)
    document.getElementById('userInfo').textContent = 
        `${usuarioLogado.nome} - Gestor (${usuarioLogado.matricula})`;
    
    // Permitir acesso completo para avaliar funcionários
    carregarFuncionarios();
    
    // Para gestores funcionários, permitir apenas avaliação do gestor
    const tipoSelect = document.getElementById('tipoAvaliacao');
    tipoSelect.innerHTML = '<option value="gestao" selected>Avaliação do Gestor</option>';
    tipoSelect.value = 'gestao';
    tipoSelect.disabled = true;
    
    // Mostrar aba de comparação
    document.getElementById('comparacaoTab').style.display = 'block';
    
    // Carregar funcionários na aba de comparação
    carregarFuncionariosComparacao();
}

function configurarInterfaceGestorAdmin() {
    // Configurar informações do administrador geral
    document.getElementById('userInfo').textContent = 'Administrador Geral do Sistema';
    
    // Permitir acesso completo
    carregarFuncionarios();
    
    // Permitir todos os tipos de avaliação
    const tipoSelect = document.getElementById('tipoAvaliacao');
    tipoSelect.innerHTML = `
        <option value="">Selecione o tipo</option>
        <option value="autoavaliacao">Autoavaliação (Funcionário)</option>
        <option value="gestao">Avaliação do Gestor</option>
    `;
    tipoSelect.disabled = false;
    
    // Mostrar aba de comparação
    document.getElementById('comparacaoTab').style.display = 'block';
    
    // Carregar funcionários na aba de comparação
    carregarFuncionariosComparacao();
}

function logout() {
    usuarioLogado = null;
    isGestor = false;
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainSystem').style.display = 'none';
    
    // Limpar formulário de login
    document.getElementById('loginForm').reset();
    
    // Resetar formulário de avaliação
    document.getElementById('avaliacaoForm').reset();
    document.querySelectorAll('.rating-btn.selected').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// === CARREGAMENTO DE DADOS ===

function carregarFuncionarios() {
    if (!isGestor) return; // Já configurado na configurarInterfaceUsuario
    
    const select = document.getElementById('funcionario');
    select.innerHTML = '<option value="">Selecione um funcionário</option>';
    select.disabled = false;
    
    // Carregar apenas funcionários que não são gestores para avaliação
    funcionarios.filter(f => !f.isGestor).forEach(func => {
        const option = document.createElement('option');
        option.value = func.matricula;
        option.textContent = `${func.nome} - ${func.setor} (${func.matricula})`;
        select.appendChild(option);
    });
}

function carregarFuncionariosComparacao() {
    const select = document.getElementById('filtroFuncionarioComp');
    select.innerHTML = '<option value="">Selecione um funcionário</option>';
    
    funcionarios.forEach(func => {
        const option = document.createElement('option');
        option.value = func.matricula;
        option.textContent = `${func.nome} - ${func.setor}`;
        select.appendChild(option);
    });
}

function carregarSetores() {
    const setores = [...new Set(funcionarios.map(f => f.setor))].sort();
    
    // Carregar setores para relatórios
    const select = document.getElementById('filtroSetor');
    select.innerHTML = '<option value="">Todos os Setores</option>';
    setores.forEach(setor => {
        const option = document.createElement('option');
        option.value = setor;
        option.textContent = setor;
        select.appendChild(option);
    });
    
    // Carregar setores para comparação
    const selectComp = document.getElementById('filtroSetorComp');
    if (selectComp) {
        selectComp.innerHTML = '<option value="">Todos os Setores</option>';
        setores.forEach(setor => {
            const option = document.createElement('option');
            option.value = setor;
            option.textContent = setor;
            selectComp.appendChild(option);
        });
    }
}

// === CONFIGURAÇÃO DO FORMULÁRIO ===

function configurarFormulario() {
    const form = document.getElementById('avaliacaoForm');
    form.addEventListener('submit', salvarAvaliacao);
}

function configurarBotoesAvaliacao() {
    const ratingButtons = document.querySelectorAll('.rating-buttons');
    
    ratingButtons.forEach(container => {
        const buttons = container.querySelectorAll('.rating-btn');
        const criterion = container.dataset.criterion;
        const hiddenInput = document.getElementById(criterion);
        
        buttons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove seleção anterior
                buttons.forEach(btn => btn.classList.remove('selected'));
                
                // Adiciona seleção ao botão clicado
                this.classList.add('selected');
                
                // Atualiza o input hidden
                hiddenInput.value = this.dataset.value;
            });
        });
    });
}

// === VALIDAÇÃO E SALVAMENTO ===

function salvarAvaliacao(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    let funcionarioMatricula = formData.get('funcionario');
    let tipoAvaliacao = formData.get('tipoAvaliacao');
    
    // Se não conseguir pegar do FormData, tentar pegar dos elementos diretamente
    if (!funcionarioMatricula) {
        const selectFuncionario = document.getElementById('funcionario');
        funcionarioMatricula = selectFuncionario.value;
    }
    
    if (!tipoAvaliacao) {
        const selectTipo = document.getElementById('tipoAvaliacao');
        tipoAvaliacao = selectTipo.value;
    }
    
    if (!funcionarioMatricula || !tipoAvaliacao) {
        alert('Por favor, selecione o funcionário e o tipo de avaliação.');
        console.log('Debug:', {funcionarioMatricula, tipoAvaliacao}); // Para debug
        return;
    }
    
    // Buscar dados do funcionário
    const funcionario = funcionarios.find(f => f.matricula === funcionarioMatricula);
    
    if (!funcionario) {
        alert('Funcionário não encontrado.');
        return;
    }
    
    // Coletar e validar todas as notas
    const notas = {};
    let criteriosIncompletos = [];
    let totalCriterios = 0;
    
    for (const grupo in gruposCriterios) {
        gruposCriterios[grupo].criterios.forEach(criterio => {
            totalCriterios++;
            const valor = formData.get(criterio);
            if (!valor || valor < 1 || valor > 10) {
                criteriosIncompletos.push(criterio);
                return;
            }
            notas[criterio] = parseInt(valor);
        });
    }
    
    // VALIDAÇÃO RIGOROSA: todos os critérios devem estar preenchidos
    if (criteriosIncompletos.length > 0) {
        alert(`ATENÇÃO: Você deve avaliar TODOS os ${totalCriterios} critérios antes de salvar.\n\nCritérios ainda não avaliados: ${criteriosIncompletos.length}\n\nPor favor, role a página e complete todas as avaliações pendentes.`);
        
        // Destacar critérios não preenchidos
        criteriosIncompletos.forEach(criterio => {
            const container = document.querySelector(`[data-criterion="${criterio}"]`);
            if (container) {
                container.style.border = '3px solid #ff4444';
                container.style.borderRadius = '10px';
                setTimeout(() => {
                    container.style.border = '';
                }, 3000);
            }
        });
        return;
    }
    
    // Verificar se o total de notas confere
    if (Object.keys(notas).length !== totalCriterios) {
        alert(`Erro na validação: ${Object.keys(notas).length}/${totalCriterios} critérios preenchidos.`);
        return;
    }
    
    // Criar objeto da avaliação
    const avaliacao = {
        id: Date.now(),
        funcionario: funcionario,
        tipoAvaliacao: tipoAvaliacao,
        notas: notas,
        dataAvaliacao: new Date().toISOString(),
        mediaGeral: calcularMediaGeral(notas),
        avaliador: usuarioLogado.nome
    };
    
    // Verificar se já existe avaliação deste tipo para este funcionário
    const avaliacaoExistente = avaliacoes.findIndex(a => 
        a.funcionario.matricula === funcionarioMatricula && 
        a.tipoAvaliacao === tipoAvaliacao
    );
    
    if (avaliacaoExistente !== -1) {
        if (confirm('Já existe uma avaliação deste tipo para este funcionário. Deseja substituir?')) {
            avaliacoes[avaliacaoExistente] = avaliacao;
        } else {
            return;
        }
    } else {
        avaliacoes.push(avaliacao);
    }
    
    // Salvar no localStorage
    localStorage.setItem('avaliacoes', JSON.stringify(avaliacoes));
    
    alert('Avaliação salva com sucesso!\n\nTodos os ' + totalCriterios + ' critérios foram avaliados.');
    event.target.reset();
    
    // Limpar seleções dos botões
    document.querySelectorAll('.rating-btn.selected').forEach(btn => {
        btn.classList.remove('selected');
    });
}

function calcularMediaGeral(notas) {
    const valores = Object.values(notas);
    return valores.reduce((sum, nota) => sum + nota, 0) / valores.length;
}

// === NAVEGAÇÃO ENTRE ABAS ===

function showTab(tabName) {
    // Ocultar todas as abas
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remover classe active dos botões
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar aba selecionada
    document.getElementById(tabName).classList.add('active');
    
    // Adicionar classe active ao botão
    event.target.classList.add('active');
}

// === RELATÓRIOS ===

function gerarRelatorios() {
    const setorFiltro = document.getElementById('filtroSetor').value;
    let avaliacoesFiltradas = avaliacoes;
    
    if (setorFiltro) {
        avaliacoesFiltradas = avaliacoes.filter(a => a.funcionario.setor === setorFiltro);
    }
    
    if (avaliacoesFiltradas.length === 0) {
        alert('Nenhuma avaliação encontrada para os critérios selecionados.');
        return;
    }
    
    // Gerar relatórios para cada grupo
    for (let i = 1; i <= 5; i++) {
        gerarRelatorioGrupo(i, avaliacoesFiltradas);
    }
}

function gerarRelatorioGrupo(numeroGrupo, avaliacoesFiltradas) {
    const grupo = gruposCriterios[`grupo${numeroGrupo}`];
    const dadosGrupo = calcularDadosGrupo(grupo, avaliacoesFiltradas);
    
    // Gerar gráfico
    gerarGraficoGrupo(numeroGrupo, dadosGrupo);
    
    // Gerar tabela
    gerarTabelaGrupo(numeroGrupo, dadosGrupo, avaliacoesFiltradas);
}

function calcularDadosGrupo(grupo, avaliacoes) {
    const dados = {};
    
    grupo.criterios.forEach(criterio => {
        const notas = avaliacoes.map(a => a.notas[criterio]).filter(n => n !== undefined);
        
        if (notas.length > 0) {
            dados[criterio] = {
                media: notas.reduce((sum, nota) => sum + nota, 0) / notas.length,
                min: Math.min(...notas),
                max: Math.max(...notas),
                total: notas.length
            };
        }
    });
    
    return dados;
}

function gerarGraficoGrupo(numeroGrupo, dadosGrupo) {
    const ctx = document.getElementById(`chartGrupo${numeroGrupo}`);
    
    // Destruir gráfico existente se houver
    if (window[`chartGrupo${numeroGrupo}`]) {
        window[`chartGrupo${numeroGrupo}`].destroy();
    }
    
    const labels = Object.keys(dadosGrupo).map(criterio => 
        criterio.replace(/([A-Z])/g, ' $1').trim()
    );
    
    const medias = Object.values(dadosGrupo).map(d => d.media.toFixed(2));
    
    window[`chartGrupo${numeroGrupo}`] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Média das Avaliações',
                data: medias,
                backgroundColor: 'rgba(139, 69, 19, 0.8)',
                borderColor: 'rgba(139, 69, 19, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10,
                    ticks: {
                        stepSize: 1
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: `Médias do ${gruposCriterios[`grupo${numeroGrupo}`].nome}`
                }
            }
        }
    });
}

function gerarTabelaGrupo(numeroGrupo, dadosGrupo, avaliacoesFiltradas) {
    const container = document.getElementById(`tabelaGrupo${numeroGrupo}`);
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>Funcionário</th>
                    <th>Setor</th>
                    <th>Tipo Avaliação</th>`;
    
    // Adicionar colunas para cada critério
    const grupo = gruposCriterios[`grupo${numeroGrupo}`];
    grupo.criterios.forEach(criterio => {
        html += `<th>${criterio.replace(/([A-Z])/g, ' $1').trim()}</th>`;
    });
    
    html += `<th>Média do Grupo</th>
                </tr>
            </thead>
            <tbody>`;
    
    // Adicionar linhas de dados
    avaliacoesFiltradas.forEach(avaliacao => {
        html += `
            <tr>
                <td>${avaliacao.funcionario.nome}</td>
                <td>${avaliacao.funcionario.setor}</td>
                <td>${avaliacao.tipoAvaliacao === 'autoavaliacao' ? 'Autoavaliação' : 'Gestão'}</td>`;
        
        let somaGrupo = 0;
        grupo.criterios.forEach(criterio => {
            const nota = avaliacao.notas[criterio];
            somaGrupo += nota;
            html += `<td><span class="${getScoreClass(nota)}">${nota}</span></td>`;
        });
        
        const mediaGrupo = (somaGrupo / grupo.criterios.length).toFixed(2);
        html += `<td><span class="${getScoreClass(parseFloat(mediaGrupo))}">${mediaGrupo}</span></td>`;
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function getScoreClass(nota) {
    if (nota >= 9) return 'score-badge score-excellent';
    if (nota >= 7) return 'score-badge score-good';
    if (nota >= 5) return 'score-badge score-average';
    return 'score-badge score-poor';
}

// === COMPARAÇÃO DE AVALIAÇÕES ===

function gerarComparacao() {
    const funcionarioMatricula = document.getElementById('filtroFuncionarioComp').value;
    const setorFiltro = document.getElementById('filtroSetorComp').value;
    
    if (!funcionarioMatricula && !setorFiltro) {
        alert('Selecione um funcionário ou um setor para comparação.');
        return;
    }
    
    let avaliacoesFiltradas = avaliacoes;
    
    if (funcionarioMatricula) {
        avaliacoesFiltradas = avaliacoes.filter(a => a.funcionario.matricula === funcionarioMatricula);
        gerarComparacaoIndividual(avaliacoesFiltradas);
    } else if (setorFiltro) {
        avaliacoesFiltradas = avaliacoes.filter(a => a.funcionario.setor === setorFiltro);
        gerarComparacaoSetor(avaliacoesFiltradas, setorFiltro);
    }
}

function gerarComparacaoIndividual(avaliacoesFuncionario) {
    if (avaliacoesFuncionario.length === 0) {
        alert('Nenhuma avaliação encontrada para este funcionário.');
        return;
    }
    
    const autoavaliacao = avaliacoesFuncionario.find(a => a.tipoAvaliacao === 'autoavaliacao');
    const avaliacaoGestor = avaliacoesFuncionario.find(a => a.tipoAvaliacao === 'gestao');
    
    if (!autoavaliacao || !avaliacaoGestor) {
        alert('É necessário ter tanto autoavaliação quanto avaliação do gestor para comparação.');
        return;
    }
    
    // Gerar resumo da comparação
    gerarResumoComparacao(autoavaliacao, avaliacaoGestor);
    
    // Gerar gráfico de comparação
    gerarGraficoComparacao(autoavaliacao, avaliacaoGestor);
    
    // Gerar análise detalhada
    gerarAnaliseDetalhada(autoavaliacao, avaliacaoGestor);
}

function gerarResumoComparacao(autoavaliacao, avaliacaoGestor) {
    const container = document.getElementById('comparisonSummary');
    
    const mediaAuto = autoavaliacao.mediaGeral.toFixed(2);
    const mediaGestor = avaliacaoGestor.mediaGeral.toFixed(2);
    const diferenca = (autoavaliacao.mediaGeral - avaliacaoGestor.mediaGeral).toFixed(2);
    
    const diferencaClass = diferenca > 0 ? 'difference-positive' : 
                          diferenca < 0 ? 'difference-negative' : 'difference-neutral';
    
    const diferencaTexto = diferenca > 0 ? `+${diferenca}` : diferenca;
    
    container.innerHTML = `
        <h3>Resumo da Comparação - ${autoavaliacao.funcionario.nome}</h3>
        <div class="comparison-values">
            <div><strong>Autoavaliação:</strong> ${mediaAuto}</div>
            <div><strong>Avaliação do Gestor:</strong> ${mediaGestor}</div>
            <div class="comparison-difference ${diferencaClass}">
                Diferença: ${diferencaTexto}
            </div>
        </div>
        <p><strong>Setor:</strong> ${autoavaliacao.funcionario.setor}</p>
        <p><strong>Data da última atualização:</strong> ${new Date(Math.max(
            new Date(autoavaliacao.dataAvaliacao),
            new Date(avaliacaoGestor.dataAvaliacao)
        )).toLocaleDateString()}</p>
    `;
}

function gerarGraficoComparacao(autoavaliacao, avaliacaoGestor) {
    const ctx = document.getElementById('chartComparacao');
    
    // Destruir gráfico existente se houver
    if (window.chartComparacao) {
        window.chartComparacao.destroy();
    }
    
    const grupos = Object.keys(gruposCriterios);
    const mediasAuto = [];
    const mediasGestor = [];
    const labels = [];
    
    grupos.forEach(grupo => {
        const criterios = gruposCriterios[grupo].criterios;
        let somaAuto = 0, somaGestor = 0;
        
        criterios.forEach(criterio => {
            somaAuto += autoavaliacao.notas[criterio];
            somaGestor += avaliacaoGestor.notas[criterio];
        });
        
        mediasAuto.push((somaAuto / criterios.length).toFixed(2));
        mediasGestor.push((somaGestor / criterios.length).toFixed(2));
        labels.push(gruposCriterios[grupo].nome);
    });
    
    window.chartComparacao = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Autoavaliação',
                data: mediasAuto,
                backgroundColor: 'rgba(139, 69, 19, 0.8)',
                borderColor: 'rgba(139, 69, 19, 1)',
                borderWidth: 2
            }, {
                label: 'Avaliação do Gestor',
                data: mediasGestor,
                backgroundColor: 'rgba(34, 139, 34, 0.8)',
                borderColor: 'rgba(34, 139, 34, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Comparação por Grupos de Critérios'
                }
            }
        }
    });
}

function gerarAnaliseDetalhada(autoavaliacao, avaliacaoGestor) {
    const container = document.getElementById('analiseDetalhada');
    
    let html = '';
    
    Object.keys(gruposCriterios).forEach(grupo => {
        const criterios = gruposCriterios[grupo].criterios;
        
        criterios.forEach(criterio => {
            const notaAuto = autoavaliacao.notas[criterio];
            const notaGestor = avaliacaoGestor.notas[criterio];
            const diferenca = notaAuto - notaGestor;
            
            const diferencaClass = diferenca > 0 ? 'difference-positive' : 
                                  diferenca < 0 ? 'difference-negative' : 'difference-neutral';
            
            const diferencaTexto = diferenca > 0 ? `+${diferenca}` : diferenca;
            
            html += `
                <div class="criterion-comparison">
                    <h4>${criterio.replace(/([A-Z])/g, ' $1').trim()}</h4>
                    <div class="comparison-values">
                        <span>Auto: ${notaAuto}</span>
                        <span>Gestor: ${notaGestor}</span>
                        <span class="comparison-difference ${diferencaClass}">
                            ${diferencaTexto}
                        </span>
                    </div>
                </div>
            `;
        });
    });
    
    container.innerHTML = html;
}

function gerarComparacaoSetor(avaliacoesFiltradas, setor) {
    // Implementar comparação por setor se necessário
    alert('Funcionalidade de comparação por setor em desenvolvimento.');
}