document.addEventListener('DOMContentLoaded', function(){
    const bntCuriosidade = document.getElementById('bnt-curiosidade');
    const curiosidadeTexto = document.getElementById('curiosidade-texto');

    if (bntCuriosidade && curiosidadeTexto){
        bntCuriosidade.addEventListener('click', function(){
            if (curiosidadeTexto.style.display === 'none'){
                curiosidadeTexto.style.display = 'block';
                bntCuriosidade.textContent = 'Esconder Curiosidade';
            } else{
                curiosidadeTexto.style.display = 'none';
                bntCuriosidade.textContent = 'Mostrar Curiosidade'
            }
        });
    }
});