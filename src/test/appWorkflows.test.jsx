import { describe, it, expect } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

function renderApp(initialRoute = "/") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  );
}

describe("MedConnect Integration & UI Workflows", () => {
  it("filters doctors by speciality and opens doctor profile modal", async () => {
    const user = userEvent.setup();
    renderApp("/doctors");

    expect(screen.getByRole("heading", { name: "Meet Our Doctors" })).toBeInTheDocument();
    expect(screen.getByText("Showing 10 doctors")).toBeInTheDocument();

    // Filter by Cardiologist
    await user.selectOptions(screen.getByLabelText(/Speciality:/i), "Cardiologist");
    expect(screen.getByText("Showing 2 doctors")).toBeInTheDocument();
    expect(screen.getByText("Dr. Ananya Sharma")).toBeInTheDocument();
    expect(screen.getByText("Dr. Tanishq Kamboj")).toBeInTheDocument();

    // Open profile modal for the first displayed doctor
    const viewButtons = screen.getAllByRole("button", { name: "View Profile" });
    await user.click(viewButtons[0]);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/Doctor Profile:/i)).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Book Consultation Now" })).toBeInTheDocument();
  });

  it("validates appointment form, books an appointment, and displays/cancels it on Dashboard", async () => {
    const user = userEvent.setup();
    renderApp("/appointment");

    // Submitting empty form shows validation errors
    await user.click(screen.getByRole("button", { name: /Confirm & Book Appointment/i }));
    expect(screen.getByText("Patient name is required.")).toBeInTheDocument();
    expect(screen.getByText("Please select a doctor.")).toBeInTheDocument();
    expect(screen.getByText("Please select an appointment date.")).toBeInTheDocument();

    // Fill valid appointment details
    await user.type(screen.getByLabelText(/Patient Full Name/i), "Aarav Verma");
    await user.selectOptions(
      screen.getByLabelText(/Select Doctor & Speciality/i),
      "Dr. Ananya Sharma"
    );
    await user.type(screen.getByLabelText(/Appointment Date/i), "2027-01-20");

    await user.click(screen.getByRole("button", { name: /Confirm & Book Appointment/i }));

    // Wait for booking confirmation screen
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Appointment Confirmed!" })).toBeInTheDocument();
    });
    expect(screen.getByText("Aarav Verma")).toBeInTheDocument();

    // Navigate to Dashboard via confirmation action link
    await user.click(screen.getByRole("link", { name: /View in Dashboard/i }));

    expect(screen.getByRole("heading", { name: "Health Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("Aarav Verma")).toBeInTheDocument();

    // Cancel the newly booked appointment via confirmation modal
    const cancelButtons = screen.getAllByRole("button", { name: /Cancel \(Delete\)/i });
    await user.click(cancelButtons[0]);

    const confirmDialog = screen.getByRole("dialog");
    await user.click(
      within(confirmDialog).getByRole("button", { name: "Yes, Cancel Appointment" })
    );

    await waitFor(() => {
      expect(screen.queryByText("Aarav Verma")).not.toBeInTheDocument();
    });
  });
});
