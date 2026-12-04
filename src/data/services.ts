export interface serviceCard {
  eyebrow: string,
  title: string,
  subtitle: string,
  price: "Sob consulta" | number,
  features: string[],
  main?: boolean,
}

export const serviceCards: serviceCard[] = [
  {
    eyebrow: "Conversão e resultados",
    title: "Landing pages",
    subtitle:
      "Páginas estratégicas para apresentar ofertas e transformar visitantes em clientes.",
    price: "Sob consulta",
    features: [
      "Design responsivo",
      "Formulários de contato",
      "Otimização para conversão",
    ],
  },
  {
    main: true,
    eyebrow: "Vendas e negócios",
    title: "Lojas virtuais",
    subtitle:
      "Plataformas de comércio eletrônico para vender produtos e gerenciar pedidos pela internet.",
    price: "Sob consulta",
    features: [
      "Catálogo de produtos",
      "Carrinho e checkout",
      "Integração com pagamentos",
    ],
  },
  {
    eyebrow: "Interatividade e produtividade",
    title: "Ferramentas on-line",
    subtitle:
      "Aplicações web que simplificam tarefas, automatizam processos e resolvem problemas.",
    price: "Sob consulta",
    features: [
      "Interfaces interativas",
      "Processamento de dados",
      "Funcionalidades personalizadas",
    ],
  },
];
