# @lotexiu/svelte

Adaptador de Svelte 5 para [`@lotexiu/typescript`](../typescript): os signals da lib viram valores reativos do Svelte e os controles headless ganham **anexos** (`{@attach ...}`) que aplicam as partes, o portal, o foco preso, o clique fora, os flutuantes, o arrastar e as janelas. O núcleo continua sem conhecer framework; a parte de DOM vem de [`@lotexiu/dom`](../dom).

```svelte
<script lang="ts">
  import { Slider } from '@lotexiu/typescript'
  import { fromReactive, part } from '@lotexiu/svelte'

  const volume = new Slider({ min: 0, max: 100, value: 40 })
  const value = fromReactive(volume.value)
</script>

<div {@attach part(volume, 'root')}>
  <div {@attach part(volume, 'thumb')} onkeydown={volume.keydown}></div>
</div>
<span>{value.current}</span>
```

| API | Para quê |
|---|---|
| `fromReactive(source)` | `{ current }` que segue um `signal`/`computed` da lib em templates, `$derived` e `$effect` |
| `track(() => ...)` | idem, para qualquer leitura de signals (`slider.ratio()`, `control.parts.root()`) |
| `part(controle, 'nome', chave?)` | aplica uma parte headless no elemento e a mantém sincronizada (`role`, `aria-*`, `data-state`…) |
| `portal(alvo?)` | move o elemento para o `<body>` (ou outro alvo) e o remove ao destruir |
| `focusTrap()` | prende o foco dentro do elemento e o devolve ao sair |
| `layer(controle, aberto)` | tira o overlay da pilha de camadas quando o elemento some |
| `outsidePointer(tratador, também?)` | chama o tratador ao clicar fora do elemento (e de `também`) |
| `floating(popover, âncora)` | mantém o flutuante posicionado junto à âncora |
| `drag(controle, opções?)`, `panZoom(visão)`, `windowFrame(janela)`, `virtualizer(linhas)` | gestos e rolagem virtual de `@lotexiu/dom` |

Quando a leitura do `track` também usa estado do Svelte (uma prop, `$state`, outro `$derived`), crie-o dentro de `$derived`: `const valor = $derived(track(() => control.value()))`. A função roda uma vez na criação, então o `$derived` depende desse estado e troca de inscrição quando ele muda (por exemplo, ao trocar a prop `control`, ou ao mudar a aba ativa que a função lê).

Estilize pelos atributos `data-*` das partes (`[data-state='on']`, `[data-highlighted]`), sem precisar trazer o estado para o template.

O pacote é TypeScript puro, sem runas nem arquivos `.svelte`, e exige Svelte 5.29 ou mais novo (anexos). A referência completa, gerada do código, fica em [`docs/api`](docs/api/README.md).
