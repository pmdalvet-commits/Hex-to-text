// Função: Texto → Hex
function textoParaHex() {
    const texto = document.getElementById('entrada').value;
    // Converte cada caractere para bytes UTF-8 e transforma em hex
    const hex = Array.from(new TextEncoder().encode(texto))
                     .map(b => b.toString(16).padStart(2, '0'))
                     .join('');
    document.getElementById('saida').value = hex;
}

// Função: Hex → Texto
function hexParaTexto() {
    const hex = document.getElementById('entrada').value.replace(/\s+/g, '');
    try {
        // Quebra em bytes de 2 dígitos e converte para inteiro
        const bytes = new Uint8Array(hex.match(/.{1,2}/g).map(b => parseInt(b, 16)));
        // Decodifica UTF-8 para texto
        const texto = new TextDecoder().decode(bytes);
        document.getElementById('saida').value = texto;
    } catch(e) {
        document.getElementById('saida').value = "Hex inválido!";
    }
}

// Função: Copiar resultado
function copiarSaida() {
    const saida = document.getElementById('saida');
    saida.select();
    saida.setSelectionRange(0, 99999); // Para mobile
    document.execCommand("copy");
    alert("Saída copiada para a área de transferência!");
}

// Opcional: conversão instantânea ao digitar
document.getElementById('entrada').addEventListener('input', () => {
    const valor = document.getElementById('entrada').value.trim();
    // Se só contém caracteres hex, tenta converter; senão, converte para Hex
    if (/^[0-9a-fA-F\s]+$/.test(valor) && valor.length > 0) {
        hexParaTexto();
    } else {
        textoParaHex();
    }
});