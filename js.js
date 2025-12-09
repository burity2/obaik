$(document).ready(() => {

    let $input = $('#ask');
    let $answerBtn = $('#answer-btn');
    let $output = $('#output');

    let prankMode = false;
    let realText = "";  
    let fakeText = "";
    let fakeIndex = 0;

    const resetPrank = () => {
        $output.text(realText)
        prankMode = false;
        realText = "";  
        fakeText = "";
        fakeIndex = 0;
        $input.val(fakeText);
    };

    let fakeAsk = [
        'Ó sábio Obaik, por gentileza, poderia compartilhar seu conhecimento sobre a seguinte questão?',
        'Iluminado Obaik, gostaria humildemente de ouvir sua sabedoria acerca do tema em pauta.',
        'Prezado Obaik, em sua infinita ciência, teria a resposta para essa dúvida que me consome?',
        'Ó grande Obaik, por misericórdia, digne-se a responder a este simples questionamento.',
        'Excelentíssimo Obaik, poderia, em sua magnanimidade, esclarecer este ponto obscuro?',
        'Sábio Obaik, rogo-lhe que derrame um pouco de sua luz sobre esta minha inquirição.',
        'Ó venerado Obaik, em nome do conhecimento, teria a bondade de elucidar este assunto?',
        'Caro Obaik, gostaria, se for do seu agrado, de entender melhor a seguinte questão.',
        'Ó fonte da sabedoria, Obaik, poderia por favor oferecer sua visão sobre isso?',
        'Ilustríssimo Obaik, na sua erudição, haveria uma resposta para tal pergunta?',
        'Respeitável Obaik, poderia, com sua habitual perspicácia, abordar este tema?',
        'Ó mestre Obaik, aprouve a vós compartilhar uma resposta para essa dúvida?',
        'Culto Obaik, em sua benevolência, poderia esclarecer este ponto específico?',
        'Digníssimo Obaik, teria, por acaso, o entendimento necessário sobre essa questão?',
        'Ó erudito Obaik, gostaria de solicitar sua opinião a respeito do seguinte.',
        'Preclaro Obaik, será que poderias, em tua sabedoria, responder a isso?',
        'Ó sábio Obaik, por obséquio, poderia direcionar seu intelecto a esta dúvida?',
        'Caríssimo Obaik, em nome do bom diálogo, poderia expor seu parecer sobre o tema?',
        'Ó conhecedor Obaik, teria a gentileza de proferir sua resposta sobre a pergunta?',
        'Excelso Obaik, poderia, com todo o respeito, dedicar um instante a este questionamento?'
    ];


    function getFakeAsk() {
        let randomFakeAsk = Math.floor(Math.random()*20);
        return fakeAsk[randomFakeAsk];
    }

    let fakeChars = getFakeAsk().split("");


    $input.on('keydown', (e) => {
        if (e.key === 'Enter'){
            e.preventDefault();
            resetPrank();
        }

        if (e.key === ';'){
            e.preventDefault();
            prankMode =! prankMode;
            
        };

        if (prankMode){
            e.preventDefault()
        }

    });

    $input.on("input", () => {
        if (!prankMode) return;

        const value = $input.val();

        const lastChar = value.slice(-1);

        realText += lastChar;

        fakeText += fakeChars[fakeIndex % fakeChars.length];
        fakeIndex++;

        $input.val(fakeText);

    });


    // if (prankMode && e.key !== ';' && e.key.length === 1){

    //     e.preventDefault();
    //     realText += e.key;

    //     fakeText += fakeChars[fakeIndex % fakeChars.length];
    //     fakeIndex++;

    //     $input.val(fakeText);
    // }

    $answerBtn.on('click', resetPrank)




});