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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert,
  Stack
} from '@mui/material';
import { Assessment as ReportIcon } from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

import { employeeAPI, evaluationAPI, calculationUtils } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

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

const getScoreColor = (score) => {
  if (score >= 9) return 'success';
  if (score >= 7) return 'info';
  if (score >= 5) return 'warning';
  return 'error';
};

const getScoreLabel = (score) => {
  if (score >= 9) return 'Excelente';
  if (score >= 7) return 'Bom';
  if (score >= 5) return 'Médio';
  return 'Baixo';
};

const ReportsTab = ({ user, isManager, showNotification }) => {
  const [setores, setSetores] = useState([]);
  const [selectedSetor, setSelectedSetor] = useState('');
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState(null);

  useEffect(() => {
    loadSetores();
  }, []);

  const loadSetores = async () => {
    try {
      const setoresData = await employeeAPI.getSetores();
      setSetores(setoresData);
    } catch (error) {
      console.error('Error loading setores:', error);
      showNotification('Erro ao carregar setores', 'error');
    }
  };

  const generateReports = async () => {
    setLoading(true);
    try {
      const filters = {};
      if (selectedSetor) {
        filters.setor = selectedSetor;
      }

      const evaluationsData = await evaluationAPI.getStatistics(filters);
      
      if (evaluationsData.length === 0) {
        showNotification('Nenhuma avaliação encontrada para os critérios selecionados.', 'info');
        setReports(null);
        return;
      }

      setEvaluations(evaluationsData);
      
      // Generate group reports
      const groupReports = {};
      
      Object.keys(criteriaGroups).forEach(groupKey => {
        const group = criteriaGroups[groupKey];
        const groupData = {};
        
        group.criteria.forEach(criterion => {
          const scores = evaluationsData
            .map(eval => eval[criterion])
            .filter(score => score !== null && score !== undefined);
          
          if (scores.length > 0) {
            groupData[criterion] = {
              average: scores.reduce((sum, score) => sum + score, 0) / scores.length,
              min: Math.min(...scores),
              max: Math.max(...scores),
              count: scores.length
            };
          }
        });
        
        groupReports[groupKey] = {
          name: group.name,
          data: groupData
        };
      });

      setReports(groupReports);
      
    } catch (error) {
      console.error('Error generating reports:', error);
      showNotification('Erro ao gerar relatórios', 'error');
    } finally {
      setLoading(false);
    }
  };

  const createChartData = (groupKey, groupData) => {
    const group = criteriaGroups[groupKey];
    
    const labels = group.criteria.map(criterion => 
      criterion.replace(/_/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase())
    );
    
    const data = group.criteria.map(criterion => 
      groupData.data[criterion]?.average?.toFixed(2) || 0
    );

    return {
      labels,
      datasets: [{
        label: 'Média das Avaliações',
        data,
        backgroundColor: 'rgba(139, 69, 19, 0.8)',
        borderColor: 'rgba(139, 69, 19, 1)',
        borderWidth: 2,
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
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
  };

  return (
    <Box>
      <Typography variant=\"h4\" component=\"h2\" gutterBottom sx={{ mb: 4 }}>
        Relatórios de Avaliação
      </Typography>

      {/* Filters */}
      <Paper elevation={1} sx={{ p: 3, mb: 4, bgcolor: 'background.default' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems=\"end\">
          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel>Filtrar por Setor</InputLabel>
            <Select
              value={selectedSetor}
              label=\"Filtrar por Setor\"
              onChange={(e) => setSelectedSetor(e.target.value)}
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
            startIcon={loading ? <CircularProgress size={20} color=\"inherit\" /> : <ReportIcon />}
            onClick={generateReports}
            disabled={loading}
            sx={{
              background: 'linear-gradient(135deg, #228B22 0%, #32CD32 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
              }
            }}
          >
            {loading ? 'Gerando...' : 'Gerar Relatórios'}
          </Button>
        </Stack>
      </Paper>

      {/* Reports */}
      {reports && (
        <Grid container spacing={4}>
          {Object.entries(reports).map(([groupKey, groupData]) => (
            <Grid item xs={12} key={groupKey}>
              <Paper elevation={2} sx={{ p: 4 }}>
                <Typography 
                  variant=\"h5\" 
                  component=\"h3\" 
                  gutterBottom 
                  sx={{ 
                    borderBottom: 2, 
                    borderColor: 'secondary.main', 
                    pb: 1, 
                    mb: 3,
                    color: 'secondary.main'
                  }}
                >
                  {groupData.name}
                </Typography>

                {/* Chart */}
                <Box sx={{ height: 400, mb: 4 }}>
                  <Bar 
                    data={createChartData(groupKey, groupData)} 
                    options={chartOptions} 
                  />
                </Box>

                {/* Detailed Table */}
                <TableContainer component={Paper} elevation={1}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: 'primary.main' }}>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                          Funcionário
                        </TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                          Setor
                        </TableCell>
                        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                          Tipo Avaliação
                        </TableCell>
                        {criteriaGroups[groupKey].criteria.map(criterion => (
                          <TableCell 
                            key={criterion} 
                            sx={{ color: 'white', fontWeight: 'bold', minWidth: 80 }}
                          >
                            {criterion.replace(/_/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase())}
                          </TableCell>
                        ))}
                        <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                          Média do Grupo
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {evaluations.map((evaluation, index) => {
                        const groupAverage = criteriaGroups[groupKey].criteria.reduce(
                          (sum, criterion) => sum + (evaluation[criterion] || 0), 0
                        ) / criteriaGroups[groupKey].criteria.length;

                        return (
                          <TableRow key={index} hover>
                            <TableCell>{evaluation.employees?.nome}</TableCell>
                            <TableCell>{evaluation.employees?.setor}</TableCell>
                            <TableCell>
                              <Chip
                                label={evaluation.evaluation_type === 'autoavaliacao' ? 'Autoavaliação' : 'Gestão'}
                                color={evaluation.evaluation_type === 'autoavaliacao' ? 'primary' : 'secondary'}
                                size=\"small\"
                              />
                            </TableCell>
                            {criteriaGroups[groupKey].criteria.map(criterion => (
                              <TableCell key={criterion}>
                                <Chip
                                  label={evaluation[criterion]}
                                  color={getScoreColor(evaluation[criterion])}
                                  size=\"small\"
                                  variant=\"outlined\"
                                />
                              </TableCell>
                            ))}
                            <TableCell>
                              <Chip
                                label={`${groupAverage.toFixed(2)} - ${getScoreLabel(groupAverage)}`}
                                color={getScoreColor(groupAverage)}
                                size=\"small\"
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}

      {!reports && !loading && (
        <Paper elevation={1} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant=\"h6\" color=\"text.secondary\">
            Selecione os filtros e clique em \"Gerar Relatórios\" para visualizar os dados
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default ReportsTab;