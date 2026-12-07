# Gerenciador de Tarefas

Aplicação web desenvolvida com **HTML, CSS, JavaScript e PHP**, com
armazenamento dos usuários e de suas tarefas em um arquivo JSON. O
sistema permite utilizar uma lista de tarefas localmente e, por meio de
cadastro e autenticação, manter tarefas associadas a cada usuário.

## Pré-requisitos

-   XAMPP ou WampServer instalado, com os serviços Apache e PHP
    disponíveis.
-   Navegador atualizado.
-   PHP 8.x recomendado.
-   Permissão de leitura e escrita para o PHP no arquivo JSON utilizado
    pelo sistema.
-   Não é necessário instalar MySQL, Composer ou frameworks.

> **Importante:** o projeto utiliza scripts PHP. Por isso, não basta
> abrir os arquivos HTML diretamente pelo navegador (`file://`). A
> aplicação deve ser acessada por um servidor local, como o Apache do
> XAMPP ou do WampServer.

## Como executar localmente

### XAMPP

1.  Localize a pasta de instalação do XAMPP.

2.  Copie a pasta completa do projeto para dentro de `htdocs`.
    Normalmente, o caminho é:

    ``` text
    C:\xampp\htdocs\
    ```

3.  Abra o painel de controle do XAMPP.

4.  Inicie o serviço **Apache**.

5.  No navegador, acesse:

    ``` text
    http://localhost/BACK_END1-Projeto-GerenciadorDeTarefas/
    ```

### WampServer

1.  Localize a pasta de instalação do WampServer.

2.  Copie a pasta completa do projeto para dentro de `www`. Normalmente,
    o caminho é:

    ``` text
    C:\wamp64\www\
    ```

    Em algumas instalações, a pasta do WampServer pode estar em outro
    local ou ter outro nome.

3.  Inicie o WampServer e aguarde o ícone indicar que os serviços estão
    funcionando.

4.  No navegador, acesse:

    ``` text
    http://localhost/BACK_END1-Projeto-GerenciadorDeTarefas/
    ```

Se a página inicial não abrir nesse endereço, verifique se o arquivo
`index.html` está na raiz da pasta do projeto. Caso esteja em uma
subpasta, ajuste o endereço para apontar para ela.

## Funcionalidades

### 1. Gerenciamento de tarefas sem autenticação

Na página inicial, é possível utilizar a lista de tarefas do navegador.
As tarefas dessa modalidade são armazenadas no `localStorage` do
navegador.

-   **Adicionar tarefa:** preencher os campos do formulário e enviar.
-   **Visualizar tarefas:** consultar as tarefas cadastradas na lista.
-   **Concluir tarefa:** alterar a situação de uma tarefa para
    concluída.
-   **Excluir tarefa:** remover uma tarefa da lista.

Esses dados ficam associados ao navegador utilizado. Portanto, não são
automaticamente compartilhados com outros navegadores ou computadores.

### 2. Cadastro de usuário

Na página de autenticação, o visitante pode criar uma conta informando
os dados solicitados pelo formulário.

-   O e-mail deve ser único entre os usuários cadastrados.
-   A senha é armazenada no arquivo JSON em formato de hash, e não como
    texto puro.
-   Após o cadastro bem-sucedido, o sistema informa o resultado da
    operação.

### 3. Login e sessão

Um usuário cadastrado pode entrar no sistema utilizando seu e-mail e sua
senha.

-   O PHP verifica as credenciais.
-   Quando a autenticação é válida, uma sessão é iniciada.
-   A área de usuário autenticado fica disponível enquanto a sessão
    estiver ativa.
-   O sistema utiliza a sessão para identificar a quem pertencem as
    tarefas consultadas ou modificadas.

### 4. Gerenciamento de tarefas autenticado

Na área do usuário autenticado, as tarefas são armazenadas no arquivo
JSON e vinculadas à conta correspondente.

-   **Adicionar:** cadastrar uma tarefa informando nome, descrição,
    prioridade e prazo.
-   **Listar:** consultar as tarefas pertencentes ao usuário
    autenticado.
-   **Concluir:** alterar a situação de uma tarefa pendente para
    concluída.
-   **Excluir:** remover uma tarefa.
-   **Isolamento entre usuários:** cada usuário consulta e modifica
    somente as próprias tarefas.

### 5. Tema claro e escuro

O sistema permite alternar entre os temas claro e escuro.

-   A escolha manual é armazenada em um cookie do navegador.
-   A preferência é mantida entre as páginas do sistema.
-   Quando ainda não existe uma escolha salva, o sistema utiliza a
    preferência de aparência configurada no sistema operacional ou
    navegador.

### 6. Encerrar sessão

A opção **Encerrar Sessão** realiza o logout do usuário. Depois disso,
as páginas e operações que exigem autenticação não devem continuar
disponíveis sem um novo login.

## Como testar as funcionalidades

Recomenda-se executar os testes na ordem abaixo.

### Teste 1 --- Página inicial e tarefas locais

1.  Acesse a página inicial pelo endereço
    `http://localhost/BACK_END1-Projeto-GerenciadorDeTarefas/`.
2.  Cadastre uma tarefa preenchendo os campos solicitados.
3.  Verifique se ela aparece na lista.
4.  Cadastre mais uma tarefa.
5.  Marque uma delas como concluída.
6.  Exclua a outra.
7.  Atualize a página e verifique se a lista continua conforme o estado
    salvo no `localStorage`.

