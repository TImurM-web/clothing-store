import { create } from "zustand";


type CartItem = {
    productId: number;
    quantity: number;
};

type CartStore = {
    items: CartItem[];
    addCart: (productId: number) => void;
    removeFromCart: (productId: number) => void;
};

export const useCartStore = create<CartStore>((set) => ({
    items: [],

    addCart: (productId) => {
        set((state) => {
            const item = state.items.find(
                (val) => val.productId === productId
            );

            if (item) {
                return {
                    items: state.items.map((val) => {
                        if (val.productId === productId) {
                            return {
                                ...val,
                                quantity: val.quantity + 1,
                            };
                        }

                        return val;
                    }),
                };
            }

            return {
                items: [
                    ...state.items,
                    {
                        productId,
                        quantity: 1,
                    },
                ],
            };
        });
    },

    removeFromCart: (productId) => {
        set((state) => ({
            items: state.items.filter(
                (item) => item.productId !== productId
            ),
        }));
    },
}));