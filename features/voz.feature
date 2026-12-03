# language: pt
Funcionalidade: Voz e áudio da Iris
  Cenário: Voz em português sem nome feminino reconhecido
    Dado um navegador com voz portuguesa de nome genérico
    Quando o visitante solicita o teste de voz da Iris
    Então a síntese é solicitada em português
  Cenário: Lista de vozes inicialmente vazia
    Dado um navegador com lista de vozes vazia
    Quando o visitante solicita o teste de voz da Iris
    Então a síntese tenta a voz padrão em português
  Cenário: Preferência por voz feminina
    Dado um navegador com voz portuguesa genérica e uma voz Maria
    Quando o visitante solicita o teste de voz da Iris
    Então a voz Maria é selecionada
  Cenário: Prioridade da audiodescrição
    Dado um navegador com voz portuguesa de nome genérico
    Quando o visitante abre Iris durante uma sessão simulada em reprodução
    Então a síntese não é solicitada
  Cenário: Leitor de tela ativo
    Dado um navegador com voz portuguesa de nome genérico
    Quando o visitante solicita voz com modo leitor de tela ativado
    Então a síntese não é solicitada
    E a Iris explica como reativar sua voz
