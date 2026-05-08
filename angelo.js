<div class="container">
  <div id="product-listing" class="grid"></div>
  
  <div class="cart-sidebar">
    <h2>Shopping Cart <span id="cart-badge">0</span></h2>
    <div id="cart-items"></div>
    <p id="empty-msg">Your cart is empty</p>
    <hr>
    <div class="totals">
      <p>Total: $<span id="cart-total">0.00</span></p>
      <button onclick="clearCart()">Clear Cart</button>
      <button onclick="checkout()">Checkout</button>
    </div>
  </div>
</div>