import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Part {
  readonly id: 'contexto' | 'comandos' | 'memoria' | 'dados';
  readonly title: string;
  readonly description: string;
}

interface Command {
  readonly name: string;
  readonly example: string;
  readonly purpose: string;
  readonly steps: readonly string[];
}

interface Lesson {
  readonly mistake: string;
  readonly rule: string;
}

@Component({
  selector: 'app-assistente-de-ia-case',
  imports: [RouterLink],
  templateUrl: './assistente-de-ia.html',
})
export class AssistenteDeIaCase {
  protected readonly facts = [
    { label: $localize`Meu papel`, value: $localize`Concepção, regras, comandos e uso` },
    { label: $localize`Período`, value: $localize`Desde agosto de 2026` },
    { label: $localize`Situação`, value: $localize`Em uso no dia a dia` },
    { label: $localize`Ferramentas`, value: $localize`Claude Code, MCP, OpenPanel e Git` },
  ] as const;

  protected readonly parts: readonly Part[] = [
    {
      id: 'contexto',
      title: $localize`Conhece o produto`,
      description: $localize`O que é a Zapisp, quem usa, o vocabulário dos provedores e como o time trabalha. Ele lê antes de responder.`,
    },
    {
      id: 'comandos',
      title: $localize`Tem um comando para cada tarefa que se repete`,
      description: $localize`São 11. Cada um define os passos, o formato da entrega e o que não pode faltar.`,
    },
    {
      id: 'memoria',
      title: $localize`Lembra do que já foi decidido`,
      description: $localize`Decisões, descobertas e hipóteses derrubadas ficam registradas com o motivo e a data.`,
    },
    {
      id: 'dados',
      title: $localize`Consulta o dado antes de afirmar`,
      description: $localize`Ele acessa o OpenPanel por MCP e busca o uso real do produto. Se o dado não existe, é isso que ele responde.`,
    },
  ];

  /** Conteúdo dos desenhos: nomes reais dos arquivos, sem dado interno. */
  protected readonly contextFiles = [
    { name: 'personas.md', position: 'top-0 scale-90 opacity-60' },
    { name: 'glossario_isp.md', position: 'top-10 scale-95 opacity-80' },
    { name: 'product_overview.md', position: 'top-20' },
  ] as const;

  protected readonly memoryRows = [
    { date: '07/10', width: 'w-40' },
    { date: '09/11', width: 'w-28' },
    { date: '19/11', width: 'w-36' },
  ] as const;

  protected readonly commands: readonly Command[] = [
    {
      name: '/adocao',
      example: $localize`dashboard de NPS`,
      purpose: $localize`Descobre se uma tela está sendo usada.`,
      steps: [
        $localize`Confere se os eventos têm dado. Sem dado, o problema é de medição, não de adoção.`,
        $localize`Levanta quantos provedores poderiam usar a tela.`,
        $localize`Compara os últimos 30 dias com os 30 anteriores e aponta onde mais gente desiste.`,
        $localize`Termina com o que o dado não responde.`,
      ],
    },
    {
      name: '/sinal',
      example: $localize`detratores sem contato`,
      purpose: $localize`Transforma uma suspeita em algo que dá para investigar.`,
      steps: [
        $localize`Separa o que é fato, suposição e dúvida.`,
        $localize`Procura nos dados de uso a resposta para cada suposição.`,
        $localize`Escreve as perguntas para o CS, sempre sobre casos concretos.`,
        $localize`Recomenda investigar mais, avançar ou parar.`,
      ],
    },
    {
      name: '/nota',
      example: $localize`provedor não achou o relatório`,
      purpose: $localize`Guarda o que ouvi em uma reunião.`,
      steps: [
        $localize`Separa o que aconteceu do que alguém concluiu.`,
        $localize`Se o mesmo sinal já foi registrado, soma mais um caso.`,
        $localize`Marca de onde veio: dado de uso, provedor, CS ou opinião interna.`,
        $localize`Diz se aquilo muda alguma decisão.`,
      ],
    },
    {
      name: '/spec',
      example: $localize`busca no menu`,
      purpose: $localize`Escreve a primeira versão da especificação, para eu completar com o time.`,
      steps: [
        $localize`Avisa no topo quando o problema ainda não foi validado.`,
        $localize`Lista o que entra e o que fica de fora.`,
        $localize`Descreve os quatro estados da tela: carregando, vazio, erro e com dados.`,
        $localize`Inclui como a pessoa vai descobrir a função e o que vamos medir.`,
      ],
    },
  ];

  protected readonly otherCommands = [
    '/discovery',
    '/openpanel-plan',
    '/angular-spec',
    '/roteiro',
    '/pauta-cs',
    '/recrutar',
    '/daily',
  ] as const;

  protected readonly selected = signal(this.commands[0].name);
  protected readonly command = computed(
    () => this.commands.find((command) => command.name === this.selected()) ?? this.commands[0],
  );

  protected readonly lessons: readonly Lesson[] = [
    {
      mistake: $localize`Escreveu que o provedor "passa o dia" em uma tela, com base em número de sessões.`,
      rule: $localize`A frase só pode dizer o que o número sustenta.`,
    },
    {
      mistake: $localize`Disse que um teste não tinha respostas. Elas já tinham chegado.`,
      rule: $localize`A memória envelhece. Antes de citar um número, abrir a fonte e dizer a data.`,
    },
    {
      mistake: $localize`Deduziu pelas cores da tela como o CS avalia uma nota.`,
      rule: $localize`O que outra área faz só entra como fato se alguém de lá contou. Senão, é pergunta.`,
    },
  ];

  protected readonly division = [
    {
      title: $localize`Fica com ele`,
      steps: [
        $localize`Consultar os dados de uso`,
        $localize`Organizar o que ouvi nas reuniões`,
        $localize`Escrever a primeira versão`,
      ],
    },
    {
      title: $localize`Fica comigo`,
      steps: [
        $localize`Conversar com as pessoas`,
        $localize`Decidir com o time o que entra e o que sai`,
        $localize`Desenhar, programar e testar`,
      ],
    },
  ] as const;
}
