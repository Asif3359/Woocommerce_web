"use client";
import Link from "next/link";
import React from "react";
import { CartIcon } from "../Header";
import { useCart } from "../CartContext";

function CartHome() {
  const { getTotalItems } = useCart();
  return (
    <>
      <Link href="/cart" className="text-gray-700 hover:text-blue-600 relative">
        <div className="flex items-center space-x-1">
          <CartIcon />
          <span className="hidden sm:block">Cart</span>
          {getTotalItems() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {getTotalItems()}
            </span>
          )}
        </div>
      </Link>
    </>
  );
}

export default CartHome;
