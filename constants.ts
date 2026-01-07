
import { FO, FOType, Classroom, Student, School, User, UserRole } from './types';

export const MOCK_SCHOOLS: School[] = [
  { id: 'SCH01', name: 'Escola Pedro Macedo', nre: 'Curitiba', city: 'Curitiba' },
  { id: 'SCH02', name: 'Colégio Estadual do Paraná', nre: 'Curitiba', city: 'Curitiba' },
  { id: 'SCH03', name: 'Colégio Fênix', nre: 'Londrina', city: 'Londrina' },
  { id: 'SCH04', name: 'Colégio Estadual Maringá', nre: 'Maringá', city: 'Maringá' },
  { id: 'SCH05', name: 'Colégio Cascavel', nre: 'Cascavel', city: 'Cascavel' },
];

export const MOCK_USERS: User[] = [
  { id: 'U01', name: 'Admin Geral', role: UserRole.ADMIN, cpf: '000.000.000-00', status: 'ATIVO', ordemServico: '001/2024', createdAt: '2024-01-15' },
  { id: 'U02', name: 'Sgt. Peixoto', role: UserRole.MEIV, schoolId: 'SCH01', cpf: '111.111.111-11', status: 'ATIVO', ordemServico: '102/2024', createdAt: '2024-02-10' },
  { id: 'U03', name: 'Diretora Maria', role: UserRole.DIRETIVA, schoolId: 'SCH01', cpf: '222.222.222-22', status: 'ATIVO', ordemServico: '055/2023', createdAt: '2023-05-20' },
  { id: 'U04', name: 'Cb. Silva', role: UserRole.MEIV, schoolId: 'SCH02', cpf: '333.333.333-33', status: 'ATIVO', ordemServico: '103/2024', createdAt: '2024-02-12' },
  { id: 'U05', name: 'Chefe NRE Curitiba', role: UserRole.NRE, nre: 'Curitiba', cpf: '444.444.444-44', status: 'ATIVO', ordemServico: '099/2024', createdAt: '2024-01-20' },
];

