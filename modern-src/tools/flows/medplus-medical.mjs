/* MedPlus: adding people, the lit sign, the comparison, the filter of services and the form. */

export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  const more = page.locator('[data-kind=child] [data-by="1"]');
  await more.click();
  await is('a second child costs', async () => (await page.locator('[data-total]').textContent()) === '€54');
  await more.click();
  await is('the third child is free', async () => (await page.locator('[data-total]').textContent()) === '€54');
  await is('the sign has light', async () => page.locator('[data-sign] canvas').evaluate((canvas) => canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some((value, index) => index % 4 === 1 && value > 200)));
  await page.locator('[data-stop]').click();
  await is('the sign can be switched', async () => /sign/.test(await page.locator('[data-stop]').textContent()));
  await shot(page, 'cross');
  const plan = await open('plan.html');
  await is('the plan keeps the family', async () => /3 children/.test(await plan.locator('[data-words]').textContent()));
  await plan.locator('#visits').focus();
  await plan.keyboard.press('End');
  await is('many visits make the plan cheaper', async () => /The plan saves €1152/.test(await plan.locator('[data-say]').textContent()));
  await shot(plan, 'plan');
  const list = await open('services.html');
  await list.locator('input[name=how][value=home]').check({ force: true });
  await is('two services come home', async () => (await list.locator('[data-item]:visible').count()) === 2);
  await list.locator('[data-item]:visible a').first().click();
  await list.waitForURL(/for=home/);
  await is('the form knows the service', async () => (await list.locator('#reason').inputValue()) === 'A visit at home');
  await list.locator('form .btn[type=submit]').click();
  await is('an empty form shows an error', async () => (await list.locator('.field__error:visible').count()) > 0);
};
