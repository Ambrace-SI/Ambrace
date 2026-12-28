// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, test, vi } from "vitest";

import HomePage from "@/app/page";
import InvestorsPage from "@/app/investors/page";
import DeleteAccountPage, {
  metadata as deleteAccountMetadata,
} from "@/app/delete-account/page";
import PrivacyPage from "@/app/privacy/page";
import ProductPage from "@/app/product/page";

beforeAll(() => {
  // jsdom has neither of these; Motion and the theme store ask for them.
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

describe("the landing page", () => {
  test("every way into the app is Try now, with no account buttons", () => {
    render(<HomePage />);

    const tryNow = screen.getAllByRole("link", { name: /try now/i });
    for (const link of tryNow)
      expect(link).toHaveProperty("href", "https://app-dev.ambrace.in/");
    expect(
      screen.queryByRole("link", { name: /sign in|log in|sign up/i }),
    ).toBeNull();
  });

  test("tells the story, the founders and the backers", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /every child learns differently/i }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Rajdeep Dwivedi" }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Kaushal Kumar" })).toBeTruthy();
    expect(screen.getAllByAltText("IIT Madras logo").length).toBeGreaterThan(0);
    expect(
      screen.getAllByAltText("SIE, IIT Madras logo").length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByAltText("Sarvam logo").length).toBeGreaterThan(0);
  });

  test("says what Ambrace is, for students and for schools", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "A voice AI that asks you to explain what you learned.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Students and families" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Schools and teachers" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "The Ambrace app is coming soon." }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Explore the product" })
        .getAttribute("href"),
    ).toMatch(/^\/product/);
  });

  test.each([
    ["homepage", HomePage],
    ["product page", ProductPage],
  ])("the %s plays the film, and asks YouTube only then", async (_, Page) => {
    // jsdom has the dialog element but not its methods.
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    };
    const { container } = render(<Page />);
    expect(container.querySelector("iframe")).toBeNull();

    await userEvent.click(
      screen.getByRole("button", { name: /^See Ambrace in action/ }),
    );
    expect(container.querySelector("iframe")?.src).toMatch(
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/CyBiMl_78Xo/,
    );

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Close the film" }),
    );

    // Taking the player away is what stops the sound.
    await userEvent.click(
      screen.getByRole("button", { name: "Close the film" }),
    );
    expect(container.querySelector("iframe")).toBeNull();
  });

  test("the question to try shows the follow-up when asked", async () => {
    render(<HomePage />);
    const ask = screen.getByRole("button", {
      name: "See what Ambrace asks",
    });
    expect(screen.queryByText(/would not mark you wrong/)).toBeNull();

    await userEvent.click(ask);

    const reply = screen.getByText(/would not mark you wrong/);
    // The button is gone, so a keyboard or screen reader lands on the reply.
    expect(document.activeElement?.contains(reply)).toBe(true);
  });

  test("ends with a way to start, and answers what families ask first", () => {
    const { container } = render(<HomePage />);
    const last = [...container.querySelectorAll("main section")].at(-1)!;
    expect(last.textContent).toMatch(/Try now/);
    expect(last.textContent).toMatch(/Book a school demo/);

    expect(screen.getByText("No voice recordings")).toBeTruthy();
    expect(screen.getByText("Ask a parent first")).toBeTruthy();
  });

  test("every section a menu link points at exists, on phones too", () => {
    const home = render(<HomePage />).container;
    const menu = home.querySelector("#site-menu")!;
    const product = render(<ProductPage />).container;
    const hrefs = [...menu.querySelectorAll("a")].map((a) =>
      a.getAttribute("href")!,
    );
    expect(hrefs).toHaveLength(6);
    for (const href of hrefs) {
      const [path, id] = href.split("#");
      const page = path.startsWith("/product") ? product : home;
      if (id) expect(page.querySelector(`#${id}`), href).toBeTruthy();
    }
  });

  test("each step of a viva shows its own screen, by mouse or arrow keys", async () => {
    render(<HomePage />);
    const tab = (name: RegExp) => screen.getByRole("tab", { name });
    const panel = screen.getByRole("tabpanel");
    expect(tab(/choose a chapter/i).getAttribute("aria-selected")).toBe("true");
    expect(panel.querySelector("[role=img]")!.ariaLabel).toMatch(/choosing/i);

    await userEvent.click(tab(/read your report/i));
    expect(panel.querySelector("[role=img]")!.ariaLabel).toMatch(/report/i);

    await userEvent.keyboard("{ArrowUp}");
    expect(document.activeElement).toBe(tab(/talk it through/i));
    expect(tab(/talk it through/i).getAttribute("aria-selected")).toBe("true");

    // Alt with an arrow is the browser's Back and Forward, not a step.
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    expect(tab(/talk it through/i).getAttribute("aria-selected")).toBe("true");
  });

  test("leaves the harness and the model to the investors page", () => {
    const { container } = render(<HomePage />);
    expect(container.textContent).not.toMatch(/harness|proprietary model/i);
  });

  test("links investors and privacy from the footer, with both contact addresses", () => {
    render(<HomePage />);
    const footer = screen.getByRole("contentinfo");

    // The trailing slash is added by the build (trailingSlash), not here.
    expect(footer.querySelector('a[href^="/investors"]')).toBeTruthy();
    expect(footer.querySelector('a[href^="/privacy"]')).toBeTruthy();
    expect(
      footer.querySelector('a[href="mailto:kaushal@ambrace.in"]'),
    ).toBeTruthy();
    expect(
      footer.querySelector('a[href="mailto:business@ambrace.in"]'),
    ).toBeTruthy();
    expect(footer.textContent).toContain("Making in India.");
    expect(footer.querySelector('a[href^="/product"]')).toBeTruthy();
    for (const name of ["Instagram", "X", "LinkedIn", "YouTube"])
      expect(
        screen.getByRole("link", { name: `Ambrace on ${name}` }),
      ).toBeTruthy();
  });

  test("pressing the logo plays its arrival again", async () => {
    const { container } = render(<HomePage />);
    const logo = screen.getByRole("link", { name: "Ambrace, home" });
    const before = logo.querySelector("svg");

    await userEvent.click(logo);

    // A new drawing means the animation starts over.
    expect(logo.querySelector("svg")).not.toBe(before);
    expect(container).toBeTruthy();
  });
});

