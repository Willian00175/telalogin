function entrar(){
    const email =document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (email === "Jassinto_pinto_norego@gmail.com" && senha ==="1234"){
        document.getElementById('tela1').style.display = 'none';
        document.getElementById('tela2').style.display = 'block';
    }else{
        document.getElementById('erro').textContent = 'E-emal ou senha incorretos.'
    }
}