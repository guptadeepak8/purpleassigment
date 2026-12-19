import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingsWorkspace } from "@/components/booking/BookingsWorkspace";
import { BookingProvider } from "@/context/BookingContext";

function renderBookings() {
  return render(
    <BookingProvider>
      <BookingsWorkspace initialView="calls" />
    </BookingProvider>
  );
}

describe("Bookings flow", () => {
  it("opens request details, declines with refund toast, and supports undo", async () => {
    const user = userEvent.setup();
    renderBookings();

    const viewDetailsButtons = screen.getAllByRole("button", {
      name: /view details/i,
    });
    await user.click(viewDetailsButtons[0]);

    expect(
      screen.getByRole("dialog", { name: /priya sharma booking request details/i })
    ).toBeInTheDocument();

    const declineButtons = screen.getAllByRole("button", { name: /^decline$/i });
    await user.click(declineButtons[declineButtons.length - 1]);

    expect(
      screen.getByRole("heading", { name: /decline priya's request/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /decline request/i })
    );

    expect(
      screen.getByText(/request declined · priya is refunded ₹1,500/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /undo/i }));
    expect(screen.getByText("Priya Sharma")).toBeInTheDocument();
  });

  it("navigates to Availability, marks unsaved changes, and prompts before leaving", async () => {
    const user = userEvent.setup();
    renderBookings();

    await user.click(
      screen.getByRole("button", { name: /manage availability & pricing/i })
    );

    expect(
      screen.getByRole("heading", { name: /availability & pricing/i })
    ).toBeInTheDocument();

    // Toggle Sunday on to create unsaved changes
    await user.click(screen.getByLabelText("Sunday"));

    // Clicking Back to Bookings should open the unsaved changes modal (C41)
    const bookingsButtons = screen.getAllByRole("button", {
      name: /^bookings$/i,
    });
    await user.click(bookingsButtons[bookingsButtons.length - 1]);
    expect(
      screen.getByRole("heading", { name: /save changes to availability/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /discard/i }));
    expect(
      screen.getByRole("heading", { name: /^bookings$/i })
    ).toBeInTheDocument();
  });

  it("closes request details drawer and copy hours popover with Escape key", async () => {
    const user = userEvent.setup();
    renderBookings();

    const viewDetailsButtons = screen.getAllByRole("button", {
      name: /view details/i,
    });
    await user.click(viewDetailsButtons[0]);
    expect(
      screen.getByRole("dialog", { name: /priya sharma booking request details/i })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", {
        name: /priya sharma booking request details/i,
      })
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /manage availability & pricing/i })
    );
    const copyButtons = screen.getAllByRole("button", { name: /^copy$/i });
    await user.click(copyButtons[0]);
    expect(
      screen.getByRole("dialog", { name: /copy monday's hours/i })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: /copy monday's hours/i })
    ).not.toBeInTheDocument();
  });
});
