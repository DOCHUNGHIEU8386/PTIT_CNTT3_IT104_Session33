import type { Product } from "../../interface/interface";
import { data } from "../../components/ProductList";

// lấy giỏ hàng từ localStorage (nếu có)
const loadCart = (): Product[] => {
  try {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

const initialState: Product[] = loadCart();

interface Action {
  type: string;
  payload?: any;
}

export const reducerCart = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD": {
      const newState = [...state];
      const cartItem = newState.find((e) => e.id === action.payload.id);
      const product = data.find((e) => e.id === action.payload.id);

      if (!product) return state;

      // kiểm tra số lượng trong kho
      if (cartItem) {
        if (cartItem.quantity + action.payload.quantity > product.quantity) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }
        cartItem.quantity += action.payload.quantity;
      } else {
        if (action.payload.quantity > product.quantity) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }
        newState.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: action.payload.quantity,
        });
      }

      localStorage.setItem("cart", JSON.stringify(newState));
      return newState;
    }

    case "DELETE": {
      if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
        const newState = state.filter((item) => item.id !== action.payload);
        localStorage.setItem("cart", JSON.stringify(newState));
        alert("Delete cart successfully");
        return newState;
      }
      return state;
    }

    case "UPDATE": {
      const newState = state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );
      localStorage.setItem("cart", JSON.stringify(newState));
      return newState;
    }

    default:
      return state;
  }
};
