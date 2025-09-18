// client.js
import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/",
  method: "GET",
};

const req = http.request(options, (res) => {
  console.log("Conectado ao servidor.");
  /* 4) Crie uma lista encadeada vazia aqui */
  const colorsList = new LinkedList();

  res.on("data", (chunk) => {
    const color = chunk.toString();
    /* 5) Utilize o método add para guardar cada chunk na lista encadeada */
    colorsList.add(color);
    console.log(`Dado recebido: ${color}`);
  });

  res.on("end", () => {
    console.log("\nTransmissão finalizada.");

    /* 10) Utilize o método getAt para mostrar o que existe nos índices 3 e 20 */
    console.log("\n--- Buscando por índice ---");
    console.log(`Elemento no índice 3: ${colorsList.getAt(3)}`);
    console.log(`Elemento no índice 20: ${colorsList.getAt(20)}`);

    /* 11) Utilize o método getSize para mostrar o tamanho da lista encadeada */
    console.log("\n--- Tamanho da lista ---");
    console.log(`Tamanho atual da lista: ${colorsList.getSize()}`);

    /* 12) Utilize o método search para mostrar o primeiro índice da cor "verde" */
    console.log('\n--- Buscando pelo primeiro índice de "verde" ---');
    console.log(
      `Primeiro índice da cor "verde": ${colorsList.search("verde")}`
    );

    /* 13) Utilize o método searchLast para mostrar o último índice da cor "verde" */
    console.log('\n--- Buscando pelo último índice de "verde" ---');
    console.log(
      `Último índice da cor "verde": ${colorsList.searchLast("verde")}`
    );

    /* 14) Utilize o método removeAt para remover o elemento de índice 2 */
    console.log("\n--- Removendo elemento no índice 2 ---");
    const removedAtIndex = colorsList.removeAt(2);
    console.log(`Elemento removido do índice 2: ${removedAtIndex}`);

    /* 15) Utilize o método pop para remove o último elemento mostre o que foi removido */
    console.log("\n--- Removendo o último elemento com pop ---");
    const poppedElement = colorsList.pop();
    console.log(`Último elemento removido: ${poppedElement}`);

    /* 16) Utilize o método toArray para mostrar a lista encadeada como um vetor */
    console.log("\n--- Lista final como Vetor (Array) ---");
    console.log(colorsList.toArray());
  });
});

req.on("error", (e) => {
  console.error(`Problema com a requisição: ${e.message}`);
});

req.end();
