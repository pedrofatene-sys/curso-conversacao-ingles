// Lista de vídeos do YouTube (IDs extraídos das URLs)
const channels = [
    { id: 'f9tmKAvJAAQ', name: 'Aula Zero' },
    { id: '0HHnezXSKnI', name: 'M01 Aula 01 - Cumprimentos, apresentações e despedidas' },
    { id: 'Fx1H0rMv7Tc', name: 'M01 Aula 02 - Idade, Nacionalidade e Ocupação' },
    { id: 'Ld5fCpTBPaA', name: 'M01 Aula 03 - Aula Prática' },
    { id: 'DgYgwqkGWbM', name: 'M01 Aula 04 - A Estrutura Básica da Língua Inglesa' },
    { id: 'Yfysh7_TSLQ', name: 'M01 Aula 05 - Números em inglês de 0 à 100' },
    { id: 'vcGoFMhPf8s', name: 'M01 Aula 06 - Adjetivos' },
    { id: 'Jepam2PotJA', name: 'M01 Aula 07 - Hobbies e Favoritos' },
    { id: 'CPfBy3XS3rw', name: 'M01 Aula 08 - Outras Maneiras de dizer Eu gosto e Eu não gosto' },
    { id: 'vn6_8Qi6mrY', name: 'M01 Aula 09 - Small Talk' },
    { id: 'IawUWrFj2NU', name: 'M01 Aula 10 - Family Tree' },
    { id: 'E-9dr7XSFa0', name: 'M01 Aula 11 - Gramática Básica Parte 02' },
    { id: 'wtwVXnmm-SU', name: 'M01 Aula 12 - Os 25 verbos mais utilizados em inglês' },
    { id: 'DaOSZIaRX7Y', name: 'M02 Aula 01 - Falando da Família' },
    { id: 'kWJk63P_yZQ', name: 'M02 Aula 02 - Artigos Indefinidos A e An' },
    { id: 'O2_WVL3A5ss', name: 'M02 Aula 03 - Rotina Diária' },
    { id: 'avj_pHu-iC4', name: 'M02 Aula 04 - Pronomes Demonstrativos' },
    { id: 'eFpF6vaC4Lg', name: 'M02 Aula 05 - Preposições IN ON AT' },
    { id: 'BS1-b4ye7XM', name: 'M02 Aula 06 - As 25 Preposições Mais Usadas em Inglês' },
    { id: 'alfqsc1heU0', name: 'M02 Aula 07 - Com que frequência' },
    { id: '1fFaahobZz4', name: 'M02 Aula 08 - Como Dizer Datas' },
    { id: 'Y-M_0XQxNqs', name: 'M02 Aula 09 - O que você está fazendo?' },
    { id: 'Wmz0G34-XrU', name: 'M02 Aula 10 - Como Dizer As Horas' },
    { id: 'pamLZ5yBo38', name: 'M02 Aula 11 - Verbo Haver' },
    { id: 'idWXEhKaeDM', name: 'M02 Aula 12 - Os 25 Adjetivos Mais Usados em Inglês' },
    { id: 'FEKwE-Qv3vs', name: 'M03 Aula 01 - Eu posso!' },
    { id: 'u5dfaEGYFNU', name: 'M03 Aula 02 - Object Pronouns' },
    { id: 'A2ltxVTt848', name: 'M03 Aula 03 - Eu deveria' },
    { id: 'Y7gdrj-Ybic', name: 'M03 Aula 04 - Pronomes Reflexivos' },
    { id: '64cZmvI6Vgc', name: 'M03 Aula 05 - Eu devo' },
    { id: '9zNciQ1cEDw', name: 'M03 Aula 06 - Perguntas Confusas' },
    { id: 'NyB6UD2AONQ', name: 'M03 Aula 07 - Falando do Futuro com Will' },
    { id: 'hIpbIoHMDhw', name: 'M03 Aula 08 - Advérbios' },
    { id: 'UbdEe-ZxNYQ', name: 'M03 Aula 09 - Falando do Futuro com Going To' },
    { id: 'WngjcLm7-5w', name: 'M03 Aula 10 - Do or Make?' },
    { id: 'xqcp7yjjG_U', name: 'M03 Aula 11 - Expressando Possibilidades' },
    { id: 'aW02r1E_3LE', name: 'M03 Aula 12 - Como utilizar os textos com áudio e vídeos' },
    { id: 'l50m33RpkUE', name: 'M04 Aula 01 - Eu gostaria' },
    { id: 'emDuyhYqlXw', name: 'M04 Aula 02 - Comparativos' },
    { id: 'WdVqhS24iVQ', name: 'M04 Aula 03 - Eu quero que / Eu preciso que' },
    { id: 'HeGr10ZcxoQ', name: 'M04 Aula 04 - Superlativos' },
    { id: 'FvenFX_x-tE', name: 'M04 Aula 05 - Passado do Verbo To Be' },
    { id: 'jmURr5xmZj4', name: 'M04 Aula 06 - Comparativo de Igualdade' },
    { id: 'dw5bMTE8KLo', name: 'M04 Aula 07 - Passado Simples (Verbos Regulares e Irregulares)' },
    { id: 'pcumLY323g0', name: 'M04 Aula 08 - 25 Verbos Irregulares Mais Usados' },
    { id: '_5GZqUvGT4g', name: 'M04 Aula 09 - Eu podia/Eu poderia' },
    { id: '-_unckJkFIc', name: 'M04 Aula 10 - Possessive Pronouns' },
    { id: 'rj5baJSLzVY', name: 'M04 Aula 11 - Falando de Hábitos Passados' },
    { id: 'mC2yXY81mbw', name: 'M04 Aula 12 - Havia / Haverá / Haveria' },
    { id: 'NwfOgDuhLmE', name: 'M05 Aula 01 - Quanto tempo leva' },
    { id: 'EkQFgzgBIJM', name: 'M05 Aula 02 - Perguntas sem Auxiliares' },
    { id: 'H8zfpyT6-Fg', name: 'M05 Aula 03 - E se...' },
    { id: 'RUEtguBgQ5w', name: 'M05 Aula 04 - Frases Afirmativas com Auxiliares' },
    { id: '2dm7AWaqlv0', name: 'M05 Aula 05 - Eu iria se eu pudesse' },
    { id: '-XezYg-1jgE', name: 'M05 Aula 06 - Prefixes' },
    { id: 'DrYGemNVFE0', name: 'M05 Aula 07 - Eu estava estudando quando' },
    { id: 'wvonlpPjSjk', name: 'M05 Aula 08 - Suffixes' },
    { id: 'lv7V0Y4gBjA', name: 'M05 Aula 09 - Ofertas & Pedidos' },
    { id: 'HkSkVauaqsg', name: 'M05 Aula 10 - Perguntas Indiretas' },
    { id: '4-rfUL-_u7U', name: 'M05 Aula 11 - Ser Acostumado e Acostumar-se' },
    { id: '-G7fCbIAJiw', name: 'M05 Aula 12 - Quantificadores' },
    { id: 'jvzzJk-JYi0', name: 'M06 Aula 01 - Eu tenho estudado inglês' },
    { id: 'nxIyHmTR380', name: 'M06 Aula 02 - Verbos seguidos do Infinitivo ou do Gerúndio' },
    { id: 'kNfVkkFjLks', name: 'M06 Aula 03 - Eu já e eu nunca' },
    { id: 'R7LE9GpY0Xk', name: 'M06 Aula 04 - Verbos seguidos SOMENTE pelo Infinitivo' },
    { id: 'qhV0VSyLi-M', name: 'M06 Aula 05 - Eu tenho estado estudando' },
    { id: 'noeoRb1TmHo', name: 'M06 Aula 06 - Verbos seguidos SOMENTE pelo Gerúndio' },
    { id: 'P1SEKoLjDIE', name: 'M06 Aula 07 - Eu tinha estudado' },
    { id: '5oiNmAkmkak', name: 'M06 Aula 08 - Voz Passiva' },
    { id: 'zNnOZfTAS7E', name: 'M06 Aula 09 - Se eu tivesse sabido disso antes' },
    { id: 'rKHmZvjEHvc', name: 'M06 Aula 10 - Reported Speech' },
    { id: '4bL5nYlIWqc', name: 'M06 Aula 11 - Três Desejos' },
    { id: 'JrdKbC1zOhw', name: 'M06 Aula 12 - Tag Questions' }
];

