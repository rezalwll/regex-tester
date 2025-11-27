import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RegexPlayground from "@/components/regex-playground";

describe("RegexPlayground component", () => {
  it("shows matches count for default pattern", async () => {
    render(<RegexPlayground />);
    await waitFor(() =>
      expect(
        screen.getByText(/تعداد تطابق‌ها:\s*\d+/, { exact: false }),
      ).toBeInTheDocument(),
    );
  });

  it("updates matches when pattern changes", async () => {
    render(<RegexPlayground />);
    const input = screen.getByPlaceholderText("الگوی خود را بنویسید");
    fireEvent.change(input, { target: { value: "test" } });

    await waitFor(() => {
      expect(screen.getByText(/تعداد تطابق‌ها: 1/)).toBeInTheDocument();
    });
  });

  it("applies presets and shows description", async () => {
    render(<RegexPlayground />);
    const presetButton = screen.getByText("ایمیل");
    fireEvent.click(presetButton);

    await waitFor(() => {
      expect(screen.getByText(/مثال فعال:/)).toBeInTheDocument();
    });
  });
});
