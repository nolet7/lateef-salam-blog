import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function migratePost(filePath: string, authorId: string) {
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  const slug = path.basename(filePath, '.mdx');

  const postData = {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    content,
    tags: data.tags || [],
    published: true,
    author_id: authorId,
  };

  const { error } = await supabase
    .from('blog_posts')
    .upsert(postData, { onConflict: 'slug' });

  if (error) {
    console.error(`Error migrating ${slug}:`, error.message);
  } else {
    console.log(`Migrated: ${slug}`);
  }
}

async function main() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error('Not authenticated. Please sign in first.');
    return;
  }

  const contentDir = path.join(process.cwd(), 'content', 'blog');
  const files = fs.readdirSync(contentDir).filter(file => file.endsWith('.mdx'));

  console.log(`Found ${files.length} posts to migrate...`);

  for (const file of files) {
    await migratePost(path.join(contentDir, file), user.id);
  }

  console.log('Migration complete!');
}

main();
