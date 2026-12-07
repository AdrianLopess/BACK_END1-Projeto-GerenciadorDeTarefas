<?php
require_once "config.php";

if(isset($_SESSION['usuario_nome']) 
    && isset($_SESSION['usuario_id'])){
    $nome = $_SESSION['usuario_nome'];
    $id = $_SESSION['usuario_id'];

    http_response_code(200);
    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Dados encontrados",
        "nome" => $nome
    ]);
    exit;
}
else{
    http_response_code(404);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Dados nao encontrados"
    ]);
    exit;
}


?>