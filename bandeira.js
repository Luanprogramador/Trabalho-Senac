const canvas = document.getElementById('myCanvas');

if (canvas) {
    const ctx = canvas.getContext('2d');

    function drawJapaneseFlag() {
        const w = canvas.width;
        const h = canvas.height;

        // fundo branco
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // círculo vermelho
        const radius = Math.min(w, h) * 0.28;
        const centerX = w / 2;
        const centerY = h / 2;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#bc002d';
        ctx.fill();
    }

    drawJapaneseFlag();
}
