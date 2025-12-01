function myfunction() {
    alert("KEEP GOING!!!!");
}
function findFactors() {
    const out = document.getElementById('factorOutput');
    const n = parseInt(document.getElementById('factorInput').value, 10);
    if (!Number.isInteger(n) || n < 1) {
        out.innerHTML = '<p>Please enter a positive integer (1 or greater).</p>';
        return;
    }

    const small = [];
    const large = [];
    const limit = Math.floor(Math.sqrt(n));

    for (let i = 1; i <= limit; i++) {
        if (n % i === 0) {
            small.push(i);
            const pair = n / i;
            if (pair !== i) large.push(pair);
        }
    }

    const factors = small.concat(large.reverse());
    const pairs = small.map(i => `${i} × ${n / i} = ${n}`).concat(
        large.reverse().map(i => `${n / i} × ${i} = ${n}`) // ensure readable pairs if needed
    );

    out.innerHTML = `
                    <p><strong>Factors of ${n}:</strong> ${factors.join(', ')}</p>
                    <div class="example">
                        ${factors.map(f => `<p>${f} × ${n / f} = ${n}</p>`).join('')}
                    </div>
                `;
}