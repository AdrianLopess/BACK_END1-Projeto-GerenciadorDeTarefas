<?php
require_once "config.php";
header("Content-Type: application/json");
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (isset($_SESSION["usuario_id"])) {
    $id = $_SESSION["usuario_id"];
} else {
    http_response_code(401);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Usuario nao autenticado"
    ]);
    exit;
}
if (isset($_POST['id'])) {
    $idTarefa = $_POST['id'];
} else {
    http_response_code(400);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "dado invalido"
    ]);
    exit;
}
$fp = fopen(ARQUIVO_JSON, "c+");
if ($fp === false || !flock($fp, LOCK_EX)) {
    if ($fp !== false) {
        fclose($fp);
    }

    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Nao foi possivel abrir o arquivo"
    ]);
    exit;
}
$usuarios = json_decode(stream_get_contents($fp), true);
if (
    !is_array($usuarios) ||
    !isset($usuarios["usuarios"]) ||
    !is_array($usuarios["usuarios"])
) {
    flock($fp, LOCK_UN);
    fclose($fp);

    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Formato de arquivo invalido"
    ]);
    exit;
}
$usuarios = $usuarios['usuarios'];
$indiceUsuario = null;
$tarefaEncontrada = false;
foreach ($usuarios as $indice => $usuario) {
    if ($usuario['id'] == $id) {
        $indiceUsuario = $indice;
        break;
    }
}
if ($indiceUsuario === null) {
    flock($fp, LOCK_UN);
    fclose($fp);

    http_response_code(404);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Usuario nao encontrado"
    ]);
    exit;
}
if (
    !isset($usuarios[$indiceUsuario]['tarefas']) ||
    !is_array($usuarios[$indiceUsuario]['tarefas'])
) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Lista de tarefas invalida"
    ]);
    exit;
}
$tarefas = $usuarios[$indiceUsuario]["tarefas"];

foreach ($tarefas as $indice => $tarefa) {
    if ($tarefa['id'] == $idTarefa) {
        $tarefaEncontrada = true;
        unset($usuarios[$indiceUsuario]['tarefas'][$indice]);
        break;
    }
}
if (!$tarefaEncontrada) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(404);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Tarefa nao encontrada"
    ]);
    exit;
}
$usuarios[$indiceUsuario]['tarefas'] = array_values(
    $usuarios[$indiceUsuario]['tarefas']
);
$dados = [
    "usuarios" => $usuarios
];
$json = json_encode(
    $dados,
    JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
);
if ($json === false) {
    flock($fp, LOCK_UN);
    fclose($fp);

    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao converter os dados para JSON"
    ]);
    exit;
}
rewind($fp);
ftruncate($fp, 0);
$gravado = fwrite($fp, $json);
if ($gravado === false || $gravado !== strlen($json)) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(500);
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao salvar a tarefa"
    ]);
    exit;
}
flock($fp, LOCK_UN);
fclose($fp);

http_response_code(200);
echo json_encode([
    "sucesso" => true,
    "mensagem" => "Tarefa excluida"
]);
exit;

