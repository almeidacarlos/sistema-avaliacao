-- Database setup for Employee Evaluation System
-- Run this SQL in your Supabase SQL Editor

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    matricula VARCHAR(10) UNIQUE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    setor VARCHAR(255) NOT NULL,
    is_gestor BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create evaluations table
CREATE TABLE IF NOT EXISTS evaluations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    employee_matricula VARCHAR(10) NOT NULL,
    evaluator_name VARCHAR(255) NOT NULL,
    evaluation_type VARCHAR(50) NOT NULL CHECK (evaluation_type IN ('autoavaliacao', 'gestao')),
    
    -- Grupo 1 - Preparo e Qualificação
    conhecimento_tecnico INTEGER CHECK (conhecimento_tecnico >= 1 AND conhecimento_tecnico <= 10),
    capacidade_analitica INTEGER CHECK (capacidade_analitica >= 1 AND capacidade_analitica <= 10),
    introducao_novas_praticas INTEGER CHECK (introducao_novas_praticas >= 1 AND introducao_novas_praticas <= 10),
    organizacao INTEGER CHECK (organizacao >= 1 AND organizacao <= 10),
    comunicacao INTEGER CHECK (comunicacao >= 1 AND comunicacao <= 10),
    geracao_conhecimento INTEGER CHECK (geracao_conhecimento >= 1 AND geracao_conhecimento <= 10),
    autodesenvolvimento INTEGER CHECK (autodesenvolvimento >= 1 AND autodesenvolvimento <= 10),
    
    -- Grupo 2 - Capacidade de Trabalho em Equipe
    interacao INTEGER CHECK (interacao >= 1 AND interacao <= 10),
    interlocucao INTEGER CHECK (interlocucao >= 1 AND interlocucao <= 10),
    cooperacao INTEGER CHECK (cooperacao >= 1 AND cooperacao <= 10),
    motivacao INTEGER CHECK (motivacao >= 1 AND motivacao <= 10),
    
    -- Grupo 3 - Compromisso com Resultados
    orientacao_eficiencia INTEGER CHECK (orientacao_eficiencia >= 1 AND orientacao_eficiencia <= 10),
    busca_orientacao INTEGER CHECK (busca_orientacao >= 1 AND busca_orientacao <= 10),
    foco_superacao INTEGER CHECK (foco_superacao >= 1 AND foco_superacao <= 10),
    
    -- Grupo 4 - Visão Institucional
    interesse_instituicao INTEGER CHECK (interesse_instituicao >= 1 AND interesse_instituicao <= 10),
    compromisso_valores INTEGER CHECK (compromisso_valores >= 1 AND compromisso_valores <= 10),
    articulacao INTEGER CHECK (articulacao >= 1 AND articulacao <= 10),
    
    -- Grupo 5 - Características Comportamentais
    equilibrio INTEGER CHECK (equilibrio >= 1 AND equilibrio <= 10),
    relacionamento_interpessoal INTEGER CHECK (relacionamento_interpessoal >= 1 AND relacionamento_interpessoal <= 10),
    iniciativa INTEGER CHECK (iniciativa >= 1 AND iniciativa <= 10),
    automotivacao INTEGER CHECK (automotivacao >= 1 AND automotivacao <= 10),
    empatia INTEGER CHECK (empatia >= 1 AND empatia <= 10),
    discricao INTEGER CHECK (discricao >= 1 AND discricao <= 10),
    disciplina INTEGER CHECK (disciplina >= 1 AND disciplina <= 10),
    capacidade_concentracao INTEGER CHECK (capacidade_concentracao >= 1 AND capacidade_concentracao <= 10),
    
    -- Metadata
    average_score DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    
    -- Ensure only one evaluation of each type per employee
    UNIQUE(employee_matricula, evaluation_type)
);

