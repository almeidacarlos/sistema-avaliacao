import { db } from './lib/firebase'
import { collection, addDoc, getDocs } from 'firebase/firestore'

// Employee data from the original SQL
const employeesData = [
  { matricula: '2349', nome: 'Adenilso Rodrigues da Cruz', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2358', nome: 'Adriele Fernandes de Paula Silva', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2201', nome: 'Aline Fidelis Ferreira', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2411', nome: 'Aline Sousa Lopes', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1328', nome: 'Alzely Lucas dos Santos', setor: 'SEMAS 21657/2017', is_gestor: true },
  { matricula: '2590', nome: 'Ana Paula Ferreira', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2577', nome: 'Anna Carolyne da Silva Lima', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '1855', nome: 'Aparecida Fernandes de Oliveira', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2031', nome: 'Brenda de Oliveira Dalfior da Cruz', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2532', nome: 'Cassio da Silva Melo', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2350', nome: 'Claudio Alves Paixao', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1862', nome: 'Cleusa Maria Fernandes', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2196', nome: 'Davi Lucas Gomes Chaves', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1840', nome: 'Dayse Gomes Coelho', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2143', nome: 'Edna Andrades Ferreira', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '1779', nome: 'Edna Rufina Borges', setor: 'SEMED 21414/2017', is_gestor: true },
  { matricula: '2305', nome: 'Edvânia Rufino Borges', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1839', nome: 'Elizabeth Fernandes de Moura', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2267', nome: 'Elizamela Silva Campos', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2596', nome: 'Emilly Mayra Mendes', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2362', nome: 'Fabio Joaquim de Jesus', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2175', nome: 'Geane Alves de Oliveira', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2361', nome: 'Geraldo Vieira dos Santos', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2416', nome: 'Ilma Maria de Castro', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2571', nome: 'Ingrid Ferreira de Souza', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2603', nome: 'Jayne Victoria Silva Santos', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2227', nome: 'Joyce Naila de Paula Santos', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2592', nome: 'Julia Hellen Viana Fernandes', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2289', nome: 'Leonardo Pereira Barbosa', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2194', nome: 'Liliane Aparecida de Oliveira', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2527', nome: 'Lucia Maria do Carmo', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1660', nome: 'Luciana Cunha da Fonseca Aguiar', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2203', nome: 'Magno Rosa da Cruz', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '631', nome: 'Marcio Rodrigues dos Santos', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2272', nome: 'Maria Diniz Campos Azevedo', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '1837', nome: 'Mariana Cristina de Oliveira', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2064', nome: 'Mauricio Mesquita Lopes', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2566', nome: 'Odair Ferreira de Oliveira', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2218', nome: 'Pamela Eduarda de Araujo Souza', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '1844', nome: 'Patricia Marcelino Mariano', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2015', nome: 'Paulo Alves de Oliveira', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '1847', nome: 'Rafaela Oliveira Leite', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2422', nome: 'Sandra Esteves da Cruz', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2426', nome: 'Sheila Batista Lima', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2481', nome: 'Shirlene Aparecida dos Reis Sousa', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2604', nome: 'Simeir Nogueira Monteiro Neves', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '1841', nome: 'Sirlene Marques', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2288', nome: 'Sirley Rodrigues Andrade', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2483', nome: 'Tatiana de Sousa', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2396', nome: 'Tatiane Pereira dos Reis', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2427', nome: 'Tricilia Fernandes Marques', setor: 'SEMED 21414/2017', is_gestor: false },
  { matricula: '2570', nome: 'Yasmim de Jesus Rosario', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2121', nome: 'Zelia Maria Pinheiro', setor: 'SEMAS 21657/2017', is_gestor: false },
  { matricula: '2458', nome: 'Zenilton Rodrigues Coelho', setor: 'VESPASIANO 008/2017', is_gestor: false }
]

export async function initializeEmployees() {
  try {
    console.log('Checking if employees collection is empty...')
    
    // Check if employees collection already has data
    const querySnapshot = await getDocs(collection(db, 'employees'))
    
    if (!querySnapshot.empty) {
      console.log('Employees collection already populated with', querySnapshot.size, 'documents')
      return
    }
    
    console.log('Populating employees collection...')
    
    // Add each employee
    for (const employee of employeesData) {
      const docData = {
        ...employee,
        created_at: new Date(),
        updated_at: new Date()
      }
      
      await addDoc(collection(db, 'employees'), docData)
      console.log(`Added employee: ${employee.nome} (${employee.matricula})`)
    }
    
    console.log('Successfully populated employees collection with', employeesData.length, 'employees')
    
  } catch (error) {
    console.error('Error initializing employees:', error)
    throw error
  }
}

// Helper function to check connection
export async function testFirebaseConnection() {
  try {
    console.log('Testing Firebase connection...')
    const querySnapshot = await getDocs(collection(db, 'employees'))
    console.log('Firebase connection successful. Found', querySnapshot.size, 'employees')
    return true
  } catch (error) {
    console.error('Firebase connection error:', error)
    return false
  }
}