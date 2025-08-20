# Sistema de Avaliação de Funcionários - React App

Este é um sistema completo de avaliação de funcionários desenvolvido em React, conectado a um banco de dados online gratuito (Supabase).

## 🚀 Funcionalidades

- **Sistema de Login**: Autenticação para funcionários e gestores
- **Autoavaliação**: Funcionários podem realizar suas próprias avaliações
- **Avaliação Gerencial**: Gestores podem avaliar funcionários
- **Relatórios**: Visualização de dados com gráficos e tabelas
- **Comparação**: Comparação entre autoavaliação e avaliação gerencial
- **Interface Responsiva**: Funciona em desktop, tablet e mobile

## 📋 Critérios de Avaliação

O sistema avalia 5 grupos de critérios:

1. **Preparo e Qualificação** (7 critérios)
2. **Capacidade de Trabalho em Equipe** (4 critérios)
3. **Compromisso com Resultados** (3 critérios)
4. **Visão Institucional** (3 critérios)
5. **Características Comportamentais** (8 critérios)

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React, Material-UI, Chart.js
- **Backend**: Supabase (PostgreSQL)
- **Autenticação**: Sistema próprio baseado em matrícula
- **Gráficos**: Chart.js com react-chartjs-2

## 📦 Instalação e Configuração

### 1. Pré-requisitos
- Node.js (versão 14 ou superior)
- Conta no Supabase (gratuita)

### 2. Configuração do Banco de Dados

1. Acesse [https://supabase.com](https://supabase.com)
2. Crie uma conta gratuita
3. Crie um novo projeto
4. Vá para o SQL Editor no painel do Supabase
5. Execute o script SQL que está no arquivo `database-setup.sql`

### 3. Configuração do Projeto

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   - Edite o arquivo `.env` na raiz do projeto
   - Substitua os valores pelos dados do seu projeto Supabase:
   ```env
   REACT_APP_SUPABASE_URL=https://seu-projeto.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=sua-chave-anonima
   ```

   **Para encontrar essas informações no Supabase:**
   - Vá para Settings > API
   - Copie a Project URL e a anon/public key

3. **Execute a aplicação:**
   ```bash
   npm start
   ```

4. **Acesse no navegador:**
   ```
   http://localhost:3000
   ```

## 👥 Como Usar

### Login de Funcionário
- Use sua matrícula tanto como usuário quanto como senha
- Exemplo: usuário `2349`, senha `2349`

### Login de Gestor
- Clique em "Acesso Gestor"
- Use a senha: `gestor123`

### Avaliação
1. Selecione o funcionário (se for gestor)
2. Escolha o tipo de avaliação
3. Avalie todos os critérios (escala de 1 a 10)
4. Salve a avaliação

### Relatórios
- Filtre por setor (opcional)
- Gere relatórios para visualizar dados por grupos
- Veja gráficos e tabelas detalhadas

### Comparação (apenas gestores)
- Selecione um funcionário
- Compare autoavaliação vs avaliação gerencial
- Veja diferenças por critério

## 📊 Estrutura do Banco de Dados

### Tabela `employees`
- `id`: UUID (chave primária)
- `matricula`: VARCHAR(10) (única)
- `nome`: VARCHAR(255)
- `setor`: VARCHAR(255)
- `is_gestor`: BOOLEAN

### Tabela `evaluations`
- `id`: UUID (chave primária)
- `employee_matricula`: VARCHAR(10) (referência)
- `evaluator_name`: VARCHAR(255)
- `evaluation_type`: VARCHAR(50) ('autoavaliacao' | 'gestao')
- 24 campos de critérios (INTEGER 1-10)
- `average_score`: DECIMAL(3,2) (calculado automaticamente)

## 🔧 Customização

### Adicionar Novos Funcionários
Execute SQL no Supabase:
```sql
INSERT INTO employees (matricula, nome, setor, is_gestor) 
VALUES ('1234', 'Nome do Funcionário', 'Nome do Setor', false);
```

### Modificar Critérios
- Edite o arquivo `src/components/EvaluationForm.js`
- Atualize a estrutura `criteriaGroups`
- Atualize o schema do banco se necessário

### Alterar Senha do Gestor
- Edite o arquivo `src/components/LoginScreen.js`
- Encontre a linha com `gestor123` e altere

## 🎨 Personalização Visual

### Cores do Tema
- Primária: `#8B4513` (marrom)
- Secundária: `#228B22` (verde)
- Edite em `src/App.js` na seção `createTheme`

### Estilo CSS
- Arquivo principal: `src/App.css`
- Componentes Material-UI podem ser customizados via `sx` prop

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🔒 Segurança

- **Autenticação**: Sistema básico usando matrícula
- **RLS**: Row Level Security habilitado no Supabase
- **Validação**: Validação de dados no frontend e backend

## 🚀 Deploy

### Build para Produção
```bash
npm run build
```

### Netlify/Vercel
1. Conecte seu repositório
2. Adicione as variáveis de ambiente
3. Deploy automático

## 🆘 Solução de Problemas

### Erro de Conexão com Banco
- Verifique as variáveis de ambiente `.env`
- Confirme que o projeto Supabase está ativo
- Verifique se o SQL foi executado corretamente

### Funcionários não aparecem
- Execute o script SQL `database-setup.sql`
- Verifique se os dados foram inseridos na tabela `employees`

### Erro de Permissão
- Verifique se o RLS está configurado corretamente
- Confirme que as policies foram criadas

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este README
2. Verifique os logs do console do navegador
3. Verifique os logs do Supabase

## 📄 Licença

Este projeto é de uso livre para fins educacionais e comerciais.

---

**Desenvolvido com ❤️ usando React e Supabase**
