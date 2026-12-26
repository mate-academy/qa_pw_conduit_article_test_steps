import { expect, test } from '@playwright/test';

export class CreateArticlePage {
  constructor(page) {
    this.page = page;
    this.publishArticleButton = page.getByRole('button', {
      name: 'Publish Article',
    });
    this.errorMessage = page.getByRole('list').nth(1);
    this.articleTitle = page.getByPlaceholder('Article Title');
    this.articleDescription = page.getByPlaceholder(
      'What\'s this article about?'
    );
    this.articleBody = page.getByPlaceholder(
      'Write your article (in markdown)'
    );
    this.articleTags = page.getByPlaceholder('Enter tags');
    this.articleHeading = page.locator('h1');  
}

  async clickPublishArticleButton() {
    await test.step(`Click the 'Publish Article' button`, async () => {
      await this.publishArticleButton.click();
    });
  }

  async assertErrorMessageContainsText(messageText) {
    await test.step(`Assert the '${messageText}' error is shown`, async () => {
      await expect(this.errorMessage).toContainText(messageText);
    });
  }

  async fillArticleTitle(text) {
    await test.step('Fill the Article title', async () => {
      await this.articleTitle.fill(text);
  });
}

  async fillArticleDescription(text) {
    await test.step('Fill the Article description', async () => {
      await this.articleDescription.fill(text);
  });
}

  async fillArticleBody(text) {
    await test.step('Fill the Article body', async () => {
      await this.articleBody.fill(text);
  });
}

  async fillArticleTags(text) {
    await test.step('Fill the Article tags', async () => {
      await this.articleTags.fill(text);
      await this.page.keyboard.press('Enter');
  });
}

  async assertDescriptionErrorMessageContainsText(messageText) {
    await test.step(`Assert the '${messageText}' error is shown`, async () => {
      await expect(this.errorMessage).toContainText(messageText);
    });
  }

  async assertArticleIsCreated(title) {
  await test.step(`Assert the '${title}' article is created`, async () => {
    await expect(this.articleHeading).toContainText(title);
  });
}

}
