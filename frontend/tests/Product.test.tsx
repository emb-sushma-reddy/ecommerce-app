import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import Product from "../components/Product";

describe("Product", () => {
  const product = { id: 1, name: "Wireless Headphones", price: 59.99 };

  it("renders the product name, price, and Add to Cart button", () => {
    render(<Product product={product} onAddToCart={jest.fn()} />);

    expect(screen.getByRole("heading", { name: "Wireless Headphones" })).toBeInTheDocument();
    expect(screen.getByText("$59.99")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeInTheDocument();
  });

  it("adds the displayed product to the cart when clicked", () => {
    const onAddToCart = jest.fn();
    render(<Product product={product} onAddToCart={onAddToCart} />);

    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));

    expect(onAddToCart).toHaveBeenCalledWith(product);
    expect(onAddToCart).toHaveBeenCalledTimes(1);
  });
});