-- Insert sample employees (based on your original data)
INSERT INTO employees (matricula, nome, setor, is_gestor) VALUES
('2349', 'Adenilso Rodrigues da Cruz', 'SEMED 21414/2017', FALSE),
('2358', 'Adriele Fernandes de Paula Silva', 'SEMED 21414/2017', FALSE),
('2201', 'Aline Fidelis Ferreira', 'SEMAS 21657/2017', FALSE),
('2411', 'Aline Sousa Lopes', 'SEMED 21414/2017', FALSE),
('1328', 'Alzely Lucas dos Santos', 'SEMAS 21657/2017', TRUE),
('2590', 'Ana Paula Ferreira', 'SEMED 21414/2017', FALSE),
('2577', 'Anna Carolyne da Silva Lima', 'SEMAS 21657/2017', FALSE),
('1855', 'Aparecida Fernandes de Oliveira', 'SEMED 21414/2017', FALSE),
('2031', 'Brenda de Oliveira Dalfior da Cruz', 'SEMED 21414/2017', FALSE),
('2532', 'Cassio da Silva Melo', 'SEMED 21414/2017', FALSE),
('2350', 'Claudio Alves Paixao', 'SEMED 21414/2017', FALSE),
('1862', 'Cleusa Maria Fernandes', 'SEMED 21414/2017', FALSE),
('2196', 'Davi Lucas Gomes Chaves', 'SEMED 21414/2017', FALSE),
('1840', 'Dayse Gomes Coelho', 'SEMED 21414/2017', FALSE),
('2143', 'Edna Andrades Ferreira', 'SEMAS 21657/2017', FALSE),
('1779', 'Edna Rufina Borges', 'SEMED 21414/2017', TRUE),
('2305', 'Edvânia Rufino Borges', 'SEMED 21414/2017', FALSE),
('1839', 'Elizabeth Fernandes de Moura', 'SEMED 21414/2017', FALSE),
('2267', 'Elizamela Silva Campos', 'SEMED 21414/2017', FALSE),
('2596', 'Emilly Mayra Mendes', 'SEMED 21414/2017', FALSE),
('2362', 'Fabio Joaquim de Jesus', 'SEMAS 21657/2017', FALSE),
('2175', 'Geane Alves de Oliveira', 'SEMAS 21657/2017', FALSE),
('2361', 'Geraldo Vieira dos Santos', 'SEMAS 21657/2017', FALSE),
('2416', 'Ilma Maria de Castro', 'SEMAS 21657/2017', FALSE),
('2571', 'Ingrid Ferreira de Souza', 'SEMAS 21657/2017', FALSE),
('2603', 'Jayne Victoria Silva Santos', 'SEMAS 21657/2017', FALSE),
('2227', 'Joyce Naila de Paula Santos', 'SEMED 21414/2017', FALSE),
('2592', 'Julia Hellen Viana Fernandes', 'SEMED 21414/2017', FALSE),
('2289', 'Leonardo Pereira Barbosa', 'SEMAS 21657/2017', FALSE),
('2194', 'Liliane Aparecida de Oliveira', 'SEMAS 21657/2017', FALSE),
('2527', 'Lucia Maria do Carmo', 'SEMED 21414/2017', FALSE),
('1660', 'Luciana Cunha da Fonseca Aguiar', 'SEMAS 21657/2017', FALSE),
('2203', 'Magno Rosa da Cruz', 'SEMAS 21657/2017', FALSE),
('631', 'Marcio Rodrigues dos Santos', 'SEMAS 21657/2017', FALSE),
('2272', 'Maria Diniz Campos Azevedo', 'SEMED 21414/2017', FALSE),
('1837', 'Mariana Cristina de Oliveira', 'SEMED 21414/2017', FALSE),
('2064', 'Mauricio Mesquita Lopes', 'SEMED 21414/2017', FALSE),
('2566', 'Odair Ferreira de Oliveira', 'SEMED 21414/2017', FALSE),
('2218', 'Pamela Eduarda de Araujo Souza', 'SEMAS 21657/2017', FALSE),
('1844', 'Patricia Marcelino Mariano', 'SEMED 21414/2017', FALSE),
('2015', 'Paulo Alves de Oliveira', 'SEMAS 21657/2017', FALSE),
('1847', 'Rafaela Oliveira Leite', 'SEMED 21414/2017', FALSE),
('2422', 'Sandra Esteves da Cruz', 'SEMAS 21657/2017', FALSE),
('2426', 'Sheila Batista Lima', 'SEMAS 21657/2017', FALSE),
('2481', 'Shirlene Aparecida dos Reis Sousa', 'SEMED 21414/2017', FALSE),
('2604', 'Simeir Nogueira Monteiro Neves', 'SEMAS 21657/2017', FALSE),
('1841', 'Sirlene Marques', 'SEMED 21414/2017', FALSE),
('2288', 'Sirley Rodrigues Andrade', 'SEMAS 21657/2017', FALSE),
('2483', 'Tatiana de Sousa', 'SEMED 21414/2017', FALSE),
('2396', 'Tatiane Pereira dos Reis', 'SEMAS 21657/2017', FALSE),
('2427', 'Tricilia Fernandes Marques', 'SEMED 21414/2017', FALSE),
('2570', 'Yasmim de Jesus Rosario', 'SEMAS 21657/2017', FALSE),
('2121', 'Zelia Maria Pinheiro', 'SEMAS 21657/2017', FALSE),
('2458', 'Zenilton Rodrigues Coelho', 'VESPASIANO 008/2017', FALSE);

