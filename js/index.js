const itens = [
    {
        img:"./img/image.png",
        nomeProd: "Notebook dell",
        desc: "notebook com 16GB",
        preco: 1.200,
    },
    {
        img:"./img/image.png",
        nomeProd: "Notebook dell",
        desc: "notebook com 16GB",
        preco: 1.200,
    },
    {
        img:"./img/image.png",
        nomeProd: "Notebook dell",
        desc: "notebook com 16GB",
        preco: 1.200,
    },
    {
        img:"./img/image.png",
        nomeProd: "Notebook dell",
        desc: "notebook com 16GB",
        preco: 1.200,
    }
]

const ProdList = document.getElementById("ProdList");
ProdList.innerHTML = itens.map(index => `
     <div class="border border-gray-300 p-5 rounded-2xl shadow-md hover:shadow-xl transition">
   <img src="${index.img}" alt="Produto"
    class="w-full h-40 object-cover rounded-xl mb-4"
  >

  <h1 class="text-2xl font-semibold text-center mb-2">
    ${index.nomeProd}
  </h1>

  <p class="text-gray-600 text-base text-center mb-3">
  ${index.desc}  
  </p>

  <span class="block text-xl font-bold text-center text-green-600 mb-4">
    ${index.preco}
  </span>

  <button
    onclick="compra()"
    class="w-full bg-blue-600 text-white py-2 rounded-xl
           hover:bg-blue-700 transition duration-300"
  >
    Comprar
  </button>

</div>`).join("")