export const MOCK_FOS: FO[] = [
  // --- POSITIVE FOs (FO+) ---
  { 
    id: 1, code: 1,
    description: 'Participou ativamente durante a aula, esclarecendo suas dúvidas, contribuindo com os professores e colegas.', 
    type: FOType.POSITIVE, points: 0.25, classification: 'Bom' 
  },
  { 
    id: 2, code: 2,
    description: 'Apresentou-se de forma voluntária em situações solicitadas pelo professor e/ou ajudando-o voluntariamente na preparação da aula.', 
    type: FOType.POSITIVE, points: 0.25, classification: 'Bom' 
  },
  { 
    id: 3, code: 3,
    description: 'Apresentou-se como voluntário para participar de atividades cívicas e extra curriculares representando o colégio: Fanfarra, Banda de Música, Coral, Esportes, Desfiles e demais atividades extracurriculares.', 
    type: FOType.POSITIVE, points: 0.25, classification: 'Bom' 
  },
  { 
    id: 4, code: 4,
    description: 'Participou de forma exemplar nas dependências da Instituição de Ensino ou em atividades externas.', 
    type: FOType.POSITIVE, points: 0.25, classification: 'Bom' 
  },
  { 
    id: 5, code: 5,
    description: 'Colaborou com um colega que estava com dificuldade de aprendizado.', 
    type: FOType.POSITIVE, points: 0.25, classification: 'Bom' 
  },
  { 
    id: 6, code: 6,
    description: 'Entregou ao monitor ou ao professor objeto alheio encontrado perdido ou dinheiro que não lhe pertence encontrado no chão.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Bom' 
  },
  { 
    id: 7, code: 7,
    description: 'Demonstrou gentileza para com um colega com alguma necessidade ou ainda para com um professor, monitor ou agente.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 8, code: 8,
    description: 'Cumpriu ativamente com destaque em todas as atribuições, quando Chefe de Turma, Comandante de turma e ou Subchefe de Turma, conforme organização da instituição escolar.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 9, code: 9,
    description: 'Contribuiu espontaneamente para a limpeza e manutenção das dependências do colégio.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 10, code: 10,
    description: 'Apresentou-se como voluntário para participar de atividades de assistência social.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 11, code: 11,
    description: 'Compareceu à formatura inicial com o uniforme impecável e excelente apresentação pessoal.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 12, code: 12,
    description: 'Estudantes que se destacaram em Competições, Olímpicas, Projetos e Programas, em que evidenciou positivamente o CCM e ou a Educação do Estado.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 13, code: 13,
    description: 'Estudante que demonstra atitudes de respeito, cortesia e empatia junto a comunidade escolar elevando a Cidadania e Civismo, valorizando as regras de convivência.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 14, code: 14,
    description: 'Estudante que preza pelo exemplo de Postura, Disciplina e Respeito para com Professores, militares e amigos, com participação focada nas aulas e participação produtiva.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 15, code: 15,
    description: 'Estudantes que se destacaram em seus comportamentos e atitudes, também aquele que melhorou o comportamento, atitude e conduta.', 
    type: FOType.POSITIVE, points: 0.50, classification: 'Muito Bom' 
  },
  { 
    id: 16, code: 16,
    description: 'Estudante assíduo com 100% de frequência.', 
    type: FOType.POSITIVE, points: 1.00, classification: 'Muito Bom' 
  },
  { 
    id: 17, code: 17,
    description: 'Estudante que buscou superar dificuldades de aprendizagem participando de aulas de reforço e mais aprendizagem e com isso obteve melhoras em notas.', 
    type: FOType.POSITIVE, points: 1.00, classification: 'Muito Bom' 
  },
  { 
    id: 18, code: 18,
    description: 'Contribuiu com a equipe pedagógica e equipe militar, colaborando para a construção de um ambiente propício à aprendizagem.', 
    type: FOType.POSITIVE, points: 1.00, classification: 'Ótimo' 
  },
  { 
    id: 19, code: 19,
    description: 'Por ocasião da formatura inicial, destacou-se pela vibração no canto do Hino Nacional ou outro hino previsto para o dia.', 
    type: FOType.POSITIVE, points: 1.00, classification: 'Ótimo' 
  },
  { 
    id: 20, code: 20,
    description: 'Estudantes que obtiverem no trimestre média igual ou superior a 8,0 (oito vírgula zero), em todos os Componentes Curriculares.', 
    type: FOType.POSITIVE, points: 1.00, classification: 'Ótimo' 
  },

  // --- NEGATIVE FOs (FO-) ---
  // Using IDs starting at 101 to avoid conflict, but displaying 'code' 1-20
  { 
    id: 101, code: 1,
    description: 'Deixar de cumprir a escala de Chefe de Turma e/ou SubChefe de Turma, conforme organização da instituição escolar.', 
    type: FOType.NEGATIVE, points: -0.25, classification: 'Leve' 
  },
  { 
    id: 102, code: 2,
    description: 'Deixar de comparecer ou chegar atrasado às atividades programadas.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 103, code: 3,
    description: 'Deixar de seguir orientações e determinações do Chefe e do Subchefe de Turma.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 104, code: 4,
    description: 'Deixar de usar ou usar de maneira irregular peças de uniforme. Apresentar-se com uniforme diferente do que foi previamente estabelecido, demonstrando descuido com seu próprio uniforme ou dos colegas.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 105, code: 5,
    description: 'Portar-se de modo inconveniente nas atividades escolares, nas instruções ou em formaturas, perturbando o desenvolvimento dessas atividades, esquivando-se das obrigações e atividades escolares.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 106, code: 6,
    description: 'Deixar o material ou a dependência sob sua responsabilidade em desordem, mal organizada, com má apresentação, ou contribuir para que isso ocorra.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 107, code: 7,
    description: 'Utilizar bonés e capuz dentro de sala de aula e ou nas dependências do CCM.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 108, code: 8,
    description: 'Utilizar piercing e alargadores em independente do sexo e brincos em estudantes masculinos nas dependências da instituição escolar.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 109, code: 9,
    description: 'Utilizar sem devida autorização da equipe diretiva, telefones celulares e/ou aparelhos eletrônicos na Instituição de Ensino.', 
    type: FOType.NEGATIVE, points: -0.50, classification: 'Média' 
  },
  { 
    id: 110, code: 10,
    description: 'Deixar de zelar pelo nome do colégio e da rede pública de ensino do Estado do Paraná, envolvendo-se em brigas, tumultos, algazarras e brincadeiras agressivas quando uniformizado, em público e/ou fazendo uso do transporte escolar ou coletivo.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 111, code: 11,
    description: 'Portar-se de modo inconveniente nas atividades escolares, nas instruções ou em formaturas, perturbando o desenvolvimento dessas atividades.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 112, code: 12,
    description: 'Comportar-se de maneira inadequada, desrespeitando ou desafiando pessoas, descumprindo normas vigentes ou normas de boa educação, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 113, code: 13,
    description: 'Ter em seu poder, introduzir, ler ou distribuir, dentro do colégio, cartazes, jornais ou publicações que atentem contra a moral.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 114, code: 14,
    description: 'Entrar ou sair do colégio sem autorização, bem como entrar ou sair por locais e vias não permitidas, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 115, code: 15,
    description: 'Utilizar-se de processos fraudulentos na realização de provas e trabalhos escolares, bem como a adulteração de documentação, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 116, code: 16,
    description: 'Praticar gestos que intimidem e agridem pessoas tanto verbal quanto fisicamente (bullying), sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 117, code: 17,
    description: 'Fazer uso de tecnologias da informação e comunicação para dar apoio a comportamentos inadequados, atacar ou difamar estudantes, professores e outros, bem como envolver-se em atos inconvenientes e fazendo apologia a ilegalidades, usando dos mesmos meios envolvendo o nome do CCM (cyberbullying), sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 118, code: 18,
    description: 'Portar na instituição de ensino objetos alheios à prática educativa como bebidas alcoólicas/congêneres, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -1.00, classification: 'Grave' 
  },
  { 
    id: 119, code: 19,
    description: 'Portar objetos que ameacem a segurança individual e/ou da coletividade, como armas de fogo, armas brancas, munições, explosivos ou quaisquer objetos potencialmente perigosos que ameacem a integridade física ou moral de quem quer que seja, ou envolver-se em rixa, inclusive luta corporal, com outro estudante ou profissionais do colégio, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -2.00, classification: 'Gravíssima' 
  },
  { 
    id: 120, code: 20,
    description: 'Portar, usar e/ou distribuir drogas lícitas nas dependências do colégio, sem prejuízo de outros encaminhamentos cabíveis.', 
    type: FOType.NEGATIVE, points: -2.00, classification: 'Gravíssima' 
  },
];

