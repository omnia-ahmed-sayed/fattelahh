const productsDiv = document.getElementById("order-products");

cart.forEach((item, index) => {
  const div = document.createElement("div");
  div.innerHTML = `
    <select>
      <option>${item.name}</option>
    </select>

    <input type="number" value="1" min="1">

    <span onclick="removeItem(${index})">❌</span>
  `;
  productsDiv.appendChild(div);
});

function removeItem(index) {
  cart.splice(index, 1);
  location.reload();
}




document.getElementById("order-form").onsubmit = function(e){
  e.preventDefault();

  let message = "طلب جديد:\n";
  cart.forEach(p => {
    message += `${p.name} - ${p.price} جنيه\n`;
  });

  const phone = "201095014891"; // رقم التاجر
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
};
