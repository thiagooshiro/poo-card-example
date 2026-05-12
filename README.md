🃏 Cards com Herança e Polimorfismo em JavaScript
Este projeto demonstra, de forma visual e interativa, os principais pilares da Programação Orientada a Objetos (POO) usando classes JavaScript: encapsulamento, herança e polimorfismo.
🎯 Objetivo Didático
Mostrar como uma classe base (Card) pode ser estendida por classes filhas, cada uma sobrescrevendo apenas um método específico para alterar seu comportamento sem modificar a estrutura original.

🧠 Conceitos de POO aplicados
🔒 Encapsulamento

Atributos e métodos privados (convenção _): this._name, this._link, this._templateSelector.
Cada classe controla seus próprios dados e comportamentos, expondo apenas o necessário (getCardElement()).

🧬 Herança

Todas as classes filhas usam extends Card.
Chamam o construtor da classe mãe com super(name, link, templateSelector).
Reaproveitam o método getCardElement() e os demais métodos da classe base.

🎭 Polimorfismo

O mesmo método (_handleLikeButton, _handleDeleteButton ou _handleImagePopup) tem comportamentos diferentes dependendo da classe que o implementa.
Exemplo: Card alterna o coração (toggle), enquanto CardWithLikeCount acumula números a cada clique.


📦 Explicação das Classes
1. Card (classe base)

Like: alterna entre 🤍 e ❤️ (sem contador).
Delete: remove o card imediatamente.
Popup: abre a imagem com título exato.
Contador: permanece escondido (não faz sentido para a base).

2. CardWithLikeCount (herda e modifica o like)

Sobrescreve _handleLikeButton.
Comportamento: cada clique soma +1 ao contador numérico (acumulativo, sem desfazer).
Contador: fica visível (exibe o número atual de likes).
Objetivo: mostrar que um mesmo gesto (clicar no coração) pode ter comportamento totalmente diferente.

3. CardWithConfirmDelete (herda e modifica o delete)

Sobrescreve _handleDeleteButton.
Comportamento: antes de remover, abre um modal personalizado com "Sim" / "Cancelar".
Contador: fica oculto.
Objetivo: demonstrar que é possível substituir uma ação simples (remover diretamente) por uma confirmação assíncrona.

4. CardWithCustomPopup (herda e modifica o popup de imagem)

Sobrescreve _handleImagePopup.
Comportamento: quando clica na imagem, a legenda do popup exibe 📍 ${this._name} (adiciona um emoji).
Contador: oculto.
Objetivo: polimorfismo na exibição de conteúdo — mesma interação (clique na imagem), resultado visual diferente.

5. ExtendedCard (herda e estende a estrutura do card)

Sobrescreve getCardElement() (chama super.getCardElement() e adiciona novos elementos).
Comportamento: insere uma descrição e tags abaixo do título.
Contador: oculto.
Objetivo: demonstrar que a herança permite não apenas modificar métodos, mas também acrescentar novas propriedades e estruturas ao componente.


🧪 Como testar os comportamentos

Abra o index.html no navegador.
Primeira seção (Card base) → clique no coração: 🤍 vira ❤️ (e vice‑versa). Remover exclui sem perguntar.
Segunda seção (CardWithLikeCount) → cada clique no coração aumenta o número ao lado. Não é possível "descurtir".
Terceira seção (CardWithConfirmDelete) → ao clicar em "Remover", aparece um modal bonito. Se confirmar, o card some; se cancelar, permanece.
Quarta seção (CardWithCustomPopup) → clique na imagem. O popup exibirá o título com um 📍 na frente.
Quinta seção (ExtendedCard) → observe que cada card tem uma descrição abaixo do título e pequenas tags coloridas.


📁 Estrutura do Projeto
projeto/
├── card-classes.js   # Todas as classes e utilitários de modal (autocontido)
├── index.html        # Página com os estilos, template e renderização das seções
└── README.md         # Este arquivo

Nota: O arquivo card-classes.js não depende de nenhuma biblioteca externa; toda a lógica de modais (popup de imagem e confirmação personalizada) está embutida nele.


✅ Por que este exemplo é eficaz para ensinar POO?

Separação de responsabilidades – a classe base contém o comportamento padrão; as filhas alteram apenas o necessário.
Reúso de código – todos os cards compartilham a mesma estrutura HTML, clonagem do template e manipulação do DOM.
Clareza didática – cada classe filha resolve um único problema (contar likes, confirmar exclusão, customizar popup, adicionar informações).
Sem dependências externas – o código é puro JavaScript moderno, fácil de executar e modificar.


🚀 Possíveis exercícios para o aluno

Criar uma nova classe CardWithAnimation que adicione uma animação ao clicar no like.
Modificar CardWithLikeCount para que o contador possa também diminuir (toggle com número).
Adicionar um novo tipo de popup que mostre a data de criação do card.


📄 Licença
Este material é livre para uso educacional. Sinta‑se à vontade para adaptar e compartilhar.
Divirta‑se programando e explorando os pilares da Orientação a Objetos! 🧬