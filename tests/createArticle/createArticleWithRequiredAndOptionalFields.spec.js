import { test } from '@playwright/test';
import { SignUpPage } from '../../src/pages/SignUpPage';
import { HomePage } from '../../src/pages/HomePage';
import { CreateArticlePage } from '../../src/pages/CreateArticlePage';
import { faker } from '@faker-js/faker';

let homePage;
let createArticlePage;

test.beforeEach(async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  homePage = new HomePage(page);
  createArticlePage = new CreateArticlePage(page);

  const user = {
    username: `${faker.person.firstName()}_${faker.person.lastName()}`,
    email: faker.internet.email(),
    password: faker.internet.password(),
  };

  await signUpPage.open();
  await signUpPage.fillUsernameField(user.username);
  await signUpPage.fillEmailField(user.email);
  await signUpPage.fillPasswordField(user.password);
  await signUpPage.clickSignUpButton();
  await homePage.assertYourFeedTabIsVisible();
});

test('Create an article with required and optional fields', async () => {
  await homePage.clickNewArticleLink();
  await createArticlePage.fillTitleField('My First Article');
  await createArticlePage.fillDescriptionField(
    'My first article about learning QA Automation',
  );
  await createArticlePage.fillBodyField(
    'This is my first article. I am learning JavaScript and Playwright.',
  );
  await createArticlePage.fillTagField('JavaScript');
  await createArticlePage.clickPublishArticleButton();
  await createArticlePage.assertArticleIsCreated('My First Article');
});

test('Create an article without article description', async () => {
  await homePage.clickNewArticleLink();
  await createArticlePage.fillTitleField('Article without description');
  await createArticlePage.fillBodyField('This article has no description.');
  await createArticlePage.fillTagField('JavaScript');
  await createArticlePage.clickPublishArticleButton();
  await createArticlePage.assertArticleIsCreated('Article without description');
});

test('Create an article without article text', async () => {
  await homePage.clickNewArticleLink();
  await createArticlePage.fillTitleField('Article without text');
  await createArticlePage.fillDescriptionField('This article has no text.');
  await createArticlePage.fillTagField('JavaScript');
  await createArticlePage.clickPublishArticleButton();
  await createArticlePage.assertArticleIsCreated('Article without text');
});

test('Create an article without article tag', async () => {
  await homePage.clickNewArticleLink();
  await createArticlePage.fillTitleField('Article without tag');
  await createArticlePage.fillDescriptionField('This article has no tag.');
  await createArticlePage.fillBodyField('This is an article without a tag.');
  await createArticlePage.clickPublishArticleButton();
  await createArticlePage.assertArticleIsCreated('Article without tag');
});

test('Creat an article without required fields', async () => {
  await homePage.clickNewArticleLink();

  await createArticlePage.clickPublishArticleButton();
  await createArticlePage.assertErrorMessageContainsText(
    'Article title cannot be empty',
  );
});
