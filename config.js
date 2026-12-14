window.BARBEARIA_CONFIG={
  nome:'Barbearia Leandro David',
  cidade:'Laguna/SC',
  endereco:'Rua Coronel Fernandes Martins, 251, em frente à UDESC, Laguna - SC',
  whatsapp:'5548996684751',
  instagram:'',
  intervalo:30,
  horariosSemana:{
    0:null,
    1:{inicio:'13:30',fim:'21:00'},
    2:{inicio:'09:00',fim:'21:00'},
    3:{inicio:'09:00',fim:'21:00'},
    4:{inicio:'09:00',fim:'21:00'},
    5:{inicio:'09:00',fim:'21:00'},
    6:{inicio:'09:00',fim:'17:30'}
  },
  // Exceções de fim de ano aplicadas nos dois calendários.
  horariosEspeciaisFixos:{
    '2026-12-19':{inicio:'09:00',fim:'20:00'},
    '2026-12-21':{inicio:'09:00',fim:'21:00'},
    '2026-12-28':{inicio:'09:00',fim:'21:00'},
    // Datas com valor null ficam fechadas e prevalecem sobre o expediente semanal.
    '2027-01-01':null,
    '2027-01-02':null,
    '2027-01-03':null,
    '2027-01-04':null,
    '2027-01-05':null
  },
  bloqueiosPadrao:{
    1:[{inicio:'12:00',fim:'13:30',motivo:'Almoço'}],
    2:[{inicio:'12:00',fim:'13:30',motivo:'Almoço'}],
    3:[{inicio:'12:00',fim:'13:30',motivo:'Almoço'}],
    4:[{inicio:'12:00',fim:'13:30',motivo:'Almoço'}],
    5:[{inicio:'12:00',fim:'13:30',motivo:'Almoço'}],
    6:[]
  },
  supabaseUrl:'',
  supabasePublishableKey:'',
  servicosPadrao:[
    {id:'corte',nome:'Corte',duracao:30,valor:30},
    {id:'corte-navalhado',nome:'Corte navalhado',duracao:30,valor:35},
    {id:'barba',nome:'Barba',duracao:30,valor:20},
    {id:'cabelo-barba',nome:'Cabelo / barba',duracao:30,valor:40},
    {id:'sobrancelha',nome:'Sobrancelha',duracao:30,valor:10},
    {id:'combo',nome:'Cabelo / barba / sobrancelha',duracao:30,valor:50},
    {id:'pigmentacao-cabelo',nome:'Pigmentação cabelo',duracao:30,valor:20},
    {id:'pigmentacao-barba',nome:'Pigmentação barba',duracao:30,valor:15}
  ],
  planosMensais:[
    {id:'mensal-cabelo',nome:'Mensalista • Cabelo',valor:100},
    {id:'mensal-cabelo-barba',nome:'Mensalista • Cabelo e barba',valor:130},
    {id:'mensal-cabelo-barba-sobrancelha',nome:'Mensalista • Cabelo, barba e sobrancelha',valor:150}
  ],
  barbeirosPadrao:[
    {id:'leandro-david',nome:'Leandro David'}
  ]
};

// O firebase-app.js é o único responsável por disponibilidade,
// gravação transacional, remarcação e confirmação ao cliente.
