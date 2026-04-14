const perfumes = [
    { id: 1, nome: "Oud Royale", preco: 750, genero: "masculino", familia: "amadeirado", img: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=600", desc: "Notas profundas de Agarwood e Tabaco. Uma fragrância imponente para momentos únicos." },
    { id: 2, nome: "Amber Silk", preco: 380, genero: "feminino", familia: "doce", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600", desc: "Âmbar suave com toques de Baunilha. Elegância e doçura em um frasco real." },
    { id: 3, nome: "Sultan Musk", preco: 450, genero: "masculino", familia: "amadeirado", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600", desc: "Almíscar Branco com Sândalo Real. O cheiro da limpeza e do poder árabe." }
];

// Gerar mais perfumes automaticamente até 23
for(let i=4; i<=23; i++) {
    perfumes.push({
        id: i,
        nome: `Essência Al-Majed ${i}`,
        preco: i % 2 === 0 ? 320 : 590,
        genero: i % 2 === 0 ? "masculino" : "feminino",
        familia: i % 3 === 0 ? "doce" : "amadeirado",
        img: "https://images.unsplash.com/photo-1592914610354-fd35984456b0?w=600",
        desc: "Fragrância artesanal importada diretamente dos jardins de Dubai. Fixação de 12 horas."
    });
}

let cart = [];

function showSection(id) {
    document.querySelectorAll('.section-container').forEach(s => s.style.display = 'none');
    document.getElementById(id + '-section').style.display = 'block';
    window.scrollTo(0,0);
}

function renderGrid(list) {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${p.img}" onclick="showDetails(${p.id})" alt="${p.nome}">
            <h4 style="margin: 15px 0; font-family: 'Cinzel Decorative'">${p.nome}</h4>
            <p style="color:var(--gold); margin-bottom:15px; font-weight:bold;">R$ ${p.preco},00</p>
            <button class="btn-primary" style="padding:10px; font-size:0.7rem; width:100%" onclick="addToCart(${p.id})">ADICIONAR</button>
        </div>
    `).join('');
}

function showDetails(id) {
    const p = perfumes.find(i => i.id === id);
    const content = document.getElementById('detail-content');
    content.innerHTML = `
        <button class="close-overlay" onclick="closeDetails()">FECHAR ✥</button>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:40px;">
            <img src="${p.img}" style="width:100%; border: 1px solid #222">
            <div>
                <h2 style="font-family:'Playfair Display'; font-size:2.5rem; margin-bottom:15px;">${p.nome}</h2>
                <p style="margin:20px 0; color:#aaa; line-height:1.6;">${p.desc}</p>
                <div style="background:#111; padding:20px; border-left:3px solid var(--gold); margin-bottom:20px;">
                    <strong>AROMA:</strong> ${p.familia.toUpperCase()} | <strong>TIPO:</strong> ${p.genero.toUpperCase()}
                </div>
                <h3 style="margin-top:30px; font-size:2rem; color:var(--gold)">R$ ${p.preco},00</h3>
                <button class="btn-primary" style="width:100%; margin-top:20px" onclick="addToCart(${p.id})">ADICIONAR AO CARRINHO</button>
            </div>
        </div>
    `;
    document.getElementById('product-detail-view').style.display = 'block';
}

function closeDetails() { document.getElementById('product-detail-view').style.display = 'none'; }

function applyFilters() {
    const gender = document.getElementById('filter-gender').value;
    const scent = document.getElementById('filter-scent').value;
    const filtered = perfumes.filter(p => (gender === 'all' || p.genero === gender) && (scent === 'all' || p.familia === scent));
    renderGrid(filtered);
}

function addToCart(id) {
    const p = perfumes.find(i => i.id === id);
    cart.push(p);
    updateCart();
    closeDetails();
    alert(p.nome + " foi adicionado à sua seleção!");
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('cart-items').innerHTML = cart.map((p, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #222; padding-bottom:10px;">
            <div style="font-size:0.9rem;">
                <p style="font-weight:bold">${p.nome}</p>
                <p style="color:var(--gold)">R$ ${p.preco},00</p>
            </div>
            <button onclick="remove(${i})" style="color:red; background:none; border:none; cursor:pointer; font-weight:bold">REMOVER</button>
        </div>`).join('');
    const total = cart.reduce((s, p) => s + p.preco, 0);
    document.getElementById('total-price').innerText = `R$ ${total},00`;
}

function remove(i) { cart.splice(i, 1); updateCart(); }

function toggleCart() {
    const el = document.getElementById('cart-overlay');
    el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
    if(cart.length === 0) return alert("Seu carrinho está vazio!");
    const total = cart.reduce((s, p) => s + p.preco, 0);
    const msg = encodeURIComponent("Olá Al-Majed! Gostaria de encomendar: " + cart.map(p => p.nome).join(", ") + ". Total: R$ " + total + ",00");
    window.open("https://wa.me/5515996524225?text=" + msg);
}

window.onload = () => renderGrid(perfumes);