# language: pt
Funcionalidade: Resiliência e acessibilidade do CineAcesso
  Cenário: Envio de áudio corrompido
    Dado um curta cadastrado
    Quando o organizador envia um arquivo MP3 inválido
    Então o servidor rejeita o arquivo com status 422
    E preserva a gravação anterior válida

  Cenário: Envio de dados inválidos
    Dado um cliente conectado
    Quando envia JSON malformado ou diferente de um objeto
    Então recebe status 400 sem derrubar o servidor

  Cenário: Fim da audiodescrição
    Dado um curta com faixa de 240 segundos
    Quando a posição atinge o fim da faixa
    Então a sessão informa reprodução encerrada

  Cenário: Perda de conexão do visitante
    Dado que a audiodescrição está tocando
    Quando o celular perde a conexão com o servidor
    Então a reprodução é pausada e o estado anterior invalidado
    E ao recuperar a conexão utiliza a posição atual da sessão

  Cenário: Bloqueio de reprodução automática
    Dado que o navegador exige interação do usuário
    Quando o áudio não pode iniciar
    Então é exibida orientação para ativação manual
    E a programação continua disponível

  Cenário: Leitura do site durante o filme
    Dado que a narração das informações está ativa
    Quando a audiodescrição começa
    Então a leitura do site é interrompida

  Cenário: Preferências de acessibilidade
    Dado que o visitante seleciona um tema e alto contraste
    Quando recarrega a página
    Então as preferências são restauradas se o armazenamento estiver disponível
    E a interface continua funcional se o armazenamento estiver bloqueado

  Cenário: Link inválido no QR Code
    Dado que o organizador solicita um QR Code
    Quando o endereço não tem servidor válido
    Então o sistema rejeita o endereço

  Cenário: Operador perde conexão
    Dado que a sessão está em reprodução
    Quando o servidor deixa de receber sinais do operador por mais de 4 segundos
    Então a sessão pausa na última posição extrapolada até 4 segundos

  Cenário: Alteração da programação
    Dado cinco curtas cadastrados
    Quando o organizador altera a ordem
    Então a programação dos visitantes reflete a nova ordem

  Cenário: Reinício da hospedagem gratuita
    Dado que áudios foram enviados ao armazenamento efêmero
    Quando a instância é recriada
    Então os arquivos podem ser perdidos
    E o operador precisa restaurar os arquivos de uma cópia externa
