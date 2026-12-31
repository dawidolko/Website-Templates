/* Sam Arden: tools fold out, the jobs and the CV follow, and the choice travels in the address. */
export const alone = true;
export const walk = async ({ open, is, shot }) => {
  const page = await open('index.html');
  await page.getByRole('button', { name: 'Shut the knife' }).click();
  await is('a shut knife shows every job', async () => (await page.locator('[data-job]:visible').count()) === 8);
  await page.getByLabel(/Opening a meeting/).check();
  await is('the corkscrew is out', async () => (await page.locator('[data-tool=cork][data-open]').count()) === 1);
  await is('two jobs needed it', async () => (await page.locator('[data-job]:visible').count()) === 2 && (await page.locator('[data-count]').textContent()) === '2 of 8 jobs needed the corkscrew.');
  await page.getByLabel(/Cutting text/).check();
  await shot(page, 'two-tools');
  await page.getByRole('link', { name: 'CV with these tools' }).click();
  await page.waitForLoadState();
  await is('the CV keeps two skills', async () => (await page.locator('[data-skill]:visible').count()) === 2);
  await page.emulateMedia({ media: 'print' });
  await is('the paper has no buttons', async () => !(await page.locator('.cv__side').isVisible()));
  const job = await open('work/form.html');
  await job.getByRole('link', { name: 'Other jobs with these tools' }).click();
  await is('a job leads back with its tools', async () => (await job.locator('[data-picker] input:checked').count()) === 4);
  const letter = await open('write.html');
  await letter.getByRole('button', { name: 'Send it' }).click();
  await is('an empty letter is not sent', async () => (await letter.locator('#stuck-error').textContent()).length > 0);
};
