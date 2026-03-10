'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

interface Message {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied'
  created_at: string
  updated_at: string
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [filter, setFilter] = useState<'all' | 'new' | 'read' | 'replied'>('all')
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey)
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        window.location.href = '/admin/login'
        return
      }

      const response = await fetch('/api/messages', {
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages)
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateMessageStatus = async (id: string, status: 'new' | 'read' | 'replied') => {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey)
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) return

      const response = await fetch('/api/messages', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status }),
      })

      if (response.ok) {
        setMessages(prev =>
          prev.map(msg => msg.id === id ? { ...msg, status } : msg)
        )
        if (selectedMessage?.id === id) {
          setSelectedMessage({ ...selectedMessage, status })
        }
      }
    } catch (error) {
      console.error('Error updating message:', error)
    }
  }

  const handleSendReply = async () => {
    if (!selectedMessage || !replyText.trim()) return

    setSending(true)
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey)
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        alert('Session expired. Please log in again.')
        window.location.href = '/admin/login'
        return
      }

      const response = await fetch('/api/messages/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: selectedMessage.email,
          subject: `Re: ${selectedMessage.subject}`,
          message: replyText,
          messageId: selectedMessage.id,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send email')
      }

      setMessages(prev =>
        prev.map(msg => msg.id === selectedMessage.id ? { ...msg, status: 'replied' } : msg)
      )
      setSelectedMessage({ ...selectedMessage, status: 'replied' })
      setShowReplyForm(false)
      setReplyText('')
      alert('Email sent successfully!')
    } catch (error) {
      console.error('Error sending reply:', error)
      alert(error instanceof Error ? error.message : 'Failed to send email')
    } finally {
      setSending(false)
    }
  }

  const filteredMessages = messages.filter(msg =>
    filter === 'all' ? true : msg.status === filter
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'read': return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'replied': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const statusCounts = {
    all: messages.length,
    new: messages.filter(m => m.status === 'new').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading messages...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Messages</h1>
          <p className="text-gray-600">Manage contact form submissions</p>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-black'
            }`}
            style={{ borderRadius: '6px' }}
          >
            All ({statusCounts.all})
          </button>
          <button
            onClick={() => setFilter('new')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === 'new'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-black'
            }`}
            style={{ borderRadius: '6px' }}
          >
            New ({statusCounts.new})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === 'read'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-black'
            }`}
            style={{ borderRadius: '6px' }}
          >
            Read ({statusCounts.read})
          </button>
          <button
            onClick={() => setFilter('replied')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === 'replied'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-black'
            }`}
            style={{ borderRadius: '6px' }}
          >
            Replied ({statusCounts.replied})
          </button>
        </div>

        {filteredMessages.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center" style={{ borderRadius: '8px' }}>
            <p className="text-gray-500">No messages found</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {filteredMessages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => {
                    setSelectedMessage(message)
                    if (message.status === 'new') {
                      updateMessageStatus(message.id, 'read')
                    }
                  }}
                  className={`bg-white border p-6 cursor-pointer transition-all hover:shadow-md ${
                    selectedMessage?.id === message.id
                      ? 'border-black shadow-sm'
                      : 'border-gray-200'
                  }`}
                  style={{ borderRadius: '8px' }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-black mb-1">{message.subject}</h3>
                      <p className="text-sm text-gray-600">From: {message.name}</p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-medium border ${getStatusColor(message.status)}`}
                      style={{ borderRadius: '4px' }}
                    >
                      {message.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{message.message}</p>
                  <div className="text-xs text-gray-500">
                    {new Date(message.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:sticky lg:top-8 lg:h-fit">
              {selectedMessage ? (
                <div className="bg-white border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
                  <div className="flex items-start justify-between mb-6">
                    <h2 className="text-2xl font-bold text-black">{selectedMessage.subject}</h2>
                    <span
                      className={`px-3 py-1 text-xs font-medium border ${getStatusColor(selectedMessage.status)}`}
                      style={{ borderRadius: '4px' }}
                    >
                      {selectedMessage.status}
                    </span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">From</div>
                      <div className="text-black font-medium">{selectedMessage.name}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Email</div>
                      <a
                        href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                        className="text-black hover:underline font-medium"
                      >
                        {selectedMessage.email}
                      </a>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Date</div>
                      <div className="text-gray-700">
                        {new Date(selectedMessage.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Message</div>
                    <div className="bg-gray-50 border border-gray-200 p-4 text-gray-700 whitespace-pre-wrap" style={{ borderRadius: '6px' }}>
                      {selectedMessage.message}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
                    {!showReplyForm ? (
                      <>
                        <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Actions</div>
                        <button
                          onClick={() => setShowReplyForm(true)}
                          className="w-full px-4 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors"
                          style={{ borderRadius: '6px' }}
                        >
                          Reply to Sender
                        </button>
                        <a
                          href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                          className="w-full px-4 py-3 bg-white hover:bg-gray-50 text-gray-700 text-center border border-gray-200 hover:border-black font-medium transition-colors"
                          style={{ borderRadius: '6px' }}
                        >
                          Open in Email Client
                        </a>

                        <div className="text-xs font-semibold text-gray-500 mb-1 mt-3 uppercase tracking-wide">Update Status</div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateMessageStatus(selectedMessage.id, 'new')}
                            disabled={selectedMessage.status === 'new'}
                            className="flex-1 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-black text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ borderRadius: '6px' }}
                          >
                            New
                          </button>
                          <button
                            onClick={() => updateMessageStatus(selectedMessage.id, 'read')}
                            disabled={selectedMessage.status === 'read'}
                            className="flex-1 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-black text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ borderRadius: '6px' }}
                          >
                            Read
                          </button>
                          <button
                            onClick={() => updateMessageStatus(selectedMessage.id, 'replied')}
                            disabled={selectedMessage.status === 'replied'}
                            className="flex-1 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-black text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ borderRadius: '6px' }}
                          >
                            Replied
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Compose Reply</div>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Reply to: {selectedMessage.email}
                            </label>
                            <textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder="Type your reply here..."
                              rows={8}
                              className="w-full px-4 py-3 bg-white border border-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black resize-none transition-all"
                              style={{ borderRadius: '6px' }}
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={handleSendReply}
                              disabled={sending || !replyText.trim()}
                              className="flex-1 px-4 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              style={{ borderRadius: '6px' }}
                            >
                              {sending ? 'Sending...' : 'Send Reply'}
                            </button>
                            <button
                              onClick={() => {
                                setShowReplyForm(false)
                                setReplyText('')
                              }}
                              className="px-4 py-3 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-black font-medium transition-colors"
                              style={{ borderRadius: '6px' }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-gray-200 p-12 text-center" style={{ borderRadius: '8px' }}>
                  <p className="text-gray-500">Select a message to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