describe("the product page", () => {
  test("says what it is, who it is for and that early access is free", () => {
    const { container } = render(<ProductPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "The AI viva for classes 5 to 12",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Early access is free for everyone.",
      }),
    ).toBeTruthy();
    expect(container.querySelector("#teachers")).toBeTruthy();
    // No price is public during early access.
    expect(container.textContent).not.toMatch(/₹/);
  });

  test("a point in the sample report lights up the words behind it", async () => {
    const { container } = render(<ProductPage />);
    const lit = () =>
      [...container.querySelectorAll("mark[data-lit=true]")].map(
        (m) => m.textContent,
      );
    expect(lit()).toEqual(["Both will become less,"]);

    await userEvent.click(
      screen.getByRole("button", { name: /gravity is weaker/i }),
    );

    expect(lit()).toEqual(["the Moon has less gravity."]);
    // The words are also said, for anyone who cannot see the highlight.
    expect(screen.getByRole("status").textContent).toContain(
      "the Moon has less gravity",
    );
  });

  test("points to the privacy policy from the page itself", () => {
    render(<ProductPage />);
    expect(
      screen
        .getByRole("link", { name: "Read our privacy policy" })
        .getAttribute("href"),
    ).toMatch(/^\/privacy/);
  });

  test("every link into the app is the configured one", () => {
    render(<ProductPage />);
    for (const link of screen.getAllByRole("link", { name: /try now/i }))
      expect(link).toHaveProperty("href", "https://app-dev.ambrace.in/");
  });
});

describe("the other pages", () => {
  test("investors explains the harness and the model", () => {
    const { container } = render(<InvestorsPage />);
    expect(container.textContent).toMatch(/harness/i);
    expect(container.textContent).toMatch(/proprietary model/i);
  });

  test("privacy covers Google sign-in for app verification", () => {
    const { container } = render(<PrivacyPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Privacy policy" }),
    ).toBeTruthy();
    expect(container.textContent).toMatch(/Limited Use/);
    expect(container.textContent).toMatch(/delete/i);
  });

  test("privacy has a deletion section that links to the delete-account page", () => {
    const { container } = render(<PrivacyPage />);
    const section = container.querySelector("section#delete")!;

    expect(section).toBeTruthy();
    expect(section.querySelector('a[href="/delete-account/"]')).toBeTruthy();
  });
});

describe("the delete-account page", () => {
  test("is titled for Google Play and names Ambrace", () => {
    render(<DeleteAccountPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Delete your Ambrace account",
      }),
    ).toBeTruthy();
    expect(deleteAccountMetadata.title).toBe("Delete your Ambrace account");
  });

  test("gives the steps in the Android app and on the web", () => {
    render(<DeleteAccountPage />);

    expect(
      screen.getByRole("heading", { name: "In the Android app" }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "On the web" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "app.ambrace.in" }).getAttribute("href"),
    ).toBe("https://app.ambrace.in");
  });

  test("someone who can't sign in emails us, with a stated time", () => {
    const { container } = render(<DeleteAccountPage />);
    const byEmail = container.querySelector("section#by-email")!;

    expect(
      byEmail
        .querySelector("a")!
        .getAttribute("href")!
        .startsWith("mailto:kaushal@ambrace.in?subject="),
    ).toBe(true);
    expect(byEmail.textContent).toMatch(/within 30 days/);
  });

  test("says what is deleted and what is kept, pointing to the privacy policy", () => {
    const { container } = render(<DeleteAccountPage />);

    expect(container.querySelector("section#deleted")!.textContent).toMatch(
      /can't be undone/,
    );
    const kept = container.querySelector("section#kept")!;
    expect(kept.textContent).toMatch(/analytics/);
    expect(kept.querySelector('a[href="/privacy/#delete"]')).toBeTruthy();
  });

  test("is linked from the footer", () => {
    render(<DeleteAccountPage />);

    expect(
      screen
        .getByRole("contentinfo")
        .querySelector('a[href^="/delete-account"]'),
    ).toBeTruthy();
  });
});
