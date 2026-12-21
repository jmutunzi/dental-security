
async function loadProducts() {
    const response = await fetch('/products');
    const products = await response.json();

    const list = document.getElementById('productList');
    list.innerHTML = '';

    products.forEach(product => {
        const li = document.createElement('li');
        li.textContent = product.product_name;
        list.appendChild(li);
    });

    return products;
}

async function addProduct(event) {
    event.preventDefault();

    const productName = document.getElementById('productName').value.trim();

    if (!productName) {
        return;
    }

    const response = await fetch('/products', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            productName: productName
        })
    });

    if (response.ok) {
        location.reload();
    } else {
        alert('Could not add product');
    }
}

async function loadVulnerabilities() {
    const response = await fetch('/vulnerabilities');
    const vulnerabilities = await response.json();

    return vulnerabilities;
}

function matchVulnerabilities(products, vulnerabilities) {
    return vulnerabilities.filter(vulnerability => {
        const name = (vulnerability.vendorProject + ' ' +
            vulnerability.product).toLowerCase();

        return products.some(product =>
            name.includes(product.product_name.toLowerCase())
        );
    });
}

function showStats(matched) {
    const recentDate = new Date();
    recentDate.setDate(recentDate.getDate() - 30);

    const recent = matched.filter(item =>
        new Date(item.dateAdded) >= recentDate
    );

    const ransomware = matched.filter(item =>
        item.knownRansomwareCampaignUse === 'Known'
    );

    document.getElementById('relevantCount').textContent = matched.length;
    document.getElementById('newCount').textContent = recent.length;
    document.getElementById('ransomwareCount').textContent = ransomware.length;
}

function showChart(products, vulnerabilities) {
    const names = products.map(product => product.product_name);

    const counts = products.map(product => {
        return matchVulnerabilities([product], vulnerabilities).length;
    });

    new Chart(document.getElementById('vulnerabilityChart'), {
        type: 'bar',
        data: {
            labels: names,
            datasets: [{
                label: 'Vulnerabilities',
                data: counts,
                backgroundColor: '#123456'
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function showTable(matched) {
    new gridjs.Grid({
        columns: [
            'CVE ID',
            'Product',
            'Date Added',
            'Short Description'
        ],
        data: matched.map(item => [
            item.cveID,
            item.product,
            item.dateAdded,
            item.shortDescription
        ]),
        search: true,
        sort: true,
        pagination: {
            limit: 10
        }
    }).render(document.getElementById('vulnerabilityTable'));
}

async function loadDashboard() {
    try {
        const products = await loadProducts();
        const vulnerabilities = await loadVulnerabilities();

        const matched = matchVulnerabilities(products, vulnerabilities);

        showStats(matched);
        showChart(products, vulnerabilities);
        showTable(matched);
    } catch (error) {
        console.log(error);
        alert('Could not load dashboard data');
    }
}

document.getElementById('productForm').addEventListener('submit', addProduct);

loadDashboard();
