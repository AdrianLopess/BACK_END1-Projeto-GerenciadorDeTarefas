<?php
require_once "config.php";

header("Content-Type: application/json");
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
session_unset();
session_destroy();

if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();

    setcookie(
        session_name(),
        "",
        [
            "expires" => time() - 3600,
            "path" => $params["path"],
            "domain" => $params["domain"],
            "secure" => $params["secure"],
            "httponly" => $params["httponly"],
            "samesite" => $params["samesite"]
        ]
    );
}
echo json_encode([
    "sucesso" => true,
    "mensagem" => "Sessao encerrada"
]);

exit;
