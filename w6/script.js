// Xử lý tìm kiếm sản phẩm
document.getElementById('searchBtn').addEventListener('click', function() {
    var searchTerm = document.getElementById('searchInput').value.toLowerCase();
    var products = document.querySelectorAll('.product-item');
    
    products.forEach(function(product) {
        var productName = product.querySelector('h3').textContent.toLowerCase();
        if (productName.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});

// Xử lý hiển thị/ẩn form thêm sản phẩm
document.getElementById('addProductBtn').addEventListener('click', function() {
    var form = document.getElementById('addProductForm');
    form.style.display = (form.style.display === 'none' || form.style.display === '') ? 'block' : 'none';
});

// Thêm sản phẩm mới vào danh sách
document.getElementById('addProductForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    var name = document.getElementById('newName').value.trim();
    var price = document.getElementById('newPrice').value.trim();
    var desc = document.getElementById('newDesc').value.trim();
    
    if (name && price > 0 && desc) {
        var newProduct = document.createElement('article');
        newProduct.classList.add('product-item');
        newProduct.innerHTML = `
            <h3>${name}</h3>
            <p>${desc}</p>
            <p>Giá: ${price}₫</p>
        `;
        document.getElementById('product-list').appendChild(newProduct);
        document.getElementById('addProductForm').reset();
        document.getElementById('addProductForm').style.display = 'none';
    } else {
        alert('Vui lòng nhập đầy đủ thông tin hợp lệ.');
    }
});
