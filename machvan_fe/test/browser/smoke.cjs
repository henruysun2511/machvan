// Run only against an isolated test stack with two disposable accounts.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

const base = process.env.SMOKE_BASE_URL || 'http://localhost:3000';
const password = process.env.SMOKE_PASSWORD;
const accountA = process.env.SMOKE_EMAIL_A;
const accountB = process.env.SMOKE_EMAIL_B;
if (!password || !accountA || !accountB || accountA === accountB)
  throw new Error('Provide two disposable smoke-test accounts');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.SMOKE_CHROMIUM_PATH ? { executablePath: process.env.SMOKE_CHROMIUM_PATH } : {}),
    args: ['--no-sandbox'],
  });
  try {
    const context = await browser.newContext();
    for (const [path, destination] of [
      ['/login', '/auth/login'],
      ['/products', '/admin/products'],
      ['/admin', '/admin/products'],
    ]) {
      const response = await context.request.get(base + path, { maxRedirects: 0 });
      assert.ok([307, 308].includes(response.status()));
      assert.equal(new URL(response.headers().location, base).pathname, destination);
    }
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const sku = 'SMOKE-' + randomUUID().slice(0, 8).toUpperCase();
    const name = 'Smoke ' + sku;
    async function login(target, email) {
      await target.getByLabel('Email').fill(email);
      await target.getByLabel('Mật khẩu').fill(password);
      await target.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
      await target.getByRole('heading', { name: 'Quản lý sản phẩm' }).waitFor();
    }
    async function logout(target) {
      await target.getByRole('button', { name: 'Đăng xuất' }).click();
      await target.getByRole('button', { name: 'Đăng nhập', exact: true }).waitFor();
    }
    await page.goto(base + '/auth/login');
    await login(page, accountA);
    await page.getByRole('button', { name: 'Thêm sản phẩm' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('SKU').fill(sku);
    await dialog.getByLabel('Tên sản phẩm').fill(name);
    await dialog.getByRole('button', { name: 'Tạo sản phẩm' }).click();
    await page.getByRole('cell', { name: sku, exact: true }).waitFor();

    const second = await context.newPage();
    await second.goto(base + '/admin/products');
    await second.getByRole('cell', { name: sku, exact: true }).waitFor();
    await logout(page);
    await second.getByRole('button', { name: 'Đăng nhập', exact: true }).waitFor();
    await second.close();
    await login(page, accountB);
    await page.getByText('Chưa có sản phẩm nào phù hợp.').waitFor();
    assert.equal(await page.getByRole('cell', { name: sku, exact: true }).count(), 0);

    await logout(page);
    await login(page, accountA);
    const row = page.getByRole('row').filter({ hasText: sku });
    await row.getByTitle('Chỉnh sửa').click();
    await dialog.getByLabel('Tên sản phẩm').fill(name + ' updated');
    await dialog.getByRole('button', { name: 'Lưu thay đổi' }).click();
    await page.getByRole('button', { name: name + ' updated', exact: true }).waitFor();
    await row.getByTitle('Xóa', { exact: true }).click();
    await dialog.getByRole('button', { name: 'Xóa sản phẩm', exact: true }).click();
    await row.waitFor({ state: 'detached' });
    await logout(page);
    await page.reload();
    await page.getByRole('button', { name: 'Đăng nhập', exact: true }).waitFor();
    console.log(
      'Browser smoke PASS: login, create, multi-tab refresh/logout, account isolation, update, delete, reload after logout',
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
