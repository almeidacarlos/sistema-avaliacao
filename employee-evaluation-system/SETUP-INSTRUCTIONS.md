# Instruções de Configuração - Sistema de Avaliação

## 🚨 IMPORTANTE: Configuração Obrigatória

Antes de executar o sistema, você precisa fazer algumas configurações:

### 1. Configurar Banco de Dados Supabase

1. **Criar conta no Supabase:**
   - Acesse: https://supabase.com
   - Crie uma conta gratuita
   - Crie um novo projeto

2. **Executar Script SQL:**
   - No painel do Supabase, vá para: **SQL Editor**
   - Copie e cole o conteúdo do arquivo `database-setup.sql`
   - Execute o script

3. **Obter credenciais:**
   - Vá para: **Settings > API**
   - Copie:
     - **Project URL**
     - **anon/public key**

### 2. Configurar Variáveis de Ambiente

1. **Editar arquivo .env:**
   ```env
   REACT_APP_SUPABASE_URL=SUA_URL_AQUI
   REACT_APP_SUPABASE_ANON_KEY=SUA_CHAVE_AQUI
   ```

2. **Exemplo:**
   ```env
   REACT_APP_SUPABASE_URL=https://xxxxxx.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=xxxxxxxxxxxxxxxxxxxxxxxx
   ```

### 3. Instalar Dependências

```bash
npm install
```

### 4. Executar o Sistema

```bash
npm start
```

### 5. Acessar no Navegador

```
http://localhost:3000
```

## 📋 Credenciais de Teste

### Funcionário Regular:
- **Usuário:** 2349
- **Senha:** 2349

### Gestor:
- Clique em "Acesso Gestor"
- **Senha:** gestor123

## 🔧 Resolução de Problemas

### Erro "Module not found":
```bash
npm install --force
```

### Erro de build:
```bash
npm run build
```

### Banco não conecta:
1. Verifique arquivo `.env`
2. Confirme que executou o SQL no Supabase
3. Verifique se o projeto Supabase está ativo

### Dados não aparecem:
1. Execute o script `database-setup.sql` novamente
2. Verifique se as tabelas foram criadas
3. Confirme se os dados foram inseridos

## 📱 Funcionalidades

✅ Login com matrícula  
✅ Autoavaliação (funcionários)  
✅ Avaliação gerencial (gestores)  
✅ Relatórios com gráficos  
✅ Comparação de avaliações  
✅ Interface responsiva  

## 🎯 Próximos Passos

1. Configure o Supabase
2. Configure o .env
3. Execute npm install
4. Execute npm start
5. Teste com as credenciais acima

**🎉 Pronto! Seu sistema está funcionando!**