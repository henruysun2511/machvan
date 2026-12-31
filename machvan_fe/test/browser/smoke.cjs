// Run only against an isolated test stack with two disposable accounts (A with RBAC management, B default editor).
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
    ]) {
      const response = await context.request.get(base + path, { maxRedirects: 0 });
      assert.ok([307, 308].includes(response.status()));
      assert.equal(new URL(response.headers().location, base).pathname, destination);
    }
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    async function checkResponsive(target, label) {
      for (const width of [1440, 768, 360]) {
        await target.setViewportSize({ width, height: 900 });
        await target.evaluate(() => document.fonts.ready);
        assert.ok(
          await target.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          label + ' overflow at ' + width,
        );
        if (process.env.SMOKE_SCREENSHOT_DIR)
          await target.screenshot({
            path: process.env.SMOKE_SCREENSHOT_DIR + '/' + label + '-' + width + '.png',
            fullPage: true,
          });
      }
      await target.setViewportSize({ width: 1440, height: 900 });
    }
    const sku = 'SMOKE-' + randomUUID().slice(0, 8).toUpperCase();
    const name = 'Smoke ' + sku;
    async function login(target, email) {
      await target.getByLabel('Email', { exact: true }).fill(email);
      await target.getByLabel('Mật khẩu', { exact: true }).fill(password);
      await target.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
      await target.getByRole('heading', { name: 'Quản lý sản phẩm' }).waitFor();
    }
    async function logout(target) {
      await target.getByRole('button', { name: 'Đăng xuất' }).click();
      await target.getByRole('button', { name: 'Đăng nhập', exact: true }).waitFor();
    }
    const missing = await page.goto(base + '/nonexistent-smoke-page');
    assert.equal(missing.status(), 404);
    await page.getByRole('heading', { name: 'Không tìm thấy trang' }).waitFor();
    await checkResponsive(page, '404');
    await page.goto(base + '/auth/login');
    await page.getByRole('button', { name: 'Đăng nhập', exact: true }).waitFor();
    await checkResponsive(page, 'login');
    await login(page, accountA);
    await checkResponsive(page, 'products');
    await page.getByRole('button', { name: 'Thêm sản phẩm' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('SKU').fill(sku);
    await dialog.getByLabel('Tên sản phẩm').fill(name);
    await dialog.getByRole('button', { name: 'Tạo sản phẩm' }).click();
    await page.getByRole('cell', { name: sku, exact: true }).waitFor();

    // Create a database-managed read-only role and assign it using the real UI.
    const roleCode = 'smoke-' + randomUUID().slice(0, 8);
    const roleName = 'Read only ' + roleCode;
    await page.getByRole('link', { name: 'Hệ thống', exact: true }).click();
    await page.getByRole('heading', { name: 'Hệ thống', exact: true }).waitFor();
    await checkResponsive(page, 'submenu');
    await page.getByRole('link', { name: 'Vai trò', exact: true }).click();
    await page.getByRole('button', { name: 'Tạo vai trò' }).click();
    await dialog.getByLabel('Mã vai trò').fill(roleCode);
    await dialog.getByLabel('Tên vai trò').fill(roleName);
    await dialog.getByRole('button', { name: 'Lưu vai trò' }).click();
    const roleRow = page.getByRole('row').filter({ hasText: roleCode });
    await roleRow.getByRole('button', { name: 'Sửa', exact: true }).click();
    await dialog.getByLabel('Mô tả').fill('Role managed through the Product-style form');
    await dialog.getByRole('button', { name: 'Lưu vai trò' }).click();
    await dialog.waitFor({ state: 'detached' });
    await roleRow.getByText('Role managed through the Product-style form').waitFor();
    await roleRow.getByRole('button', { name: 'Phân quyền' }).click();
    await dialog.getByLabel(/Xem sản phẩm/).check();
    await dialog.getByRole('button', { name: 'Lưu phân quyền' }).click();
    await dialog.waitFor({ state: 'detached' });
    await page.getByRole('link', { name: 'Danh mục quyền' }).click();
    await page.getByText('products:read', { exact: true }).waitFor();
    await page.getByRole('link', { name: 'Tài khoản', exact: true }).click();
    await page
      .getByRole('row')
      .filter({ hasText: accountB })
      .getByRole('button', { name: 'Gán vai trò' })
      .click();
    await dialog.getByLabel(/Biên tập viên/).uncheck();
    await dialog.getByLabel(new RegExp(roleName)).check();
    await dialog.getByRole('button', { name: 'Lưu vai trò' }).click();
    await dialog.waitFor({ state: 'detached' });
    await page.getByRole('link', { name: 'Sản phẩm', exact: true }).click();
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
    assert.equal(await page.getByRole('button', { name: 'Thêm sản phẩm' }).count(), 0);
    assert.equal(await page.getByRole('link', { name: 'Vai trò', exact: true }).count(), 0);
    assert.equal(await page.getByRole('link', { name: 'Hệ thống', exact: true }).count(), 0);
    await page.goto(base + '/admin/roles');
    await page.getByRole('heading', { name: 'Không có quyền truy cập (403)' }).waitFor();
    await checkResponsive(page, '403');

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
      'Browser smoke PASS: login, create, multi-tab refresh/logout, account isolation, update, delete, reload after logout, dynamic role creation, permissions, assignments and route/action gating',
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