export const MOCK_CLASSES: Classroom[] = [
  { id: '8A', schoolId: 'SCH01', name: '8º Ano - A', shift: 'Tarde', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '8B', schoolId: 'SCH01', name: '8º Ano - B', shift: 'Tarde', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '9A', schoolId: 'SCH01', name: '9º Ano - A', shift: 'Tarde', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '1A', schoolId: 'SCH01', name: '1º Ano - A', shift: 'Manhã', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '1B', schoolId: 'SCH01', name: '1º Ano - B', shift: 'Manhã', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '2A', schoolId: 'SCH01', name: '2º Ano - A', shift: 'Manhã', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  { id: '3A', schoolId: 'SCH01', name: '3º Ano - A', shift: 'Manhã', schoolName: 'Escola Pedro Macedo', nre: 'Curitiba' },
  // Adding a class for a different school to test filtering
  { id: 'CEP1A', schoolId: 'SCH02', name: '1º Ano - A', shift: 'Manhã', schoolName: 'Colégio Estadual do Paraná', nre: 'Curitiba' },
];

export const MOCK_STUDENTS: Student[] = [
  // 1A (Existing + New)
  { id: 'S001', name: 'Ana Braga', turmaId: '1A', credits: 5.0, history: [] },
  { id: 'S002', name: 'João Felipe', turmaId: '1A', credits: 5.0, history: [] },
  { id: 'S007', name: 'Rita Lee', turmaId: '1A', credits: 5.0, history: [] },
  { id: 'S008', name: 'Pedro Augusto', turmaId: '1A', credits: 5.0, history: [] },
  { id: 'S011', name: 'Carlos Eduardo', turmaId: '1A', credits: 5.0, history: [] },
  { id: 'S012', name: 'Beatriz Silva', turmaId: '1A', credits: 5.0, history: [] },
  
  // 1B (Existing + New)
  { id: 'S009', name: 'Gabrielle Vieira', turmaId: '1B', credits: 5.0, history: [] },
  { id: 'S010', name: 'Tiago Henrique', turmaId: '1B', credits: 5.0, history: [] },
  { id: 'S013', name: 'Lucas Moura', turmaId: '1B', credits: 5.0, history: [] },
  { id: 'S014', name: 'Mariana Costa', turmaId: '1B', credits: 5.0, history: [] },

  // 2A (Existing + New)
  { id: 'S003', name: 'Fernanda Santos', turmaId: '2A', credits: 5.0, history: [] },
  { id: 'S004', name: 'Julio Cesar', turmaId: '2A', credits: 5.0, history: [] },
  { id: 'S015', name: 'Roberto Firmino', turmaId: '2A', credits: 5.0, history: [] },
  
  // 3A (Existing + New)
  { id: 'S005', name: 'Arsène Lupin', turmaId: '3A', credits: 5.0, history: [] },
  { id: 'S006', name: 'Alexandre O Grande', turmaId: '3A', credits: 5.0, history: [] },

  // 8A (New)
  { id: 'S016', name: 'Davi Lucca', turmaId: '8A', credits: 5.0, history: [] },
  { id: 'S017', name: 'Enzo Gabriel', turmaId: '8A', credits: 5.0, history: [] },
  { id: 'S018', name: 'Valentina Rocha', turmaId: '8A', credits: 5.0, history: [] },
  { id: 'S019', name: 'Helena Souza', turmaId: '8A', credits: 5.0, history: [] },
  { id: 'S020', name: 'Miguel Oliveira', turmaId: '8A', credits: 5.0, history: [] },

  // 8B (New)
  { id: 'S021', name: 'Arthur Pendragon', turmaId: '8B', credits: 5.0, history: [] },
  { id: 'S022', name: 'Merlin o Mago', turmaId: '8B', credits: 5.0, history: [] },
  { id: 'S023', name: 'Lancelot du Lac', turmaId: '8B', credits: 5.0, history: [] },

  // 9A (New)
  { id: 'S024', name: 'Harry Potter', turmaId: '9A', credits: 5.0, history: [] },
  { id: 'S025', name: 'Hermione Granger', turmaId: '9A', credits: 5.0, history: [] },
  { id: 'S026', name: 'Ron Weasley', turmaId: '9A', credits: 5.0, history: [] },
  { id: 'S027', name: 'Draco Malfoy', turmaId: '9A', credits: 5.0, history: [] },

  // CEP 1A
  { id: 'S028', name: 'Aluno CEP 1', turmaId: 'CEP1A', credits: 5.0, history: [] },
];
