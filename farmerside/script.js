 // Example functionality to simulate product upload and view

 const productForm = document.getElementById('product-upload');
 const productList = document.getElementById('product-list');

 productForm.addEventListener('submit', function (e) {
     e.preventDefault();

     const name = document.getElementById('product-name').value;
     const price = document.getElementById('product-price').value;

     const productItem = document.createElement('li');
     productItem.className = 'list-group-item';
     productList.appendChild(productItem);

     // Clear form
     productForm.reset();
 });