// Estado atual
let currentChannel = 0;
let currentVolume = 100;
let isMuted = false;
let isPlaying = true;

// Elementos DOM
const iframe = document.getElementById('youtubePlayer');
const channelNumberDisplay = document.getElementById('channelNumber');
const channelListContainer = document.getElementById('channelListContainer');

// Botões de controle
const channelUpBtn = document.getElementById('channelUp');
const channelDownBtn = document.getElementById('channelDown');
const volumeUpBtn = document.getElementById('volumeUp');
const volumeDownBtn = document.getElementById('volumeDown');
const playPauseBtn = document.getElementById('playPause');
const stopBtn = document.getElementById('stop');
const muteBtn = document.getElementById('mute');

// Variável para player do YouTube API
let player;

// Carregar API do YouTube
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Callback quando a API do YouTube está pronta
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtubePlayer', {
        videoId: channels[currentChannel].id,
        playerVars: {
            'playsinline': 1,
            'enablejsapi': 1,
            'controls': 1,
            'modestbranding': 1,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Quando o player está pronto
function onPlayerReady(event) {
    updateChannelDisplay();
    createChannelList();
    player.setVolume(currentVolume);
}

// Quando o estado do player muda
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
    }
}

// Atualizar display do canal
function updateChannelDisplay() {
    const channelNum = (currentChannel + 1).toString().padStart(2, '0');
    channelNumberDisplay.textContent = channelNum;
    
    // Atualizar lista de canais
    updateChannelListActive();
}

