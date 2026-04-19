import Footer from "../src/components/Footer";
import { sum } from "../src/components/sum";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

test("Function should calculate the sum of two numbers", () => {
  const result = sum(3, 4); //call the function
  expect(result).toBe(7); // assertion provided by jest.
});

it("should load footer conponent", () => {
  render(<Footer />);

  const heading = screen.getByText("Footer");

  
});
// it("Should find etxt in the document", () => {
//   render(<Header />);

//   const heading = screen.findByText("online status");

//   expect(heading).toBe();
// });
