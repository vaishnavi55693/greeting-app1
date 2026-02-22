// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Greeting App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('displays label "Enter Your Name"', async ({ page }) => {
    const label = page.getByText('Enter Your Name', { exact: true });
    await expect(label).toBeVisible();
  });

  test('has text input with placeholder "Type your name here"', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('has button labeled "Greet"', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Greet' });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Greet');
  });

  test('shows "Hello " + name below button when Greet is clicked', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.fill('Alice');
    await btn.click();
    await expect(output).toHaveText('Hello Alice');

    await input.fill('Bob');
    await btn.click();
    await expect(output).toHaveText('Hello Bob');
  });

  test('shows empty greeting when name is empty and Greet clicked', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.focus();
    await input.evaluate((el) => {
      el.value = '';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await btn.click();
    await expect(output).toHaveText('');
  });

  test('Enter key in input triggers greet', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const output = page.locator('#greeting-output');

    await input.click();
    await input.fill('Charlie');
    await page.keyboard.press('Enter');
    await expect(output).toHaveText('Hello Charlie');
  });

  test('only one animation container at a time (no overlap)', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    const layer = page.locator('#animation-layer');

    await input.fill('Test');
    await btn.click();
    await expect(output).toHaveText('Hello Test');
    await expect(layer).toBeAttached();

    await btn.click();
    await expect(output).toHaveText('Hello Test');

    const count = await page.getByTestId('animation-container').count();
    expect(count).toBeLessThanOrEqual(1);
  });

  test('animation runs on greet when name is non-empty', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    const layer = page.locator('#animation-layer');

    await input.fill('User');
    await btn.click();
    await expect(output).toHaveText('Hello User');

    const container = page.getByTestId('animation-container');
    await expect(container).toBeAttached({ timeout: 3000 });
  });

  test('no animation when name is empty', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });

    await input.evaluate((el) => { el.value = ''; });
    await btn.click();
    await page.waitForTimeout(300);
    const containers = page.getByTestId('animation-container');
    await expect(containers).toHaveCount(0);
  });
});
