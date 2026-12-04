import React from "react";
import { HelmetProvider } from "react-helmet-async";
import { render, screen } from "@testing-library/react";
import GuideIndex from "./pages/guides/GuideIndex";
import NotFoundPage from "./pages/NotFoundPage";

jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }) => require("react").createElement("a", { href: to, ...props }, children),
  useNavigate: () => jest.fn(),
}), { virtual: true });

function renderPage(ui) {
  return render(<HelmetProvider>{ui}</HelmetProvider>);
}

test("unknown-page screen offers working navigation destinations", () => {
  renderPage(<NotFoundPage />);

  expect(screen.getByRole("heading", { name: /this page is offside/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "HOME" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: "BROWSE TEAMS" })).toHaveAttribute("href", "/teams");
});

test("guide index links to the declared foundational guide routes", () => {
  renderPage(<GuideIndex />);

  expect(screen.getByRole("heading", { name: "JERSEY GUIDES" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /size guide/i })).toHaveAttribute("href", "/pages/size-guide");
  expect(screen.getByRole("link", { name: /player version vs fan version/i })).toHaveAttribute(
    "href",
    "/pages/player-version-vs-fan-version"
  );
});

test("robots.txt crawler rules allow search bots while protecting private routes", () => {
  const fs = require("fs");
  const path = require("path");
  const robots = fs.readFileSync(path.join(__dirname, "../public/robots.txt"), "utf8").replace(/\r\n/g, "\n");

  expect(robots).toContain("User-agent: *");
  expect(robots).toContain("Disallow: /admin");
  expect(robots).toContain("Disallow: /checkout");
  expect(robots).toContain("Disallow: /myorders");
  expect(robots).toContain("User-agent: GPTBot\nDisallow: /");
  expect(robots).toContain("User-agent: OAI-SearchBot\nAllow: /");
  expect(robots).toContain("Sitemap: https://www.thejerseyvault.in/sitemap.xml");
});

test("cookie consent banner renders accessible choice controls", () => {
  const CookieConsentBanner = require("./components/CookieConsentBanner").default;
  renderPage(<CookieConsentBanner />);

  expect(screen.getByRole("region", { name: /cookie consent banner/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /accept all/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /essential only/i })).toBeInTheDocument();
});

test("privacy policy page renders account deletion and erasure rights", () => {
  const Privacy = require("./pages/Privacy").default;
  renderPage(<Privacy />);

  expect(screen.getByRole("heading", { name: /privacy policy/i })).toBeInTheDocument();
  expect(screen.getByText(/erasure/i)).toBeInTheDocument();
});

test("maintenance page renders under maintenance heading, admin sign in, and role-gated toggle", () => {
  const { fireEvent } = require("@testing-library/react");
  const MaintenancePage = require("./pages/MaintenancePage").default;

  // 1. Logged-out visitor sees Admin sign in button
  const { rerender } = renderPage(<MaintenancePage maintenanceEnabled={true} />);
  expect(screen.getByRole("heading", { name: /under maintenance/i })).toBeInTheDocument();
  expect(screen.getByText(/try again later/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /admin sign in/i })).toBeInTheDocument();

  // 2. Unauthorized customer session cannot access toggle
  rerender(
    <HelmetProvider>
      <MaintenancePage maintenanceEnabled={true} session={{ user: { email: "customer@example.com" } }} isAdminVerified={false} />
    </HelmetProvider>
  );
  expect(screen.getByText(/not authorized as an admin/i)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /turn maintenance off/i })).not.toBeInTheDocument();

  // 3. Authorized admin sees toggle and can turn maintenance off
  const onToggle = jest.fn();
  rerender(
    <HelmetProvider>
      <MaintenancePage maintenanceEnabled={true} session={{ user: { email: "admin@example.com" } }} isAdminVerified={true} onToggleMaintenance={onToggle} />
    </HelmetProvider>
  );
  const toggleBtn = screen.getByRole("button", { name: /turn maintenance off/i });
  fireEvent.click(toggleBtn);
  expect(onToggle).toHaveBeenCalledWith(false);
});