// Criar lista de canais
function createChannelList() {
    channelListContainer.innerHTML = '';
    
    channels.forEach((channel, index) => {
        const channelItem = document.createElement('div');
        channelItem.className = 'channel-item';
        if (index === currentChannel) {
            channelItem.classList.add('active');
        }
        
        const channelNum = document.createElement('span');
        channelNum.className = 'channel-num';
        channelNum.textContent = `Aula ${(index + 1).toString().padStart(2, '0')}`;
        
        const channelName = document.createElement('span');
        channelName.textContent = channel.name;
        
        channelItem.appendChild(channelNum);
        channelItem.appendChild(channelName);
        
        channelItem.addEventListener('click', () => {
            changeChannel(index);
        });
        
        channelListContainer.appendChild(channelItem);
    });
}

// Atualizar item ativo na lista de canais
function updateChannelListActive() {
    const items = document.querySelectorAll('.channel-item');
    items.forEach((item, index) => {
        if (index === currentChannel) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Mudar canal
function changeChannel(newChannel) {
    if (newChannel >= 0 && newChannel < channels.length) {
        currentChannel = newChannel;
        if (player && player.loadVideoById) {
            player.loadVideoById(channels[currentChannel].id);
        }
        updateChannelDisplay();
        
        // Efeito visual de mudança de canal
        addChannelChangeEffect();
    }
}

// Efeito visual de mudança de canal
function addChannelChangeEffect() {
    const screenGlass = document.querySelector('.screen-glass');
    screenGlass.style.opacity = '0.3';
    setTimeout(() => {
        screenGlass.style.opacity = '1';
    }, 200);
}

// Canal anterior
function channelUp() {
    const newChannel = currentChannel - 1;
    if (newChannel < 0) {
        changeChannel(channels.length - 1);
    } else {
        changeChannel(newChannel);
    }
}

// Próximo canal
function channelDown() {
    const newChannel = currentChannel + 1;
    if (newChannel >= channels.length) {
        changeChannel(0);
    } else {
        changeChannel(newChannel);
    }
}

// Aumentar volume
function volumeUp() {
    if (currentVolume < 100) {
        currentVolume = Math.min(100, currentVolume + 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
            if (isMuted) {
                player.unMute();
                isMuted = false;
                updateMuteButton();
            }
        }
        showVolumeNotification(currentVolume);
    }
}

// Diminuir volume
function volumeDown() {
    if (currentVolume > 0) {
        currentVolume = Math.max(0, currentVolume - 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
        }
        showVolumeNotification(currentVolume);
    }
}

// Toggle Play/Pause
function togglePlayPause() {
    if (player && player.getPlayerState) {
        const state = player.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
            isPlaying = false;
        } else {
            player.playVideo();
            isPlaying = true;
        }
    }
}

// Parar vídeo
function stopVideo() {
    if (player && player.stopVideo) {
        player.stopVideo();
        isPlaying = false;
    }
}

// Toggle Mute
function toggleMute() {
    if (player) {
        if (isMuted) {
            player.unMute();
            isMuted = false;
        } else {
            player.mute();
            isMuted = true;
        }
        updateMuteButton();
    }
}

// Atualizar botão de mute
function updateMuteButton() {
    if (isMuted) {
        muteBtn.innerHTML = '🔇';
    } else {
        muteBtn.innerHTML = '🔊';
    }
}

// Mostrar notificação de volume
function showVolumeNotification(volume) {
    // Remove notificação existente
    const existingNotification = document.querySelector('.volume-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = 'volume-notification';
    notification.textContent = `Volume: ${volume}%`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00ff00;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 12px;
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
        border: 2px solid #00ff00;
        box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Event Listeners
channelUpBtn.addEventListener('click', channelUp);
channelDownBtn.addEventListener('click', channelDown);
volumeUpBtn.addEventListener('click', volumeUp);
volumeDownBtn.addEventListener('click', volumeDown);
playPauseBtn.addEventListener('click', togglePlayPause);
stopBtn.addEventListener('click', stopVideo);
muteBtn.addEventListener('click', toggleMute);

// Atalhos de teclado
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            channelUp();
            break;
        case 'ArrowDown':
            e.preventDefault();
            channelDown();
            break;
        case 'ArrowRight':
            e.preventDefault();
            volumeUp();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            volumeDown();
            break;
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'm':
        case 'M':
            e.preventDefault();
            toggleMute();
            break;
        case 's':
        case 'S':
            e.preventDefault();
            stopVideo();
            break;
    }
});

// Adicionar CSS para animação de notificação
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateY(-20px);
        }
        20% {
            opacity: 1;
            transform: translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Inicializar quando a página carregar
window.addEventListener('load', () => {
    loadYouTubeAPI();
});

// Tornar a função disponível globalmente para a API do YouTube
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
