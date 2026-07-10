// Copyright 2025 L3montree GmbH and the DevGuard Contributors.
// SPDX-License-Identifier: 	AGPL-3.0-or-later
import { render, screen } from "@testing-library/react";
import DynamicHeader from "./DynamicHeader";

jest.mock("next/navigation", () => ({
  usePathname: () => "/",
  useParams: () => ({ organizationSlug: "test-org" }),
}));

jest.mock("@/hooks/useActiveOrg", () => ({
  useActiveOrg: () => ({ slug: "test-org", name: "Test Org" }),
}));

jest.mock("../navigation/UserNav", () => () => <div>UserNav</div>);

jest.mock("./EntityProviderImage", () => () => <div>EntityProviderImage</div>);

jest.mock("../OrganizationDropDown", () => () => <div>OrganizationDropDown</div>);

describe("DynamicHeader", () => {
  it("renders the title wrapper with classes that allow long content to shrink and truncate instead of overflowing the header", async () => {
    const longName =
      "a-really-really-really-long-repository-name-that-should-not-break-the-header-layout";

    render(
      <DynamicHeader
        z={4}
        Title={<span className="truncate">{longName}</span>}
        menu={null}
      />,
    );

    const title = await screen.findByText(longName);
    const h1 = title.closest("h1");

    expect(h1).not.toBeNull();
    // The h1 (and its flex parent) must be able to shrink below the
    // intrinsic width of its content (min-w-0) and clip any overflow,
    // otherwise the `truncate` class on the inner span never gets a
    // chance to kick in and long names overflow the header instead of
    // being truncated with an ellipsis.
    expect(h1?.className).toContain("min-w-0");
    expect(h1?.className).toContain("overflow-hidden");

    const flexParent = h1?.parentElement;
    expect(flexParent?.className).toContain("min-w-0");
  });
});
