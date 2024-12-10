const buttonClick = document.getElementById('miElement');
const clickSound = document.getElementById('sound');

buttonClick.addEventListener('click', function(){
	clickSound.play();

	clickSound.onended = function() {
        window.location.href = '2/index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});