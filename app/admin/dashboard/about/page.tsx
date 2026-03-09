'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface AboutSection {
  id: string;
  title: string;
  content: string;
  order_index: number;
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  order_index: number;
}

interface Skill {
  id: string;
  category: string;
  items: string[];
  order_index: number;
}

export default function AboutEditor() {
  const [sections, setSections] = useState<AboutSection[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState<'sections' | 'certifications' | 'skills'>('sections');
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/admin/login');
      return;
    }
    setUser(user);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [sectionsRes, certsRes, skillsRes] = await Promise.all([
        supabase.from('about_sections').select('*').order('order_index'),
        supabase.from('certifications').select('*').order('order_index'),
        supabase.from('skills').select('*').order('order_index'),
      ]);

      if (sectionsRes.error) throw sectionsRes.error;
      if (certsRes.error) throw certsRes.error;
      if (skillsRes.error) throw skillsRes.error;

      setSections(sectionsRes.data || []);
      setCertifications(certsRes.data || []);
      setSkills(skillsRes.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const handleSaveSection = async (section: AboutSection) => {
    try {
      if (section.id.startsWith('new-')) {
        const { error } = await supabase
          .from('about_sections')
          .insert([{ title: section.title, content: section.content, order_index: section.order_index }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('about_sections')
          .update({ title: section.title, content: section.content, order_index: section.order_index, updated_at: new Date().toISOString() })
          .eq('id', section.id);
        if (error) throw error;
      }
      setSuccess('Section saved successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteSection = async (id: string) => {
    if (!confirm('Are you sure you want to delete this section?')) return;
    try {
      const { error } = await supabase.from('about_sections').delete().eq('id', id);
      if (error) throw error;
      setSuccess('Section deleted successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSaveCertification = async (cert: Certification) => {
    try {
      if (cert.id.startsWith('new-')) {
        const { error } = await supabase
          .from('certifications')
          .insert([{ name: cert.name, issuer: cert.issuer, order_index: cert.order_index }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('certifications')
          .update({ name: cert.name, issuer: cert.issuer, order_index: cert.order_index, updated_at: new Date().toISOString() })
          .eq('id', cert.id);
        if (error) throw error;
      }
      setSuccess('Certification saved successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteCertification = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certification?')) return;
    try {
      const { error } = await supabase.from('certifications').delete().eq('id', id);
      if (error) throw error;
      setSuccess('Certification deleted successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSaveSkill = async (skill: Skill) => {
    try {
      if (skill.id.startsWith('new-')) {
        const { error } = await supabase
          .from('skills')
          .insert([{ category: skill.category, items: skill.items, order_index: skill.order_index }]);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('skills')
          .update({ category: skill.category, items: skill.items, order_index: skill.order_index, updated_at: new Date().toISOString() })
          .eq('id', skill.id);
        if (error) throw error;
      }
      setSuccess('Skill saved successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill category?')) return;
    try {
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) throw error;
      setSuccess('Skill category deleted successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const addNewSection = () => {
    setSections([...sections, { id: `new-${Date.now()}`, title: '', content: '', order_index: sections.length }]);
  };

  const addNewCertification = () => {
    setCertifications([...certifications, { id: `new-${Date.now()}`, name: '', issuer: '', order_index: certifications.length }]);
  };

  const addNewSkill = () => {
    setSkills([...skills, { id: `new-${Date.now()}`, category: '', items: [], order_index: skills.length }]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
              <div className="flex space-x-4">
                <Link
                  href="/admin/dashboard"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Posts
                </Link>
                <Link
                  href="/admin/dashboard/projects"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Projects
                </Link>
                <Link
                  href="/admin/dashboard/about"
                  className="text-blue-600 dark:text-blue-400 px-3 py-2 rounded-md text-sm font-medium"
                >
                  About
                </Link>
                <Link
                  href="/admin/dashboard/users"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Users
                </Link>
                <Link
                  href="/admin/dashboard/settings"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Settings
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</span>
              <button
                onClick={handleSignOut}
                className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit About Page</h2>

          {error && (
            <div className="mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-200 px-4 py-3 rounded">
              {success}
            </div>
          )}

          <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('sections')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'sections'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Sections
              </button>
              <button
                onClick={() => setActiveTab('certifications')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'certifications'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Certifications
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'skills'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Skills
              </button>
            </nav>
          </div>

          {activeTab === 'sections' && (
            <div className="space-y-6">
              <button
                onClick={addNewSection}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add Section
              </button>
              {sections.map((section, index) => (
                <SectionEditor
                  key={section.id}
                  section={section}
                  onSave={handleSaveSection}
                  onDelete={handleDeleteSection}
                  onChange={(updated) => {
                    const newSections = [...sections];
                    newSections[index] = updated;
                    setSections(newSections);
                  }}
                />
              ))}
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="space-y-6">
              <button
                onClick={addNewCertification}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add Certification
              </button>
              {certifications.map((cert, index) => (
                <CertificationEditor
                  key={cert.id}
                  certification={cert}
                  onSave={handleSaveCertification}
                  onDelete={handleDeleteCertification}
                  onChange={(updated) => {
                    const newCerts = [...certifications];
                    newCerts[index] = updated;
                    setCertifications(newCerts);
                  }}
                />
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              <button
                onClick={addNewSkill}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add Skill Category
              </button>
              {skills.map((skill, index) => (
                <SkillEditor
                  key={skill.id}
                  skill={skill}
                  onSave={handleSaveSkill}
                  onDelete={handleDeleteSkill}
                  onChange={(updated) => {
                    const newSkills = [...skills];
                    newSkills[index] = updated;
                    setSkills(newSkills);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SectionEditor({ section, onSave, onDelete, onChange }: {
  section: AboutSection;
  onSave: (section: AboutSection) => void;
  onDelete: (id: string) => void;
  onChange: (section: AboutSection) => void;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Title
          </label>
          <input
            type="text"
            value={section.title}
            onChange={(e) => onChange({ ...section, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Content
          </label>
          <textarea
            value={section.content}
            onChange={(e) => onChange({ ...section, content: e.target.value })}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onSave(section)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Save
          </button>
          {!section.id.startsWith('new-') && (
            <button
              onClick={() => onDelete(section.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CertificationEditor({ certification, onSave, onDelete, onChange }: {
  certification: Certification;
  onSave: (cert: Certification) => void;
  onDelete: (id: string) => void;
  onChange: (cert: Certification) => void;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Certification Name
          </label>
          <input
            type="text"
            value={certification.name}
            onChange={(e) => onChange({ ...certification, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Issuer
          </label>
          <input
            type="text"
            value={certification.issuer}
            onChange={(e) => onChange({ ...certification, issuer: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onSave(certification)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Save
          </button>
          {!certification.id.startsWith('new-') && (
            <button
              onClick={() => onDelete(certification.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SkillEditor({ skill, onSave, onDelete, onChange }: {
  skill: Skill;
  onSave: (skill: Skill) => void;
  onDelete: (id: string) => void;
  onChange: (skill: Skill) => void;
}) {
  const [newItem, setNewItem] = useState('');

  const addItem = () => {
    if (newItem.trim()) {
      onChange({ ...skill, items: [...skill.items, newItem.trim()] });
      setNewItem('');
    }
  };

  const removeItem = (index: number) => {
    onChange({ ...skill, items: skill.items.filter((_, i) => i !== index) });
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <input
            type="text"
            value={skill.category}
            onChange={(e) => onChange({ ...skill, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Skills
          </label>
          <div className="flex space-x-2 mb-2">
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addItem()}
              placeholder="Add a skill"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
            <button
              onClick={addItem}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skill.items.map((item, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
              >
                {item}
                <button
                  onClick={() => removeItem(index)}
                  className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onSave(skill)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Save
          </button>
          {!skill.id.startsWith('new-') && (
            <button
              onClick={() => onDelete(skill.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
