import { db } from '../lib/firebase'
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  setDoc 
} from 'firebase/firestore'

// Employee API functions
export const employeeAPI = {
  // Get all employees
  async getAll() {
    try {
      const q = query(collection(db, 'employees'), orderBy('nome'))
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
    } catch (error) {
      throw error
    }
  },

  // Get employee by matricula
  async getByMatricula(matricula) {
    try {
      const q = query(collection(db, 'employees'), where('matricula', '==', matricula))
      const querySnapshot = await getDocs(q)
      
      if (querySnapshot.empty) {
        throw new Error('Employee not found')
      }
      
      const doc = querySnapshot.docs[0]
      return {
        id: doc.id,
        ...doc.data()
      }
    } catch (error) {
      throw error
    }
  },

  // Get employees by setor
  async getBySetor(setor) {
    try {
      const q = query(
        collection(db, 'employees'), 
        where('setor', '==', setor),
        orderBy('nome')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
    } catch (error) {
      throw error
    }
  },

  // Get all unique setores
  async getSetores() {
    try {
      const querySnapshot = await getDocs(collection(db, 'employees'))
      const setores = new Set()
      
      querySnapshot.docs.forEach(doc => {
        const data = doc.data()
        if (data.setor) {
          setores.add(data.setor)
        }
      })
      
      return Array.from(setores).sort()
    } catch (error) {
      throw error
    }
  },

  // Authenticate employee
  async authenticate(matricula, senha) {
    try {
      const employee = await this.getByMatricula(matricula)
      
      // Simple authentication - using matricula as password
      if (employee && senha === matricula) {
        return employee
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (error) {
      throw error
    }
  }
}

// Evaluation API functions
export const evaluationAPI = {
  // Get all evaluations
  async getAll() {
    try {
      const q = query(collection(db, 'evaluations'), orderBy('created_at', 'desc'))
      const querySnapshot = await getDocs(q)
      
      const evaluations = []
      for (const evalDoc of querySnapshot.docs) {
        const evalData = evalDoc.data()
        
        // Get employee data
        try {
          const employee = await employeeAPI.getByMatricula(evalData.employee_matricula)
          evaluations.push({
            id: evalDoc.id,
            ...evalData,
            employees: {
              matricula: employee.matricula,
              nome: employee.nome,
              setor: employee.setor
            }
          })
        } catch (error) {
          // If employee not found, still include evaluation without employee data
          evaluations.push({
            id: evalDoc.id,
            ...evalData,
            employees: null
          })
        }
      }
      
      return evaluations
    } catch (error) {
      throw error
    }
  },

  // Get evaluations by employee matricula
  async getByEmployee(matricula) {
    try {
      const q = query(
        collection(db, 'evaluations'), 
        where('employee_matricula', '==', matricula),
        orderBy('created_at', 'desc')
      )
      const querySnapshot = await getDocs(q)
      
      const evaluations = []
      const employee = await employeeAPI.getByMatricula(matricula)
      
      querySnapshot.docs.forEach(doc => {
        evaluations.push({
          id: doc.id,
          ...doc.data(),
          employees: {
            matricula: employee.matricula,
            nome: employee.nome,
            setor: employee.setor
          }
        })
      })
      
      return evaluations
    } catch (error) {
      throw error
    }
  },

  // Get evaluations by setor
  async getBySetor(setor) {
    try {
      // First get all employees from this setor
      const employees = await employeeAPI.getBySetor(setor)
      const matriculas = employees.map(emp => emp.matricula)
      
      // Get evaluations for these employees
      const evaluations = []
      
      for (const matricula of matriculas) {
        const empEvaluations = await this.getByEmployee(matricula)
        evaluations.push(...empEvaluations)
      }
      
      // Sort by created_at desc
      evaluations.sort((a, b) => {
        const dateA = a.created_at?.toDate?.() || new Date(a.created_at)
        const dateB = b.created_at?.toDate?.() || new Date(b.created_at)
        return dateB - dateA
      })
      
      return evaluations
    } catch (error) {
      throw error
    }
  },

  // Create or update evaluation
  async save(evaluationData) {
    try {
      const { employee_matricula, evaluation_type } = evaluationData
      
      // Verify employee exists
      await employeeAPI.getByMatricula(employee_matricula)
      
      // Calculate average score
      const criteriaValues = [
        'conhecimento_tecnico', 'capacidade_analitica', 'introducao_novas_praticas',
        'organizacao', 'comunicacao', 'geracao_conhecimento', 'autodesenvolvimento',
        'interacao', 'interlocucao', 'cooperacao', 'motivacao',
        'orientacao_eficiencia', 'busca_orientacao', 'foco_superacao',
        'interesse_instituicao', 'compromisso_valores', 'articulacao',
        'equilibrio', 'relacionamento_interpessoal', 'iniciativa', 'automotivacao',
        'empatia', 'discricao', 'disciplina', 'capacidade_concentracao'
      ]
      
      const total = criteriaValues.reduce((sum, criteria) => {
        return sum + (evaluationData[criteria] || 0)
      }, 0)
      
      const average_score = total / criteriaValues.length
      
      const dataToSave = {
        ...evaluationData,
        average_score: parseFloat(average_score.toFixed(2)),
        updated_at: new Date()
      }
      
      // Check if evaluation already exists
      const q = query(
        collection(db, 'evaluations'),
        where('employee_matricula', '==', employee_matricula),
        where('evaluation_type', '==', evaluation_type)
      )
      const querySnapshot = await getDocs(q)
      
      if (!querySnapshot.empty) {
        // Update existing evaluation
        const docRef = querySnapshot.docs[0].ref
        await updateDoc(docRef, dataToSave)
        return {
          id: querySnapshot.docs[0].id,
          ...dataToSave
        }
      } else {
        // Create new evaluation
        dataToSave.created_at = new Date()
        const docRef = await addDoc(collection(db, 'evaluations'), dataToSave)
        return {
          id: docRef.id,
          ...dataToSave
        }
      }
    } catch (error) {
      throw error
    }
  },

  // Delete evaluation
  async delete(id) {
    try {
      await deleteDoc(doc(db, 'evaluations', id))
    } catch (error) {
      throw error
    }
  },

  // Get statistics for reports
  async getStatistics(filters = {}) {
    try {
      let evaluations = await this.getAll()
      
      // Apply filters
      if (filters.setor) {
        evaluations = evaluations.filter(evaluation => 
          evaluation.employees?.setor === filters.setor
        )
      }
      
      if (filters.employee_matricula) {
        evaluations = evaluations.filter(evaluation => 
          evaluation.employee_matricula === filters.employee_matricula
        )
      }
      
      if (filters.evaluation_type) {
        evaluations = evaluations.filter(evaluation => 
          evaluation.evaluation_type === filters.evaluation_type
        )
      }
      
      return evaluations
    } catch (error) {
      throw error
    }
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