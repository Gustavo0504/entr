// playground.js
import { LinkedList } from "./linked-list/linked-list.js";

const list = new LinkedList();

console.log("Adicionando elementos: verde, azul, amarelo, branco");
list.add("verde");
list.add("azul");
list.add("amarelo");
list.add("branco");

console.log("Lista atual:");
list.print();

console.log("\nElemento no índice 2:", list.getAt(2));
console.log("Elemento no índice 10 (inexistente):", list.getAt(10));

console.log("\nTamanho da lista:", list.getSize());

list.add("verde");
console.log("\nPrimeiro índice de 'verde':", list.search("verde"));
console.log("Último índice de 'verde':", list.searchLast("verde"));

console.log(
  "\nRemovendo elemento no índice 1 (esperado: azul):",
  list.removeAt(1)
);
console.log("Lista após remoção:");
list.print();

console.log("\nRemovendo último elemento (pop):", list.pop());
console.log("Lista após pop:");
list.print();

console.log("\nLista como vetor:", list.toArray());
