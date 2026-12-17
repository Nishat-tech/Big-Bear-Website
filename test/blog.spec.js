import { test, expect } from '@playwright/test';
import { blogPage } from '../pages/blog';

test('Blog page is visible and clickable', async ({ page }) => {
  // Go to main page     
  const blog = new blogPage(page);
  await blog.goto();
  await page.pause();

  // Check if blog title is visible
  await expect(blog.blogTitle).toBeVisible();
  await expect(blog.blogTitle).toHaveText('Blog Page');

  // Click all "Read more" links in a loop
  await blog.clickReadMore();



  // Verify correct Blog page URL
  await expect(page).toHaveURL('https://bigbearvans.com/blog-page/');

  // Perform search
  await blog.searchInput.fill('van');
  await blog.searchInput.press('Enter');

  // Check if search results are found
  const searchResults = await page.locator('text=van').count();
  if (searchResults > 0) {
    console.log('Search results found for "van"');
  } else {
    console.log('No results found for "van"');
  }
  await page.goBack();


  // Click all recent posts
  await blog.clickAllRecentPostslinks();

  await page.goBack();

  await blog.clickAllcategorylinks();

  
});
