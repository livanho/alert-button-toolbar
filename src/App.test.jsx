import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App, { AlertButton, Toolbar } from "./App";

describe("AlertButton + Toolbar", () => {
	let alertSpy;

	beforeEach(() => {
		alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
	});

	afterEach(() => {
		alertSpy.mockRestore();
		cleanup();
	});

	it("normal: renders all toolbar buttons with expected labels", () => {
		render(<Toolbar />);

		expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
		expect(screen.getByRole("button", { name: "Upload" })).toBeTruthy();
		expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
	});

	it("normal: clicking Play triggers the correct alert message", () => {
		render(<App />);

		fireEvent.click(screen.getByRole("button", { name: "Play" }));
		expect(alertSpy).toHaveBeenCalledTimes(1);
		expect(alertSpy).toHaveBeenCalledWith("Playing your next track");
	});

	it("normal: clicking Upload triggers the correct alert message", () => {
		render(<App />);

		fireEvent.click(screen.getByRole("button", { name: "Upload" }));
		expect(alertSpy).toHaveBeenCalledTimes(1);
		expect(alertSpy).toHaveBeenCalledWith("Uploading your file");
	});

	it("edge: empty message still calls alert with an empty string", () => {
		render(<AlertButton message="">Empty Message</AlertButton>);

		fireEvent.click(screen.getByRole("button", { name: "Empty Message" }));
		expect(alertSpy).toHaveBeenCalledTimes(1);
		expect(alertSpy).toHaveBeenCalledWith("");
	});

	it("edge: missing children renders a clickable button with no visible text", () => {
		render(<AlertButton message="No label provided" />);

		const unlabeledButton = screen.getByRole("button");
		expect(unlabeledButton).toBeTruthy();
		expect(unlabeledButton.textContent).toBe("");

		fireEvent.click(unlabeledButton);
		expect(alertSpy).toHaveBeenCalledWith("No label provided");
	});

	it("edge: special characters in message are passed through unchanged", () => {
		const specialMessage = "Upload failed: 50% complete! #retry?";
		render(<AlertButton message={specialMessage}>Special</AlertButton>);

		fireEvent.click(screen.getByRole("button", { name: "Special" }));
		expect(alertSpy).toHaveBeenCalledWith(specialMessage);
	});
});
