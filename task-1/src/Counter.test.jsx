import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Counter from "./Counter";

//describe("Counter Component", () => {

  test("initial value 0 hoti hai", () => {
    render(<Counter />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("Increase button kaam karta hai", () => {
    render(<Counter />);
    
    fireEvent.click(screen.getByText("Increase"));
    
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  // test("Decrease button kaam karta hai", () => {
  //   render(<Counter />);
    
  //   fireEvent.click(screen.getByText("Decrease"));
    
  //   expect(screen.getByText("-1")).toBeInTheDocument();
  // });

  // test("Multiply by 2 kaam karta hai", () => {
  //   render(<Counter />);
    
  //   fireEvent.click(screen.getByText("Increase")); // 1
  //   fireEvent.click(screen.getByText("Multiply by 2")); // 2
    
  //   expect(screen.getByText("2")).toBeInTheDocument();
  // });

  // test("Reset button kaam karta hai", () => {
  //   render(<Counter />);
    
  //   fireEvent.click(screen.getByText("Increase")); // 1
  //   fireEvent.click(screen.getByText("Reset")); // 0
    
  //   expect(screen.getByText("0")).toBeInTheDocument();
  // });

//});