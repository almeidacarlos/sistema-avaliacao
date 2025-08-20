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
  Stack,
  ButtonGroup,
  Divider,
  CircularProgress,
  Alert
} from '@mui/material';
import { Save as SaveIcon } from '@mui/icons-material';

import { employeeAPI, evaluationAPI } from '../services/api';

const criteriaGroups = {
  grupo1: {
    name: 'Preparo e Qualificação',
    criteria: [
      { key: 'conhecimento_tecnico', label: 'Conhecimento Técnico' },
      { key: 'capacidade_analitica', label: 'Capacidade Analítica' },
      { key: 'introducao_novas_praticas', label: 'Introdução de Novas Práticas' },
      { key: 'organizacao', label: 'Organização' },
      { key: 'comunicacao', label: 'Comunicação' },
      { key: 'geracao_conhecimento', label: 'Geração de Conhecimento' },
      { key: 'autodesenvolvimento', label: 'Autodesenvolvimento' }
    ]
  },
  grupo2: {
    name: 'Capacidade de Trabalho em Equipe',
    criteria: [
      { key: 'interacao', label: 'Interação' },
      { key: 'interlocucao', label: 'Interlocução' },
      { key: 'cooperacao', label: 'Cooperação' },
      { key: 'motivacao', label: 'Motivação' }
    ]
  },
  grupo3: {
    name: 'Compromisso com Resultados',
    criteria: [
      { key: 'orientacao_eficiencia', label: 'Orientação para Eficiência e Eficácia' },
      { key: 'busca_orientacao', label: 'Busca de Orientação' },
      { key: 'foco_superacao', label: 'Foco em Superação' }
    ]
  },
  grupo4: {
    name: 'Visão Institucional',
    criteria: [
      { key: 'interesse_instituicao', label: 'Interesse pela Instituição' },
      { key: 'compromisso_valores', label: 'Compromisso com Valores' },
      { key: 'articulacao', label: 'Articulação' }
    ]
  },
  grupo5: {
    name: 'Características Comportamentais',
    criteria: [
      { key: 'equilibrio', label: 'Equilíbrio' },
      { key: 'relacionamento_interpessoal', label: 'Relacionamento Interpessoal' },
      { key: 'iniciativa', label: 'Iniciativa' },
      { key: 'automotivacao', label: 'Automotivação' },
      { key: 'empatia', label: 'Empatia' },
      { key: 'discricao', label: 'Discrição' },
      { key: 'disciplina', label: 'Disciplina' },
      { key: 'capacidade_concentracao', label: 'Capacidade de Concentração' }
    ]
  }
};

const RatingButtons = ({ value, onChange, disabled }) => {
  return (
    <ButtonGroup variant=\"outlined\" size=\"small\" sx={{ mt: 1 }}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
        <Button
          key={rating}
          variant={value === rating ? 'contained' : 'outlined'}
          onClick={() => onChange(rating)}
          disabled={disabled}
          sx={{
            minWidth: 40,
            fontWeight: value === rating ? 600 : 400,
            backgroundColor: value === rating ? 'primary.main' : 'transparent',
            borderColor: 'primary.main',
            '&:hover': {
              backgroundColor: value === rating ? 'primary.dark' : 'primary.light',
              opacity: 0.8
            }
          }}
        >
          {rating}
        </Button>
      ))}
    </ButtonGroup>
  );
};