-- Create indexes for better performance
CREATE INDEX idx_employees_matricula ON employees(matricula);
CREATE INDEX idx_evaluations_employee ON evaluations(employee_matricula);
CREATE INDEX idx_evaluations_type ON evaluations(evaluation_type);
CREATE INDEX idx_employees_setor ON employees(setor);

-- Enable RLS (Row Level Security)
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluations ENABLE ROW LEVEL SECURITY;

-- Create more secure policies
-- Allow read access to employees for authenticated users
CREATE POLICY "Allow read employees" ON employees 
FOR SELECT TO authenticated USING (true);

-- Allow insert/update for employees (for system operations)
CREATE POLICY "Allow insert employees" ON employees 
FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update employees" ON employees 
FOR UPDATE TO authenticated USING (true);

-- Allow read access to evaluations for authenticated users
CREATE POLICY "Allow read evaluations" ON evaluations 
FOR SELECT TO authenticated USING (true);

-- Allow insert/update/delete for evaluations
CREATE POLICY "Allow insert evaluations" ON evaluations 
FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update evaluations" ON evaluations 
FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow delete evaluations" ON evaluations 
FOR DELETE TO authenticated USING (true);

-- Also allow anonymous access for the demo (you can remove this for production)
CREATE POLICY "Allow anonymous read employees" ON employees 
FOR SELECT TO anon USING (true);

CREATE POLICY "Allow anonymous read evaluations" ON evaluations 
FOR SELECT TO anon USING (true);

CREATE POLICY "Allow anonymous insert evaluations" ON evaluations 
FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow anonymous update evaluations" ON evaluations 
FOR UPDATE TO anon USING (true);

-- Function to update average score automatically
CREATE OR REPLACE FUNCTION update_evaluation_average()
RETURNS TRIGGER AS $$
BEGIN
    NEW.average_score := (
        NEW.conhecimento_tecnico + NEW.capacidade_analitica + NEW.introducao_novas_praticas + 
        NEW.organizacao + NEW.comunicacao + NEW.geracao_conhecimento + NEW.autodesenvolvimento +
        NEW.interacao + NEW.interlocucao + NEW.cooperacao + NEW.motivacao +
        NEW.orientacao_eficiencia + NEW.busca_orientacao + NEW.foco_superacao +
        NEW.interesse_instituicao + NEW.compromisso_valores + NEW.articulacao +
        NEW.equilibrio + NEW.relacionamento_interpessoal + NEW.iniciativa + NEW.automotivacao +
        NEW.empatia + NEW.discricao + NEW.disciplina + NEW.capacidade_concentracao
    ) / 24.0;
    
    NEW.updated_at := TIMEZONE('utc', NOW());
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update average score
CREATE TRIGGER trigger_update_evaluation_average
    BEFORE INSERT OR UPDATE ON evaluations
    FOR EACH ROW
    EXECUTE FUNCTION update_evaluation_average();