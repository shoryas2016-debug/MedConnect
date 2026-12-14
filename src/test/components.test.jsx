import { useState } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../components/common/Button";
import { InputField } from "../components/common/InputField";
import { Modal } from "../components/common/Modal";
import { useDebounce } from "../hooks/useDebounce";

describe("Common UI Components & Hooks (Unit Tests)", () => {
  it("renders Button with children, handles click, and disables when loading", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    const { rerender } = render(
      <Button variant="primary" onClick={handleClick}>
        Book Now
      </Button>
    );

    const btn = screen.getByRole("button", { name: "Book Now" });
    expect(btn).toBeEnabled();
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button variant="primary" loading onClick={handleClick}>
        Book Now
      </Button>
    );

    const loadingBtn = screen.getByRole("button");
    expect(loadingBtn).toBeDisabled();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders InputField validation error only when touched is true", () => {
    const { rerender } = render(
      <InputField
        label="Patient Name"
        name="patientName"
        value=""
        onChange={() => {}}
        error="Patient name is required."
        touched={false}
        required
      />
    );

    expect(screen.getByLabelText(/Patient Name/i)).toBeInTheDocument();
    expect(screen.queryByText("Patient name is required.")).not.toBeInTheDocument();

    rerender(
      <InputField
        label="Patient Name"
        name="patientName"
        value=""
        onChange={() => {}}
        error="Patient name is required."
        touched={true}
        required
      />
    );

    expect(screen.getByText("Patient name is required.")).toBeInTheDocument();
  });

  it("opens Modal when isOpen is true and closes on Escape key or close button", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={onClose} title="Doctor Profile">
        <p>Consultation Details</p>
      </Modal>
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Doctor Profile")).toBeInTheDocument();
    expect(screen.getByText("Consultation Details")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Close modal" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  describe("useDebounce hook", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    function DebounceTestHarness() {
      const [text, setText] = useState("init");
      const debounced = useDebounce(text, 350);

      return (
        <div>
          <input
            aria-label="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <span data-testid="debounced-value">{debounced}</span>
        </div>
      );
    }

    it("delays updating debounced value until after delay elapses", () => {
      render(<DebounceTestHarness />);

      expect(screen.getByTestId("debounced-value")).toHaveTextContent("init");

      fireEvent.change(screen.getByLabelText("search"), {
        target: { value: "Cardiologist" }
      });

      // Should still hold previous value before 350ms
      expect(screen.getByTestId("debounced-value")).toHaveTextContent("init");

      act(() => {
        vi.advanceTimersByTime(350);
      });

      expect(screen.getByTestId("debounced-value")).toHaveTextContent("Cardiologist");
    });
  });
});