const EvaluationForm = ({ user, isManager, showNotification }) => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [evaluationType, setEvaluationType] = useState('');
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    loadEmployees();
    configureFormByUserType();
  }, [user, isManager]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const employeeData = await employeeAPI.getAll();
      setEmployees(employeeData);
    } catch (error) {
      console.error('Error loading employees:', error);
      showNotification('Erro ao carregar funcionários', 'error');
    } finally {
      setLoading(false);
    }
  };

  const configureFormByUserType = () => {
    if (!isManager) {
      // Regular employee - self evaluation only
      setSelectedEmployee(user.matricula);
      setEvaluationType('autoavaliacao');
    } else if (user.matricula === 'ADMIN') {
      // Admin - can evaluate anyone with any type
      setEvaluationType('');
      setSelectedEmployee('');
    } else {
      // Manager - can only do manager evaluations
      setEvaluationType('gestao');
      setSelectedEmployee('');
    }
  };

  const handleRatingChange = (criterion, value) => {
    setRatings({
      ...ratings,
      [criterion]: value
    });
    
    // Remove error for this criterion if it exists
    setErrors(errors.filter(error => error !== criterion));
  };

  const validateForm = () => {
    const newErrors = [];
    
    if (!selectedEmployee) {
      newErrors.push('funcionario');
    }
    
    if (!evaluationType) {
      newErrors.push('tipo');
    }

    // Check all criteria are rated
    const allCriteria = Object.values(criteriaGroups).flatMap(group => 
      group.criteria.map(criterion => criterion.key)
    );

    allCriteria.forEach(criterion => {
      if (!ratings[criterion] || ratings[criterion] < 1 || ratings[criterion] > 10) {
        newErrors.push(criterion);
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification(
        `Atenção: Você deve avaliar TODOS os critérios antes de salvar. Critérios pendentes: ${errors.length}`,
        'warning'
      );
      return;
    }

    setSaving(true);
    
    try {
      const evaluationData = {
        employee_matricula: selectedEmployee,
        evaluator_name: user.nome,
        evaluation_type: evaluationType,
        ...ratings
      };

      await evaluationAPI.save(evaluationData);
      showNotification('Avaliação salva com sucesso!', 'success');
      
      // Reset form
      setRatings({});
      if (isManager && user.matricula !== 'ADMIN') {
        setSelectedEmployee('');
      }
      
    } catch (error) {
      console.error('Error saving evaluation:', error);
      showNotification('Erro ao salvar avaliação. Tente novamente.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const getEmployeeOptions = () => {
    if (!isManager) {
      return employees.filter(emp => emp.matricula === user.matricula);
    } else {
      return employees.filter(emp => !emp.is_gestor || user.matricula === 'ADMIN');
    }
  };

  const getEvaluationTypeOptions = () => {
    if (!isManager) {
      return [{ value: 'autoavaliacao', label: 'Autoavaliação (Funcionário)' }];
    } else if (user.matricula === 'ADMIN') {
      return [
        { value: 'autoavaliacao', label: 'Autoavaliação (Funcionário)' },
        { value: 'gestao', label: 'Avaliação do Gestor' }
      ];
    } else {
      return [{ value: 'gestao', label: 'Avaliação do Gestor' }];
    }
  };

  if (loading) {
    return (
      <Box display=\"flex\" justifyContent=\"center\" alignItems=\"center\" minHeight=\"300px\">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant=\"h4\" component=\"h2\" gutterBottom sx={{ mb: 4 }}>
        Formulário de Avaliação
      </Typography>

      <form onSubmit={handleSubmit}>
        {/* Form Header */}
        <Paper elevation={1} sx={{ p: 3, mb: 4, bgcolor: 'background.default' }}>
          <Typography variant=\"h6\" gutterBottom>
            Dados da Avaliação
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required error={errors.includes('funcionario')}>
                <InputLabel>Funcionário</InputLabel>
                <Select
                  value={selectedEmployee}
                  label=\"Funcionário\"
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  disabled={!isManager || saving}
                >
                  {getEmployeeOptions().map((employee) => (
                    <MenuItem key={employee.matricula} value={employee.matricula}>
                      {employee.nome} - {employee.setor} ({employee.matricula})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth required error={errors.includes('tipo')}>
                <InputLabel>Tipo de Avaliação</InputLabel>
                <Select
                  value={evaluationType}
                  label=\"Tipo de Avaliação\"
                  onChange={(e) => setEvaluationType(e.target.value)}
                  disabled={!isManager || user.matricula !== 'ADMIN' || saving}
                >
                  {getEvaluationTypeOptions().map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Criteria Groups */}
        {Object.entries(criteriaGroups).map(([groupKey, group]) => (
          <Paper key={groupKey} elevation={1} sx={{ p: 3, mb: 3 }}>
            <Typography 
              variant=\"h5\" 
              component=\"h3\" 
              gutterBottom 
              sx={{ 
                borderBottom: 2, 
                borderColor: 'primary.main', 
                pb: 1, 
                mb: 3,
                color: 'primary.main'
              }}
            >
              {group.name}
            </Typography>
            
            <Grid container spacing={3}>
              {group.criteria.map((criterion) => (
                <Grid item xs={12} md={6} lg={4} key={criterion.key}>
                  <Paper
                    elevation={2}
                    sx={{ 
                      p: 3, 
                      height: '100%',
                      border: errors.includes(criterion.key) ? '2px solid #f44336' : 'none',
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 4
                      }
                    }}
                  >
                    <Typography variant=\"h6\" component=\"h4\" gutterBottom>
                      {criterion.label}
                    </Typography>
                    
                    <RatingButtons
                      value={ratings[criterion.key]}
                      onChange={(value) => handleRatingChange(criterion.key, value)}
                      disabled={saving}
                    />
                    
                    {errors.includes(criterion.key) && (
                      <Alert severity=\"error\" sx={{ mt: 1, py: 0 }}>
                        Avaliação obrigatória
                      </Alert>
                    )}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        ))}

        {/* Submit Button */}
        <Box display=\"flex\" justifyContent=\"center\" sx={{ mt: 4 }}>
          <Button
            type=\"submit\"
            variant=\"contained\"
            size=\"large\"
            startIcon={saving ? <CircularProgress size={20} color=\"inherit\" /> : <SaveIcon />}
            disabled={saving}
            sx={{
              py: 2,
              px: 6,
              fontSize: '1.2rem',
              background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #CD853F 100%)',
              boxShadow: '0 8px 20px rgba(139, 69, 19, 0.3)',
              '&:hover': {
                boxShadow: '0 12px 30px rgba(139, 69, 19, 0.4)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            {saving ? 'Salvando...' : 'Salvar Avaliação'}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EvaluationForm;