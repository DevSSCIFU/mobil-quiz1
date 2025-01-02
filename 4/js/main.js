const element = document.getElementById("miElement");
const audio1 = document.getElementById('sound');


element.addEventListener('click', function(){
	audio1.play();

	audio1.onended = function() {
        window.location.href = '../index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});