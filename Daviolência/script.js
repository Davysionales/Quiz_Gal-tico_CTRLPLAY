let questions = [
    ["Quantos planetas existem no sistema solar?", "7 Planetas", "8 Planetas", "9 planetas", "10 planetas",],
    ["A Lua é um exemplo de:", "Uma Estrela", "Um Satélite Artificial", "Um Planeta-anão", "Um Satélite Natural",],
    ["Qual é o planeta mais próximo do Sol?", "Mercúrio", "Vênus", "Netuno", "Saturno",],
    ["O que é um buraco negro?", "Um Planeta invisível", "Um Cometa gigantesco", "Uma estrela que explodiu e colapsou", "um ponto de luz no espaço",],
]



    let points = 0
    let counter = 0



function verificar() {
    let select = document.querySelector('input[name="Resposta"]:checked')
    let h1 = document.getElementsByTagName("h1")[0]
    let allLabel = document.getElementsByTagName("label")
    

    if (select.value === "true") {

        points++
    }

    counter++

    if (counter == 1) {
    h1.innerText = questions[0][0]  
    allLabel[0].innerHTML = `<input type="radio" id="rsp1" name="Resposta" value="false"> ${questions[0][1]}`
    allLabel[1].innerHTML = `<input type="radio" id="rsp2" name="Resposta" value="true"> ${questions[0][2]}`
    allLabel[2].innerHTML = `<input type="radio" id="rsp3" name="Resposta" value="false"> ${questions[0][3]}`
    allLabel[3].innerHTML = `<input type="radio" id="rsp4" name="Resposta" value="false"> ${questions[0][4]}`
    } else if (counter == 2) {
    h1.innerText = questions[1][0]  
    allLabel[0].innerHTML = `<input type="radio" id="rsp1" name="Resposta" value="false"> ${questions[1][1]}`
    allLabel[1].innerHTML = `<input type="radio" id="rsp2" name="Resposta" value="false"> ${questions[1][2]}`
    allLabel[2].innerHTML = `<input type="radio" id="rsp3" name="Resposta" value="false"> ${questions[1][3]}`
    allLabel[3].innerHTML = `<input type="radio" id="rsp4" name="Resposta" value="true"> ${questions[1][4]}`
    } else if (counter == 3) {
    h1.innerText = questions[2][0]  
    allLabel[0].innerHTML = `<input type="radio" id="rsp1" name="Resposta" value="true"> ${questions[2][1]}`
    allLabel[1].innerHTML = `<input type="radio" id="rsp2" name="Resposta" value="false"> ${questions[2][2]}`
    allLabel[2].innerHTML = `<input type="radio" id="rsp3" name="Resposta" value="false"> ${questions[2][3]}`
    allLabel[3].innerHTML = `<input type="radio" id="rsp4" name="Resposta" value="false"> ${questions[2][4]}`
    } else if (counter == 4) {
    h1.innerText = questions[3][0]  
    allLabel[0].innerHTML = `<input type="radio" id="rsp1" name="Resposta" value="false"> ${questions[3][1]}`
    allLabel[1].innerHTML = `<input type="radio" id="rsp2" name="Resposta" value="false"> ${questions[3][2]}`
    allLabel[2].innerHTML = `<input type="radio" id="rsp3" name="Resposta" value="true"> ${questions[3][3]}`
    allLabel[3].innerHTML = `<input type="radio" id="rsp4" name="Resposta" value="false"> ${questions[3][4]}`
    console.log(allLabel)

     console.log (points)
     if (counter == 4) {
        let fin = document.getElementsByClassName("finalizar")[0]
        let env = document.getElementsByClassName("enviar")[0]
        fin.style.display = "inline-block"
        env.style.display = "none"
    }
}}

function finalizar() {
    window.location.href = `pontos.html?pt=${points}`
}

function shuffle(array) {
  let currentIndex = array.length;


  while (currentIndex != 0) {


    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;


    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}


console.log(arr);