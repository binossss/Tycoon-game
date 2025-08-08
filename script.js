let money = 0;
let incomePerSec = 0;
let shops = [
    { name: "Bakery", cost: 50, income: 1, count: 0 },
    { name: "Café", cost: 200, income: 5, count: 0 },
    { name: "Grocery Store", cost: 500, income: 15, count: 0 },
    { name: "Clothing Store", cost: 2000, income: 50, count: 0 },
    { name: "Restaurant", cost: 10000, income: 150, count: 0 },
    { name: "Supermarket", cost: 50000, income: 500, count: 0 },
    { name: "Mall", cost: 200000, income: 2000, count: 0 }
];

const moneyEl = document.getElementById('money');
const incomeEl = document.getElementById('income');
const shopList = document.getElementById('shop-list');

function updateDisplay() {
    moneyEl.textContent = `$${money.toLocaleString()}`;
    incomeEl.textContent = `Income/sec: $${incomePerSec.toLocaleString()}`;
    shopList.innerHTML = '';
    shops.forEach((shop, index) => {
        let shopDiv = document.createElement('div');
        shopDiv.className = 'shop';
        shopDiv.innerHTML = `<h3>${shop.name} (x${shop.count})</h3>
            <p>Cost: $${shop.cost.toLocaleString()}</p>
            <p>Income: $${shop.income}/sec</p>
            <button onclick="buyShop(${index})">Buy</button>`;
        shopList.appendChild(shopDiv);
    });
}

function buyShop(index) {
    let shop = shops[index];
    if (money >= shop.cost) {
        money -= shop.cost;
        shop.count++;
        incomePerSec += shop.income;
        shop.cost = Math.round(shop.cost * 1.2);
        updateDisplay();
    }
}

document.getElementById('tap-btn').addEventListener('click', () => {
    money += 1;
    updateDisplay();
});

setInterval(() => {
    money += incomePerSec;
    updateDisplay();
}, 1000);

updateDisplay();
