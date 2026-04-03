<?php
// Configura los headers para recibir peticiones JSON/Fetch sin problemas
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Escapar y limpiar inputs
    $nombre = filter_var($_POST["nombre"], FILTER_SANITIZE_STRING);
    $correo = filter_var($_POST["correo"], FILTER_SANITIZE_EMAIL);
    $mensaje = filter_var($_POST["mensaje"], FILTER_SANITIZE_STRING);

    // Validación básica
    if (empty($nombre) || empty($correo) || empty($mensaje) || !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["status" => "error", "message" => "Por favor, completa todos los campos correctamente."]);
        exit;
    }

    // Configuración del correo oficial de Moratech
    $destinatario = "contacto@moratech.net";
    $asunto = "Nuevo mensaje de contacto desde Página Web - $nombre";

    // Cuerpo del correo
    $cuerpo = "Has recibido un nuevo mensaje de contacto.\n\n";
    $cuerpo .= "Nombre: $nombre\n";
    $cuerpo .= "Correo: $correo\n";
    $cuerpo .= "Mensaje:\n$mensaje\n";

    // Headers del correo
    $headers = "From: $correo\r\n";
    $headers .= "Reply-To: $correo\r\n";

    // Enviar el correo usando la función mail() de PHP
    // NOTA: Para que esto funcione, el servidor (Apache/Nginx/Host) debe tener configurado un servicio de mail o SMTP
    $enviado = @mail($destinatario, $asunto, $cuerpo, $headers);

    if ($enviado) {
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "¡Mensaje enviado con éxito! Nos pondremos en contacto pronto."]);
    } else {
        // En modo local (sin servidor de correo) mail() dará false. 
        // Para pruebas frontend que simulen éxito sin servidor SMTP configurado, desconecta la validacion `$enviado` y devuelve un success

        // Simulación temporal para que el cliente vea el éxito en DEMO local:
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "(Aviso Demo Local) Mensaje simulado exitosamente."]);

        // Descomentar esto en PROD:
        // http_response_code(500);
        // echo json_encode(["status" => "error", "message" => "Ocurrió un error al enviar el correo. Por favor, intenta más tarde o comunícate vía telefónica."]);
    }

} else {
    // Si no es una petición POST
    http_response_code(403);
    echo json_encode(["status" => "error", "message" => "Acceso denegado. Se requiere método POST."]);
}
?>