'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';

interface Settings {
  homepage_title: string;
  homepage_subtitle: string;
  homepage_description: string;
  homepage_bio: string;
  about_title: string;
  about_content: string;
  projects_intro: string;
}

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    homepage_title: '',
    homepage_subtitle: '',
    homepage_description: '',
    homepage_bio: '',
    about_title: '',
    about_content: '',
    projects_intro: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    checkAuth();
    fetchSettings();
  }, []);

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/admin/login');
    }
  }

  async function fetchSettings() {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        setMessage('Please log in again.');
        router.push('/admin/login');
        return;
      }

      for (const [key, value] of Object.entries(settings)) {
        const response = await fetch('/api/settings', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify({ key, value }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `Failed to update ${key}`);
        }
      }
      setMessage('Settings saved successfully!');
    } catch (error) {
      setMessage('Error saving settings. Please try again.');
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/admin/login');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mx-auto"></div>
          <p className="mt-4 text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-slate-800 bg-slate-900/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="font-mono text-xl font-semibold text-primary-400">
              Admin Dashboard
            </h1>
            <div className="flex gap-4">
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="text-slate-300 hover:text-primary-400 transition-colors"
              >
                Posts
              </button>
              <button
                onClick={() => router.push('/admin/dashboard/settings')}
                className="text-primary-400"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="text-slate-300 hover:text-red-400 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-8">Site Settings</h2>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.includes('Error')
                ? 'bg-red-900/20 text-red-400 border border-red-800'
                : 'bg-green-900/20 text-green-400 border border-green-800'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-slate-900 rounded-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-primary-400 mb-4">
              Homepage Content
            </h3>

            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={settings.homepage_title}
                onChange={(e) =>
                  setSettings({ ...settings, homepage_title: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Subtitle</label>
              <input
                type="text"
                value={settings.homepage_subtitle}
                onChange={(e) =>
                  setSettings({ ...settings, homepage_subtitle: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={settings.homepage_description}
                onChange={(e) =>
                  setSettings({ ...settings, homepage_description: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                value={settings.homepage_bio}
                onChange={(e) =>
                  setSettings({ ...settings, homepage_bio: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>
          </div>

          <div className="bg-slate-900 rounded-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-primary-400 mb-4">
              About Page Content
            </h3>

            <div>
              <label className="block text-sm font-medium mb-2">
                Page Title
              </label>
              <input
                type="text"
                value={settings.about_title}
                onChange={(e) =>
                  setSettings({ ...settings, about_title: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Content (JSON format)
              </label>
              <textarea
                value={settings.about_content}
                onChange={(e) =>
                  setSettings({ ...settings, about_content: e.target.value })
                }
                rows={10}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 font-mono text-sm"
              />
              <p className="mt-2 text-sm text-slate-400">
                Format: {`{"sections": [{"title": "...", "content": "..."}, ...]}`}
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-primary-400 mb-4">
              Projects Page Content
            </h3>

            <div>
              <label className="block text-sm font-medium mb-2">
                Intro Text
              </label>
              <textarea
                value={settings.projects_intro}
                onChange={(e) =>
                  setSettings({ ...settings, projects_intro: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
