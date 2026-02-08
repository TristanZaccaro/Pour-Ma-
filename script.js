let fontSize = 18;

const allMessages = [
    "T'es sur? ;(",
    "Vraiment??",
    "Patate!",
    "Dernière chance!",
    "Allez maintenant c'est la bonne",
    "Abadakor",
    "S'il te plait"
];

let availableMessages = [...allMessages];

function handleNoClick() {
    const yesButton = document.querySelector('.yes-button');
    const noButton = document.querySelector('.no-button');

    if (yesButton && noButton) {
        fontSize += 15;
        yesButton.style.fontSize = fontSize + 'px';
        
        const paddingVertical = fontSize / 2;
        const paddingHorizontal = fontSize;
        yesButton.style.padding = `${paddingVertical}px ${paddingHorizontal}px`;

        if (availableMessages.length === 0) {
            availableMessages = [...allMessages];
        }

        const randomIndex = Math.floor(Math.random() * availableMessages.length);
        const selectedMessage = availableMessages.splice(randomIndex, 1)[0];

        noButton.innerText = selectedMessage;
    }
}

function handleYesClick() {
    const container = document.querySelector('.container');
    
    if (container) {
        // IMPORTANT : Vérifie bien que ton fichier s'appelle exactement "Calin.gif"
        // Si c'est une image statique, ce sera peut-être "Calin.png" ou "Calin.jpg"
        container.innerHTML = `
            <h1 style="color: #ff4d6d; margin-bottom: 20px;">Yeeepeeeeeeeeee ! Je t'aime ! ❤️</h1>
            <img src="Calin.gif" 
                 alt="Câlin Milk et Mocha" 
                 style="width: 200px; border-radius: 15px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
            <p style="margin-top: 20px; font-size: 1.3rem; color: #ad1457; font-weight: bold;">On se voit le 12 :)! ✨</p>
        `;
    }
}