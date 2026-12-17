import { expect } from '@playwright/test';
export class blogPage {
    
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.blogTitle = page.locator('h1:has-text("Blog")');
    this.readmoretext = page.locator('text=Read more');
    this.searchInput = page.getByPlaceholder('Search...');
    this.recentposts = page.locator('h5:has-text("Recent Posts")');
    this.PostsLinks = page.locator('.post-widget.widget ul li a.blog-content');
    this. categorytext = page.locator('h5:has-text("Categories")');
    this.categorylinks = page.locator('.category-widget.widget ul li a.blog-content');
  }


  async goto() {
    await this.page.goto('https://bigbearvans.com/blog-page/', { waitUntil: 'load', timeout: 60000 });
  }
  //readmore text in a loop of blog page
    async clickReadMore() {
        const readMoreCount = await this.readmoretext.count();
        console.log(`Total Read More links: ${readMoreCount}`);
        for (let i = 0; i < readMoreCount; i++) {
            await this.readmoretext.nth(i).click();
            await expect(this.page).toHaveURL(/https:\/\/bigbearvans.com\/?#?/);
            await this.page.goBack();
            await this.goto(); // Go back to the blog page
            await expect(this.page).toHaveURL('https://bigbearvans.com/blog-page/');
        }
            
    }  
// Click all recent posts links
  async clickAllRecentPostslinks() {
  // Scroll to Recent Posts heading (unique element)
  await this.recentposts.scrollIntoViewIfNeeded();

  // Wait for recent post links to appear
  await this.page.waitForSelector('.post-widget.widget ul li a.blog-content', { timeout: 10000 });

  const count = await this.PostsLinks.count();
  console.log(`Total recent posts: ${count}`);

  if (count === 0) {
    console.log('⚠️ No recent posts found!');
    await this.page.screenshot({ path: 'no-recent-posts.png' });
    return;
  }

  for (let i = 0; i < count; i++) {
    const title = await this.PostsLinks.nth(i).innerText();
    console.log(`Clicking recent post: ${title}`);

    await this.PostsLinks.nth(i).click();
    await this.page.waitForLoadState('domcontentloaded');

    // Verify that we navigated away from blog-page
    

    await expect(this.page).toHaveURL(/https:\/\/bigbearvans.com\/blog-page\/?/);
    await this.page.goto('https://bigbearvans.com/blog-page/');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

async clickAllcategorylinks() {
  // Scroll to Recent Posts heading (unique element)
  await this.categorytext.scrollIntoViewIfNeeded();

  // Wait for recent post links to appear
  await this.page.waitForSelector('.category-widget.widget ul li a.blog-content', { timeout: 10000 });

  const categorycount = await this.categorylinks.count();
  console.log(`Total recent posts: ${categorycount}`);

  if (categorycount === 0) {
    console.log('⚠️ No recent posts found!');
    await this.page.screenshot({ path: 'no-recent-posts.png' });
    return;
  }

  for (let i = 0; i < categorycount; i++) {
    const title = await this.categorylinks.nth(i).innerText();
    console.log(`Clicking recent post: ${title}`);

    await this.categorylinks.nth(i).click();
    await this.page.waitForLoadState('domcontentloaded');

    // Verify that we navigated away from blog-page
    

    await expect(this.page).toHaveURL(/https:\/\/bigbearvans.com\/blog-page\/?/);
    await this.page.goto('https://bigbearvans.com/blog-page/');
    await this.page.waitForLoadState('domcontentloaded');
  }
}


}