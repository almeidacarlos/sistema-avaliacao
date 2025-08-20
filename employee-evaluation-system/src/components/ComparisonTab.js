import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  Divider
} from '@mui/material';
import { Compare as CompareIcon, TrendingUp, TrendingDown, TrendingFlat } from '@mui/icons-material';
import { Bar } from 'react-chartjs-2';

import { employeeAPI, evaluationAPI, calculationUtils } from '../services/api';

const criteriaGroups = {
  grupo1: {
    name: 'Preparo e Qualificação',
    criteria: [
      'conhecimento_tecnico', 'capacidade_analitica', 'introducao_novas_praticas',
      'organizacao', 'comunicacao', 'geracao_conhecimento', 'autodesenvolvimento'
    ]
  },
  grupo2: {
    name: 'Capacidade de Trabalho em Equipe',
    criteria: ['interacao', 'interlocucao', 'cooperacao', 'motivacao']
  },
  grupo3: {
    name: 'Compromisso com Resultados',
    criteria: ['orientacao_eficiencia', 'busca_orientacao', 'foco_superacao']
  },
  grupo4: {
    name: 'Visão Institucional',
    criteria: ['interesse_instituicao', 'compromisso_valores', 'articulacao']
  },
  grupo5: {
    name: 'Características Comportamentais',
    criteria: [
      'equilibrio', 'relacionamento_interpessoal', 'iniciativa', 'automotivacao',
      'empatia', 'discricao', 'disciplina', 'capacidade_concentracao'
    ]
  }
};

const DifferenceIcon = ({ difference }) => {
  if (difference > 0) return <TrendingUp color=\"success\" />;
  if (difference < 0) return <TrendingDown color=\"error\" />;
  return <TrendingFlat color=\"disabled\" />;
};

const getDifferenceColor = (difference) => {
  if (difference > 0) return 'success';
  if (difference < 0) return 'error';
  return 'default';
};

const formatDifference = (difference) => {
  if (difference > 0) return `+${difference.toFixed(2)}`;
  return difference.toFixed(2);
};

