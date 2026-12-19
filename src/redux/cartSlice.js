import { createSlice } from "@reduxjs/toolkit";

function getCartKey(item) {
  if (!item || typeof item !== "object") return "";
  if (item.productKey !== undefined && item.productKey !== null && item.productKey !== "") {
    return String(item.productKey);
  }
  if (item.sourceCatalog && item.id !== undefined && item.id !== null) {
    return `${item.sourceCatalog}-${item.id}`;
  }
  if (item.id !== undefined && item.id !== null) {
    return String(item.id);
  }
  return "";
}

function loadSavedCart() {
  try {
    const raw = localStorage.getItem("cartItems");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed
          .filter((item) => item && typeof item === "object")
          .map((item) => ({
            ...item,
            productKey: getCartKey(item),
          }))
      : [];
  } catch (error) {
    console.error("Failed to load cart from localStorage:", error);
    return [];
  }
}

const initialState = {
  cartItems: loadSavedCart(),
};

const saveCart = (items) => {
  try {
    localStorage.setItem("cartItems", JSON.stringify(items));
  } catch (error) {
    console.error("Failed to save cart to localStorage:", error);
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const key = getCartKey(product);
      if (!key) return;

      const existing = state.cartItems.find((item) => getCartKey(item) === key);

      if (existing) {
        existing.qty += 1;
      } else {
        state.cartItems.push({
          productKey: key,
          id: product.id,
          sourceCatalog: product.sourceCatalog || "",
          name: product.name,
          image: product.image || product.img || "",
          price: product.price,
          qty: 1,
        });
      }

      saveCart(state.cartItems);
    },

    removeFromCart: (state, action) => {
      const payload = action.payload;
      const targetKey =
        payload && typeof payload === "object"
          ? getCartKey(payload)
          : String(payload ?? "");
      if (!targetKey) return;

      const item = state.cartItems.find((i) => getCartKey(i) === targetKey);

      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (i) => getCartKey(i) !== targetKey
          );
        }
      }

      saveCart(state.cartItems);
    },

    clearCart: (state) => {
      state.cartItems = [];
      try {
        localStorage.removeItem("cartItems");
      } catch (error) {
        console.error("Failed to clear cart from localStorage:", error);
      }
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
