import { test } from '@playwright/test';
import { SignUpPage } from '../../src/pages/SignUpPage';
import { HomePage } from '../../src/pages/HomePage';
import { CreateArticlePage } from '../../src/pages/CreateArticlePage';
import { faker } from '@faker-js/faker';

let homePage;
let createArticlePage;
let title = faker.lorem.sentence();

test.beforeEach(async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  homePage = new HomePage(page);
  createArticlePage = new CreateArticlePage(page);

  const user = {
    username: `${faker.person.firstName()}_${faker.person.lastName()}`,
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
  await test.step(`Open the Sign Up page`, async () => {
    await signUpPage.open();
  });

  await test.step(`Fill the Username field`, async () => {
    await signUpPage.fillUsernameField(user.username);
  });

  await test.step(`Fill the Email field`, async () => {
    await signUpPage.fillEmailField(user.email);
  });

  await test.step(`Fill the Password field`, async () => {
    await signUpPage.fillPasswordField(user.password);
  });
  await test.step(`Click the Sign Up button`, async () => {
    await signUpPage.clickSignUpButton();
  });
});

test('Create an article with all filled fields', async () => {
  await test.step(`Click the 'New Article' button`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Fill the 'Article Title' field`, async () => {
    await createArticlePage.fillArticleTitleField(title);
  });

  await test.step(`Fill the 'Article Description' field`, async () => {
    await createArticlePage.fillArticleDescriptionField(faker.lorem.sentence());
  });

  await test.step(`Fill the 'Article Text' field`, async () => {
    await createArticlePage.fillArticleTextField(faker.lorem.paragraph());
  });

  await test.step(`Fill the 'Article Tag' field`, async () => {
    await createArticlePage.fillArticleTagField(faker.lorem.word());
  });

  await test.step(`Click the 'Publish Article' button`, async () => {
    await createArticlePage.clickPublishArticleButton();
  });

  await test.step(`The article title '${title}' is visible`, async () => {
    await createArticlePage.assertArticleTitleIsVisible(title);
  });
});
