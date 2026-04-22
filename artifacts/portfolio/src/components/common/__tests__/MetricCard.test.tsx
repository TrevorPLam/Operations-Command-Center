import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MetricCard } from "../MetricCard";

describe("MetricCard", () => {
  it("renders label and value", () => {
    render(<MetricCard label="Test Metric" value="42" />);
    expect(screen.getByText("Test Metric")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(
      <MetricCard label="Test Metric" value="42" description="Test description" />
    );
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("renders group when provided", () => {
    render(<MetricCard label="Test Metric" value="42" group="Operations" />);
    expect(screen.getByText("Operations")).toBeInTheDocument();
  });

  it("renders trend up with delta", () => {
    render(<MetricCard label="Test Metric" value="42" trend="up" delta="+5%" />);
    expect(screen.getByText("+5%")).toBeInTheDocument();
  });

  it("renders trend down with delta", () => {
    render(<MetricCard label="Test Metric" value="42" trend="down" delta="-3%" />);
    expect(screen.getByText("-3%")).toBeInTheDocument();
  });

  it("renders neutral trend with delta", () => {
    render(
      <MetricCard label="Test Metric" value="42" trend="neutral" delta="0%" />
    );
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("does not render trend when not provided", () => {
    render(<MetricCard label="Test Metric" value="42" />);
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it("does not render delta when trend is not provided", () => {
    render(<MetricCard label="Test Metric" value="42" delta="+5%" />);
    expect(screen.queryByText("+5%")).not.toBeInTheDocument();
  });
});
