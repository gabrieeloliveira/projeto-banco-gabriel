function carregar() {
    let res_hora = document.querySelector('div#res_hora')

    function atualizar_hora(){
        let agora = new Date()
        let h = String(agora.getHours()).padStart(2, '0')
        let m = String(agora.getMinutes()).padStart(2, '0')
        res_hora.innerHTML = `${h}h${m} bem-vindo`
    }
        

    atualizar_hora()
    setInterval(atualizar_hora, 5000)
}

function add() {

    let res_gasto = document.getElementById('res_gasto')
    let Vgasto = Number(document.querySelector('input#Vgasto').value)

    let valor = document.createElement('option')
    valor.text = `Valor gasto add ${Vgasto}$`
    res_gasto.appendChild(valor)


}