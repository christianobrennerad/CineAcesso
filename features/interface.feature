# language: pt
Funcionalidade: Experiência acessível do visitante
  Cenário: Preferências persistem após recarregar
    Dado que o visitante abriu a sessão
    Quando abre as configurações de acessibilidade
    E seleciona texto de 200 por cento e paleta creme
    Então as preferências permanecem após recarregar

  Cenário: Navegação pelo teclado
    Dado que o visitante abriu a sessão
    Quando usa o atalho para o conteúdo principal
    Então o foco chega ao conteúdo principal

  Cenário: Audiodescrição oficial da Iris
    Dado que o visitante abriu a sessão
    Quando abre Iris e pergunta sobre sua aparência
    Então recebe a descrição oficial local

  Cenário: IA indisponível
    Dado que o visitante abriu a sessão
    Quando abre Iris com a IA desabilitada
    Então o modo local permanece disponível

  Cenário: Encerramento da sessão
    Dado que o visitante abriu a sessão
    Quando a organização encerra a mostra de teste
    Então o convite de avaliação fica disponível

  Cenário: Auditoria automática do visitante
    Dado que o visitante abriu a sessão
    Então não há violações detectadas de nível A e AA na página

  Cenário: Administração protegida
    Dado que um usuário não autenticado abriu a administração
    Então o formulário de login é exibido sem o painel administrativo
