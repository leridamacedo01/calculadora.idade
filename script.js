       // 1 - CALCULADORA DE IDADE
       function CalcularAno() {
            let anoNascimento = parseInt (document.getElementById("anoNascimento").value);
            let anoAtual = parseFloat (document.getElementById("anoAtual").value);

            let anos = anoAtual - anoNascimento;
            let meses = anos * 12
            let semanas = meses * 4
            let dias = anos * 365
              
             document.getElementById("resultadoAno").innerText = `Sua idade em anos é: ${anos}. Sua idade em meses é: ${meses}. Sua idade em semanas é: ${semanas}. Sua idade em dias é: ${dias}.`;
        }