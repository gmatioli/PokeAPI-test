async function obterPokemonAtual() {
     try {
        const min = 1;
        const max = 1025;

        const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
        console.log(randomNum)
        
        const urlPokemonId = `https://pokeapi.co/api/v2/pokemon/${randomNum}`
        const resposta = await fetch(urlPokemonId);
        const dados = await resposta.json();

        let PokemonNome = dados.name
        let pokemonImage = dados.sprites.other['official-artwork'].front_default

        let novaImagem = document.createElement("img");
        novaImagem.src = pokemonImage;
        novaImagem.width = 500; 
        novaImagem.className = "imgPokemon";

        const galeria = document.getElementById("divGaleriaPokemon");
        galeria.appendChild(novaImagem);
        
        const divGaleriaPokemon = document.getElementById("divGaleriaPokemon");
        let inputPokemon = document.getElementById("inputPokemon")
        const btnConfirmar = document.getElementById("btnConfirmar");
        const btnDica = document.getElementById("btnDica");
        const btnPular = document.getElementById("btnPular");

        btnConfirmar.addEventListener("click", async (e) => {
            e.preventDefault;

            if (inputPokemon.value.toLowerCase() == PokemonNome) {
                divGaleriaPokemon.classList.remove('brightness-0');
                setTimeout(() => {
                    alert("Parabéns, voce acertou");
                    location.reload();
                    inputPokemon.value = ""
                }, 1000);
            }
        })

        btnDica.addEventListener("click", (e) => {
            e.preventDefault;
            divGaleriaPokemon.classList.remove('brightness-0');

        })
        
        btnPular.addEventListener("click", () => {
            alert("Que pena, Tente novamente");
            inputPokemon.value = ""
            location.reload();
        })
    } catch (erro) {
        console.error("Erro ao buscar o valor:", erro);
    }
}

obterPokemonAtual();
