function somar(event) {
    event.preventDefault()

    const número1 = document.querySelector("#número-1").valueAsNumber
    const número2 = document.querySelector("#número-2").valueAsNumber

    const soma = número1 + número2

    const paragrafoResultado = document.querySelector("#resultado")
    paragrafoResultado.innerHTML = `Soma: ${soma}`
}