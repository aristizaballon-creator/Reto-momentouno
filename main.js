const UsuarioPrincipal = 'Administrador';
const ContraseñaPrincipal = '12345';

function validarCredenciales() {
    let intentos = 0;
    while (intentos < 3) {
        const usuarioIngresado = prompt('Ingrese su nombre de usuario:');
        const contraseñaIngresada = prompt('Ingrese su contraseña:');
        
        if (usuarioIngresado === UsuarioPrincipal && contraseñaIngresada === ContraseñaPrincipal) {
            console.log('¡Bienvenido, ' + UsuarioPrincipal + '!');
            alert('¡Bienvenido, ' + UsuarioPrincipal + '!');
            return;
        } else {
            intentos++;
            console.log('Credenciales incorrectas. Intento ' + intentos + ' de 3.');
            alert('Credenciales incorrectas. Intento ' + intentos + ' de 3.');
        }
    }
    console.log('Ha excedido el número máximo de intentos.');
    alert('Ha excedido el número máximo de intentos.');
    if (intentos === 3) {
        console.log("Usuario bloqueado");
    }
}