const ComparisonTab = ({ user, isManager, showNotification }) => {
  const [employees, setEmployees] = useState([]);
  const [setores, setSetores] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedSetor, setSelectedSetor] = useState('');
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [employeesData, setoresData] = await Promise.all([
        employeeAPI.getAll(),
        employeeAPI.getSetores()
      ]);
      
      setEmployees(employeesData);
      setSetores(setoresData);
    } catch (error) {
      console.error('Error loading data:', error);
      showNotification('Erro ao carregar dados', 'error');
    }
  };

  const generateComparison = async () => {
    if (!selectedEmployee && !selectedSetor) {
      showNotification('Selecione um funcionário ou um setor para comparação.', 'warning');
      return;
    }

    setLoading(true);
    try {
      if (selectedEmployee) {
        await generateIndividualComparison();
      } else if (selectedSetor) {
        await generateSectorComparison();
      }
    } catch (error) {
      console.error('Error generating comparison:', error);
      showNotification('Erro ao gerar comparação', 'error');
    } finally {
      setLoading(false);
    }
  };

  const generateIndividualComparison = async () => {
    const evaluations = await evaluationAPI.getByEmployee(selectedEmployee);
    
    if (evaluations.length === 0) {
      showNotification('Nenhuma avaliação encontrada para este funcionário.', 'info');
      return;
    }

    const selfEvaluation = evaluations.find(e => e.evaluation_type === 'autoavaliacao');
    const managerEvaluation = evaluations.find(e => e.evaluation_type === 'gestao');

    if (!selfEvaluation || !managerEvaluation) {
      showNotification(
        'É necessário ter tanto autoavaliação quanto avaliação do gestor para comparação.',
        'warning'
      );
      return;
    }

    const employee = employees.find(e => e.matricula === selectedEmployee);
    
    // Calculate group averages
    const groupComparison = {};
    Object.keys(criteriaGroups).forEach(groupKey => {
      const group = criteriaGroups[groupKey];
      
      const selfAvg = group.criteria.reduce((sum, criterion) => 
        sum + (selfEvaluation[criterion] || 0), 0) / group.criteria.length;
      
      const managerAvg = group.criteria.reduce((sum, criterion) => 
        sum + (managerEvaluation[criterion] || 0), 0) / group.criteria.length;

      groupComparison[groupKey] = {
        name: group.name,
        selfAverage: selfAvg,
        managerAverage: managerAvg,
        difference: selfAvg - managerAvg
      };
    });

    // Calculate detailed comparison
    const detailedComparison = {};
    Object.keys(criteriaGroups).forEach(groupKey => {
      const group = criteriaGroups[groupKey];
      detailedComparison[groupKey] = group.criteria.map(criterion => ({
        criterion,
        label: criterion.replace(/_/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase()),
        selfScore: selfEvaluation[criterion],
        managerScore: managerEvaluation[criterion],
        difference: selfEvaluation[criterion] - managerEvaluation[criterion]
      }));
    });

    setComparison({
      type: 'individual',
      employee,
      selfEvaluation,
      managerEvaluation,
      groupComparison,
      detailedComparison
    });
  };

  const generateSectorComparison = async () => {
    showNotification('Funcionalidade de comparação por setor em desenvolvimento.', 'info');
  };

  const createComparisonChartData = () => {
    if (!comparison || comparison.type !== 'individual') return null;

    const labels = Object.values(comparison.groupComparison).map(group => group.name);
    const selfData = Object.values(comparison.groupComparison).map(group => group.selfAverage.toFixed(2));
    const managerData = Object.values(comparison.groupComparison).map(group => group.managerAverage.toFixed(2));

    return {
      labels,
      datasets: [
        {
          label: 'Autoavaliação',
          data: selfData,
          backgroundColor: 'rgba(139, 69, 19, 0.8)',
          borderColor: 'rgba(139, 69, 19, 1)',
          borderWidth: 2,
        },
        {
          label: 'Avaliação do Gestor',
          data: managerData,
          backgroundColor: 'rgba(34, 139, 34, 0.8)',
          borderColor: 'rgba(34, 139, 34, 1)',
          borderWidth: 2,
        }
      ]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Comparação por Grupos de Critérios'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 1
        }
      }
    },
  };

  return (
    <Box>
      <Typography variant=\"h4\" component=\"h2\" gutterBottom sx={{ mb: 4 }}>
        Comparação de Avaliações
      </Typography>

      {/* Filters */}
      <Paper elevation={1} sx={{ p: 3, mb: 4, bgcolor: 'background.default' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems=\"end\">
          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel>Funcionário</InputLabel>
            <Select
              value={selectedEmployee}
              label=\"Funcionário\"
              onChange={(e) => {
                setSelectedEmployee(e.target.value);
                if (e.target.value) setSelectedSetor('');
              }}
            >
              <MenuItem value=\"\">Selecione um funcionário</MenuItem>
              {employees.map((employee) => (
                <MenuItem key={employee.matricula} value={employee.matricula}>
                  {employee.nome} - {employee.setor}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel>Filtrar por Setor</InputLabel>
            <Select
              value={selectedSetor}
              label=\"Filtrar por Setor\"
              onChange={(e) => {
                setSelectedSetor(e.target.value);
                if (e.target.value) setSelectedEmployee('');
              }}
            >
              <MenuItem value=\"\">Todos os Setores</MenuItem>
              {setores.map((setor) => (
                <MenuItem key={setor} value={setor}>
                  {setor}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant=\"contained\"
            startIcon={loading ? <CircularProgress size={20} color=\"inherit\" /> : <CompareIcon />}
            onClick={generateComparison}
            disabled={loading}
            sx={{
              background: 'linear-gradient(135deg, #228B22 0%, #32CD32 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
              }
            }}
          >
            {loading ? 'Gerando...' : 'Gerar Comparação'}
          </Button>
        </Stack>
      </Paper>

      {/* Comparison Results */}
      {comparison && comparison.type === 'individual' && (
        <Grid container spacing={4}>
          {/* Summary */}
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 4 }}>
              <Typography variant=\"h5\" gutterBottom sx={{ color: 'primary.main' }}>
                Resumo da Comparação - {comparison.employee.nome}
              </Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} md={4}>
                  <Card variant=\"outlined\">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant=\"h6\" color=\"primary\">
                        Autoavaliação
                      </Typography>
                      <Typography variant=\"h4\" sx={{ my: 1 }}>
                        {comparison.selfEvaluation.average_score?.toFixed(2) || 'N/A'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Card variant=\"outlined\">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant=\"h6\" color=\"secondary\">
                        Avaliação do Gestor
                      </Typography>
                      <Typography variant=\"h4\" sx={{ my: 1 }}>
                        {comparison.managerEvaluation.average_score?.toFixed(2) || 'N/A'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Card variant=\"outlined\">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant=\"h6\">
                        Diferença
                      </Typography>
                      <Stack direction=\"row\" alignItems=\"center\" justifyContent=\"center\" sx={{ my: 1 }}>
                        <DifferenceIcon 
                          difference={
                            (comparison.selfEvaluation.average_score || 0) - 
                            (comparison.managerEvaluation.average_score || 0)
                          } 
                        />
                        <Typography variant=\"h4\" sx={{ ml: 1 }}>
                          {formatDifference(
                            (comparison.selfEvaluation.average_score || 0) - 
                            (comparison.managerEvaluation.average_score || 0)
                          )}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <Typography variant=\"body1\" sx={{ mt: 3 }}>
                <strong>Setor:</strong> {comparison.employee.setor}
              </Typography>
              <Typography variant=\"body2\" color=\"text.secondary\">
                <strong>Data da última atualização:</strong> {' '}
                {new Date(Math.max(
                  new Date(comparison.selfEvaluation.created_at),
                  new Date(comparison.managerEvaluation.created_at)
                )).toLocaleDateString('pt-BR')}
              </Typography>
            </Paper>
          </Grid>

          {/* Group Comparison Chart */}
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 4 }}>
              <Typography variant=\"h6\" gutterBottom>
                Comparação por Grupos de Critérios
              </Typography>
              <Box sx={{ height: 400 }}>
                <Bar data={createComparisonChartData()} options={chartOptions} />
              </Box>
            </Paper>
          </Grid>

          {/* Detailed Analysis */}
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 4 }}>
              <Typography variant=\"h6\" gutterBottom>
                Análise Detalhada por Critério
              </Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }}>
                {Object.entries(comparison.detailedComparison).map(([groupKey, criteria]) => (
                  <Grid item xs={12} key={groupKey}>
                    <Typography variant=\"h6\" sx={{ mb: 2, color: 'secondary.main' }}>
                      {criteriaGroups[groupKey].name}
                    </Typography>
                    
                    <Grid container spacing={2}>
                      {criteria.map((item, index) => (
                        <Grid item xs={12} md={6} lg={4} key={index}>
                          <Card variant=\"outlined\" sx={{ height: '100%' }}>
                            <CardContent>
                              <Typography variant=\"subtitle1\" gutterBottom>
                                {item.label}
                              </Typography>
                              
                              <Stack direction=\"row\" justifyContent=\"space-between\" sx={{ mb: 1 }}>
                                <Typography variant=\"body2\">Auto:</Typography>
                                <Chip label={item.selfScore} size=\"small\" />
                              </Stack>
                              
                              <Stack direction=\"row\" justifyContent=\"space-between\" sx={{ mb: 2 }}>
                                <Typography variant=\"body2\">Gestor:</Typography>
                                <Chip label={item.managerScore} size=\"small\" />
                              </Stack>
                              
                              <Divider sx={{ my: 1 }} />
                              
                              <Stack direction=\"row\" alignItems=\"center\" justifyContent=\"space-between\">
                                <Typography variant=\"body2\" fontWeight=\"bold\">
                                  Diferença:
                                </Typography>
                                <Stack direction=\"row\" alignItems=\"center\">
                                  <DifferenceIcon difference={item.difference} />
                                  <Chip
                                    label={formatDifference(item.difference)}
                                    color={getDifferenceColor(item.difference)}
                                    size=\"small\"
                                    sx={{ ml: 1 }}
                                  />
                                </Stack>
                              </Stack>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      )}

      {!comparison && !loading && (
        <Paper elevation={1} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant=\"h6\" color=\"text.secondary\">
            Selecione um funcionário ou setor e clique em \"Gerar Comparação\" para visualizar os dados
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default ComparisonTab;