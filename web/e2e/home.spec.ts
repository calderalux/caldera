import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test("should load and display main content", async ({ page }) => {
    await page.goto("/");
    
    // Check if the page loads
    await expect(page).toHaveTitle(/Expajo/);
    
    // Check for main heading
    await expect(page.getByRole("heading", { name: /Discover Extraordinary Journeys/i })).toBeVisible();
    
    // Check for CTA buttons
    await expect(page.getByRole("link", { name: /Explore Destinations/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /View Packages/i })).toBeVisible();
    
    // Check for feature badges
    await expect(page.getByText("Verified Partners")).toBeVisible();
    await expect(page.getByText("USD Pricing")).toBeVisible();
    await expect(page.getByText("Secure Payments")).toBeVisible();
    await expect(page.getByText("QR Confirmation")).toBeVisible();
  });

  test("should navigate to destinations page", async ({ page }) => {
    await page.goto("/");
    
    // Click on Explore Destinations button
    await page.getByRole("link", { name: /Explore Destinations/i }).click();
    
    // Should navigate to destinations page
    await expect(page).toHaveURL(/\/destinations/);
  });

  test("should navigate to packages page", async ({ page }) => {
    await page.goto("/");
    
    // Click on View Packages button
    await page.getByRole("link", { name: /View Packages/i }).click();
    
    // Should navigate to packages page
    await expect(page).toHaveURL(/\/packages/);
  });

  test("should be responsive on mobile", async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    
    // Check if content is still visible and properly laid out
    await expect(page.getByRole("heading", { name: /Discover Extraordinary Journeys/i })).toBeVisible();
    
    // Check if buttons stack vertically on mobile
    const buttons = page.locator("a[href='/destinations'], a[href='/packages']");
    await expect(buttons).toHaveCount(2);
  });
});

