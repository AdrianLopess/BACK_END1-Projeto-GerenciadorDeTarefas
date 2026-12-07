<?php
require_once "config.php";

header("Content-Type: application/json");
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$email = strtolower(trim($_POST['logEmail'] ?? ''));
$senha = $_POST['logSenha'] ?? '';


$usuarios = json_decode(file_get_contents(ARQUIVO_JSON),true);
if(!is_array($usuarios) || 
    !isset($usuarios['usuarios']) ||
    !is_array($usuarios['usuarios'])){
    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Formato de arquivo invalido"
    ]);
    exit;
}
$usuarios = $usuarios['usuarios'];

foreach($usuarios as $usuario){
    if($usuario['email'] === $email && 
    password_verify($senha, $usuario['senha'])){
        session_regenerate_id(true);

        $_SESSION['usuario_id'] = $usuario['id'];
        $_SESSION['usuario_nome'] = $usuario['nome'];

        http_response_code(200);
        echo json_encode([
            "sucesso" => true,
            "mensagem" => "Login realizado com sucesso!"
        ]);

        exit;
    }
}

http_response_code(401);

echo json_encode([
    "sucesso" => false,
    "mensagem" => "Email ou senha incorretos"
]);
