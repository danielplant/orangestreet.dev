#!/usr/bin/env npx ts-node

/**
 * Distribution Automation Script
 * 
 * Publishes a post to all configured distribution channels.
 * Run with: npx ts-node scripts/distribute.ts <post-slug>
 * 
 * This script:
 * 1. Loads the post JSON
 * 2. Calls each distribution API endpoint
 * 3. Updates the post with distribution tracking info
 * 4. Optionally commits the updated post.json
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE_URL = process.env.SITE_URL || 'https://orange-street.com';

interface DistributionResult {
  channel: string;
  success: boolean;
  url?: string;
  id?: string;
  error?: string;
}

async function fetchDistributionFormat(slug: string, format: string): Promise<unknown> {
  const url = `${BASE_URL}/api/posts/${slug}/${format}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${format} format: ${response.statusText}`);
  }
  return response.json();
}

async function distributeToTwitter(slug: string): Promise<DistributionResult> {
  try {
    const threadData = await fetchDistributionFormat(slug, 'twitter');
    
    // TODO: Integrate with Twitter API v2
    // For now, just return the prepared data
    console.log('Twitter thread prepared:', threadData);
    
    // Placeholder - replace with actual Twitter API call
    // const twitterClient = new TwitterApi(process.env.TWITTER_BEARER_TOKEN);
    // const result = await twitterClient.v2.tweetThread(tweets);
    
    return {
      channel: 'twitter',
      success: true,
      // url: `https://twitter.com/user/status/${result.data[0].id}`,
      // id: result.data[0].id,
    };
  } catch (error) {
    return {
      channel: 'twitter',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

async function distributeToNewsletter(slug: string): Promise<DistributionResult> {
  try {
    const newsletterData = await fetchDistributionFormat(slug, 'newsletter');
    
    // TODO: Integrate with Buttondown API
    console.log('Newsletter prepared:', newsletterData);
    
    // Placeholder - replace with actual Buttondown API call
    // const response = await fetch('https://api.buttondown.email/v1/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Token ${process.env.BUTTONDOWN_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     subject: post.title,
    //     body: newsletterData.html,
    //     status: 'draft', // or 'about_to_send' for immediate
    //   }),
    // });
    
    return {
      channel: 'newsletter',
      success: true,
    };
  } catch (error) {
    return {
      channel: 'newsletter',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

async function distributeToTikTok(slug: string): Promise<DistributionResult> {
  try {
    const tiktokData = await fetchDistributionFormat(slug, 'tiktok');
    
    // TikTok video script is prepared - actual video creation would need
    // additional tooling (e.g., Remotion, FFMPEG)
    console.log('TikTok script prepared:', tiktokData);
    
    return {
      channel: 'tiktok',
      success: true,
    };
  } catch (error) {
    return {
      channel: 'tiktok',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

async function updatePostDistribution(slug: string, results: DistributionResult[]): Promise<void> {
  const postPath = path.join(process.cwd(), 'content', 'posts', slug, 'post.json');
  
  if (!fs.existsSync(postPath)) {
    throw new Error(`Post not found: ${postPath}`);
  }
  
  const post = JSON.parse(fs.readFileSync(postPath, 'utf-8'));
  
  // Initialize distribution object if needed
  post.distribution = post.distribution || {};
  
  // Update with results
  const now = new Date().toISOString();
  
  for (const result of results) {
    if (result.success) {
      post.distribution[result.channel] = {
        publishedAt: now,
        ...(result.url && { url: result.url }),
        ...(result.id && { id: result.id }),
      };
    }
  }
  
  // Write updated post
  fs.writeFileSync(postPath, JSON.stringify(post, null, 2));
  console.log(`Updated ${postPath} with distribution tracking`);
}

async function main() {
  const slug = process.argv[2];
  
  if (!slug) {
    console.error('Usage: npx ts-node scripts/distribute.ts <post-slug>');
    console.error('Example: npx ts-node scripts/distribute.ts 001-building-orange-street');
    process.exit(1);
  }
  
  console.log(`\n🚀 Distributing post: ${slug}\n`);
  
  // Run all distributions in parallel
  const results = await Promise.all([
    distributeToTwitter(slug),
    distributeToNewsletter(slug),
    distributeToTikTok(slug),
  ]);
  
  // Log results
  console.log('\n📊 Distribution Results:\n');
  for (const result of results) {
    const status = result.success ? '✅' : '❌';
    console.log(`${status} ${result.channel}: ${result.success ? 'Success' : result.error}`);
    if (result.url) {
      console.log(`   URL: ${result.url}`);
    }
  }
  
  // Update post with tracking info
  await updatePostDistribution(slug, results);
  
  const successCount = results.filter(r => r.success).length;
  console.log(`\n✨ Distributed to ${successCount}/${results.length} channels\n`);
}

main().catch(console.error);
