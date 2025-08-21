import { supabase } from '../lib/supabase'

// Employee API functions
export const employeeAPI = {
  // Get all employees
  async getAll() {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .order('nome')
    
    if (error) throw error
    return data
  },

  // Get employee by matricula
  async getByMatricula(matricula) {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('matricula', matricula)
      .single()
    
    if (error) throw error
    return data
  },

  // Get employees by setor
  async getBySetor(setor) {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('setor', setor)
      .order('nome')
    
    if (error) throw error
    return data
  },

  // Get all unique setores
  async getSetores() {
    const { data, error } = await supabase
      .from('employees')
      .select('setor')
      .order('setor')
    
    if (error) throw error
    
    // Get unique setores
    const uniqueSetores = [...new Set(data.map(item => item.setor))]
    return uniqueSetores
  },

  // Authenticate employee
  async authenticate(matricula, senha) {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('matricula', matricula)
      .single()
    
    if (error) throw error
    
    // Simple authentication - using matricula as password
    if (data && senha === matricula) {
      return data
    } else {
      throw new Error('Invalid credentials')
    }
  }
}

// Evaluation API functions
export const evaluationAPI = {
  // Get all evaluations
  async getAll() {
    const { data, error } = await supabase
      .from('evaluations')
      .select(`
        *,
        employees (
          matricula,
          nome,
          setor
        )
      `)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Get evaluations by employee matricula
  async getByEmployee(matricula) {
    const { data, error } = await supabase
      .from('evaluations')
      .select(`
        *,
        employees (
          matricula,
          nome,
          setor
        )
      `)
      .eq('employee_matricula', matricula)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Get evaluations by setor
  async getBySetor(setor) {
    const { data, error } = await supabase
      .from('evaluations')
      .select(`
        *,
        employees (
          matricula,
          nome,
          setor
        )
      `)
      .eq('employees.setor', setor)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Create or update evaluation
  async save(evaluationData) {
    const { employee_matricula, evaluation_type } = evaluationData
    
    // First, get the employee ID from matricula
    const { data: employee, error: empError } = await supabase
      .from('employees')
      .select('id')
      .eq('matricula', employee_matricula)
      .single()
    
    if (empError) throw empError
    
    // Add employee_id to the evaluation data
    const dataWithEmployeeId = {
      ...evaluationData,
      employee_id: employee.id
    }
    
    // Check if evaluation already exists
    const { data: existing, error: checkError } = await supabase
      .from('evaluations')
      .select('id')
      .eq('employee_matricula', employee_matricula)
      .eq('evaluation_type', evaluation_type)
      .single()
    
    if (checkError && checkError.code !== 'PGRST116') {
      throw checkError
    }

    if (existing) {
      // Update existing evaluation
      const { data, error } = await supabase
        .from('evaluations')
        .update(dataWithEmployeeId)
        .eq('id', existing.id)
        .select()
        .single()
      
      if (error) throw error
      return data
    } else {
      // Create new evaluation
      const { data, error } = await supabase
        .from('evaluations')
        .insert(dataWithEmployeeId)
        .select()
        .single()
      
      if (error) throw error
      return data
    }
  },

  // Delete evaluation
  async delete(id) {
    const { error } = await supabase
      .from('evaluations')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Get statistics for reports
  async getStatistics(filters = {}) {
    let query = supabase
      .from('evaluations')
      .select(`
        *,
        employees (
          matricula,
          nome,
          setor
        )
      `)
    
    if (filters.setor) {
      query = query.eq('employees.setor', filters.setor)
    }
    
    if (filters.employee_matricula) {
      query = query.eq('employee_matricula', filters.employee_matricula)
    }
    
    if (filters.evaluation_type) {
      query = query.eq('evaluation_type', filters.evaluation_type)
    }
    
    const { data, error } = await query.order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  }
}

// Utility functions for calculations
export const calculationUtils = {
  // Calculate group averages
  calculateGroupAverages(evaluation) {
    const groups = {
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
    }

    const groupAverages = {}
    
    Object.keys(groups).forEach(groupKey => {
      const group = groups[groupKey]
      const sum = group.criteria.reduce((acc, criterio) => {
        return acc + (evaluation[criterio] || 0)
      }, 0)
      
      groupAverages[groupKey] = {
        name: group.name,
        average: sum / group.criteria.length,
        criteria: group.criteria
      }
    })
    
    return groupAverages
  },

  // Calculate overall statistics for multiple evaluations
  calculateStatistics(evaluations) {
    if (!evaluations || evaluations.length === 0) {
      return null
    }

    const stats = {
      total: evaluations.length,
      averageScore: 0,
      byType: {},
      bySetor: {},
      groupAverages: {}
    }

    // Calculate overall average
    const totalSum = evaluations.reduce((sum, evaluation) => sum + (evaluation.average_score || 0), 0)
    stats.averageScore = totalSum / evaluations.length

    // Group by evaluation type
    evaluations.forEach(evaluation => {
      const type = evaluation.evaluation_type
      if (!stats.byType[type]) {
        stats.byType[type] = { count: 0, averageScore: 0, total: 0 }
      }
      stats.byType[type].count++
      stats.byType[type].total += evaluation.average_score || 0
    })

    // Calculate averages by type
    Object.keys(stats.byType).forEach(type => {
      stats.byType[type].averageScore = stats.byType[type].total / stats.byType[type].count
    })

    // Group by setor
    evaluations.forEach(evaluation => {
      const setor = evaluation.employees?.setor
      if (setor) {
        if (!stats.bySetor[setor]) {
          stats.bySetor[setor] = { count: 0, averageScore: 0, total: 0 }
        }
        stats.bySetor[setor].count++
        stats.bySetor[setor].total += evaluation.average_score || 0
      }
    })

    // Calculate averages by setor
    Object.keys(stats.bySetor).forEach(setor => {
      stats.bySetor[setor].averageScore = stats.bySetor[setor].total / stats.bySetor[setor].count
    })

    return stats
  }
}