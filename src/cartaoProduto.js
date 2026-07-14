import { catalogo } from "./utilidades"
import { adicionarAoCarrinho } from "./menucarrinho"

export function renderizarCatalogo(){

    for(const catalogoProduto of catalogo){
               
        const cartaoProduto = `<div class = "border-solid w-48 m-2 flex flex-col p-2 justify-between shadow-xl shadow-slate-400 rounded-lg group ${catalogoProduto.feminino ? 'feminino' : 'masculino'} " 
        id="card-produto-${catalogoProduto.id}">
        <img class="group-hover:scale-110 duration-300 my-3 rounded-lg" src="./assets/img/${catalogoProduto.imagem}" 
        alt="Produto 1 da Magazine Hashtag.">
        <p class="text-sm">${catalogoProduto.marca}</p>
        <p class="text-sm">${catalogoProduto.nome}</p>
        <p class="text-sm">$${catalogoProduto.preco}</p>
        <button id="adicionar-${catalogoProduto.id}" class="bg-slate-950 hover:bg-slate-700 text-slate-200">
        <i class="fa-solid fa-cart-plus"></i></button>
        </div>`
    
        document.getElementById("container-produto").innerHTML += cartaoProduto
    }
    for(const catalogoProduto of catalogo){
        document.getElementById(`adicionar-${catalogoProduto.id}`).addEventListener('click', () => adicionarAoCarrinho(catalogoProduto.id));
    }
}