### Teste 2 --- Cadastro de usuário

1.  Acesse a página de autenticação.
2.  Preencha os campos do formulário de cadastro.
3.  Utilize um e-mail que ainda não esteja cadastrado.
4.  Envie o formulário e verifique a mensagem de retorno.
5.  Tente cadastrar novamente utilizando o mesmo e-mail.
6.  Verifique se o sistema impede o cadastro duplicado.

### Teste 3 --- Login

1.  Utilize o e-mail e a senha cadastrados no teste anterior.
2.  Verifique se o acesso à área autenticada é permitido.
3.  Confira se o nome do usuário aparece na página.
4.  Teste também uma senha incorreta e um e-mail não cadastrado. O
    acesso não deve ser concedido.

### Teste 4 --- Tarefas do usuário autenticado

1.  Já autenticado, cadastre uma tarefa preenchendo nome, descrição,
    prioridade e prazo.
2.  Verifique se a tarefa aparece na lista.
3.  Cadastre outra tarefa.
4.  Conclua uma das tarefas.
5.  Exclua a outra.
6.  Atualize a página e confira se as alterações continuam salvas.

### Teste 5 --- Separação das tarefas entre usuários

1.  Cadastre um segundo usuário com outro e-mail.
2.  Encerre a sessão do primeiro usuário.
3.  Entre com a conta do segundo usuário.
4.  Verifique se as tarefas do primeiro usuário não aparecem.
5.  Cadastre uma tarefa na segunda conta.
6.  Encerre a sessão e entre novamente com o primeiro usuário.
7.  Confira se cada conta continua apresentando somente as próprias
    tarefas.

### Teste 6 --- Tema claro e escuro

1.  Utilize o botão de alteração de tema.
2.  Verifique se a aparência da página muda.
3.  Navegue para outra página do sistema.
4.  Confira se a preferência escolhida foi mantida.
5.  Atualize a página e verifique novamente.

### Teste 7 --- Logout e proteção da área autenticada

1.  Clique em **Encerrar Sessão**.
2.  Verifique se o sistema retorna à página inicial ou à página definida
    para usuários não autenticados.
3.  Tente abrir diretamente o endereço da página autenticada.
4.  Verifique se o acesso é bloqueado ou redirecionado para a
    autenticação.

## Organização dos arquivos

A estrutura abaixo representa a organização utilizada pelo projeto. Os
nomes podem ser ajustados caso a versão entregue tenha alguma diferença.

  -----------------------------------------------------------------------
  Pasta ou arquivo                    Responsabilidade
  ----------------------------------- -----------------------------------
  `index.html`                        Página inicial do sistema e acesso
                                      ao gerenciamento local de tarefas

  `html/`                             Páginas de cadastro/login e área do
                                      usuário autenticado

  `css/`                              Folhas de estilo das páginas,
                                      incluindo os temas claro e escuro

  `script/`                           Código JavaScript responsável pela
                                      interface, formulários e
                                      requisições ao PHP

  `php/`                              Scripts PHP de cadastro, login,
                                      logout e operações com tarefas

  `php/config.php`                    Configurações utilizadas pelos
                                      scripts PHP, incluindo a
                                      localização do arquivo JSON

  `images/`                           Imagens utilizadas pela interface,
                                      como o logotipo

  Arquivo JSON configurado em         Persistência dos usuários e das
  `config.php`                        tarefas de cada usuário
  -----------------------------------------------------------------------

Os scripts PHP responsáveis pelas operações com tarefas incluem a
inclusão, consulta, conclusão e exclusão. A localização exata do arquivo
JSON deve ser conferida na constante `ARQUIVO_JSON`, definida em
`php/config.php`.

## Persistência e solução de problemas

-   **Página não encontrada:** confirme se a pasta do projeto está
    dentro de `htdocs` (XAMPP) ou `www` (WampServer), se o Apache está
    iniciado e se o endereço contém o nome correto da pasta.
-   **Código PHP aparece como texto ou não é executado:** acesse o
    projeto por `http://localhost/` e confirme que o Apache e o PHP
    estão funcionando.
-   **Erro ao cadastrar ou alterar tarefas:** confira se o caminho
    definido em `ARQUIVO_JSON` está correto e se o PHP tem permissão
    para ler e escrever nesse arquivo.
-   **Erro de resposta JSON no navegador:** verifique se o PHP está
    emitindo avisos ou mensagens de erro antes da resposta JSON.
    Consulte os registros de erro do Apache/PHP.
-   **Dados não aparecem:** confirme se está utilizando a mesma pasta do
    projeto e o mesmo navegador. As tarefas locais ficam no
    `localStorage`; os dados dos usuários autenticados ficam no arquivo
    JSON configurado pelo PHP.
-   **Acesso à área autenticada é negado:** faça login novamente e
    confirme se os cookies/sessão do navegador estão habilitados.

## Observações

-   O sistema utiliza dois meios de persistência: `localStorage` para a
    lista local da página inicial e um arquivo JSON para usuários e
    tarefas associadas às contas.
-   O arquivo JSON deve ser preservado para manter os cadastros e as
    tarefas entre execuções.
-   Para testar a separação de dados, utilize contas com e-mails
    diferentes.
-   Este projeto foi desenvolvido como aplicação local para fins
    acadêmicos e de aprendizagem.
