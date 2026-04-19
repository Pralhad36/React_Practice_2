const { screen } = require("@testing-library/jest-dom");
const { render, screen } = require("@testing-library/react");

it("shooul show heading in footer", () => {
  render(<Footer />);

  const heading = screen.getBy
});
