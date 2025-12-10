'use client'

import { useState, useEffect } from 'react'
import {
  Bot,
  MessageSquare,
  Filter,
  Globe,
  DollarSign,
  Settings,
  Activity,
  Users,
  ArrowRight,
  CheckCircle,
  XCircle,
  Loader,
  Plus,
  Trash2,
  Edit
} from 'lucide-react'

interface Rule {
  id: string
  name: string
  keywords: string[]
  targetGroups: string[]
  priority: number
  translate: boolean
  targetLang?: string
  active: boolean
}

interface Message {
  id: string
  from: string
  content: string
  timestamp: string
  status: 'pending' | 'forwarded' | 'filtered' | 'failed'
  targetGroups: string[]
}

interface Stats {
  totalMessages: number
  forwarded: number
  filtered: number
  failed: number
}

export default function Home() {
  const [lang, setLang] = useState<'en' | 'de'>('en')
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'rules' | 'messages' | 'settings'>('dashboard')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [needsVerification, setNeedsVerification] = useState(false)

  const [rules, setRules] = useState<Rule[]>([
    {
      id: '1',
      name: 'Crypto News',
      keywords: ['BTC', 'ETH', 'crypto', 'blockchain'],
      targetGroups: ['Crypto Group', 'Trading Signals'],
      priority: 1,
      translate: true,
      targetLang: 'en',
      active: true
    }
  ])

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      from: 'John Doe',
      content: 'BTC price is rising! Great opportunity',
      timestamp: new Date().toISOString(),
      status: 'forwarded',
      targetGroups: ['Crypto Group']
    }
  ])

  const [stats, setStats] = useState<Stats>({
    totalMessages: 1247,
    forwarded: 892,
    filtered: 289,
    failed: 66
  })

  const t = {
    en: {
      title: 'Telegram Userbot Manager',
      subtitle: 'Multi-tenant bot with AI filtering, translation & USDT payments',
      connect: 'Connect Userbot',
      disconnect: 'Disconnect',
      phoneNumber: 'Phone Number',
      verificationCode: 'Verification Code',
      verify: 'Verify',
      dashboard: 'Dashboard',
      rules: 'Rules',
      messages: 'Messages',
      settings: 'Settings',
      totalMessages: 'Total Messages',
      forwarded: 'Forwarded',
      filtered: 'Filtered',
      failed: 'Failed',
      addRule: 'Add Rule',
      ruleName: 'Rule Name',
      keywords: 'Keywords',
      targetGroups: 'Target Groups',
      priority: 'Priority',
      translate: 'Auto-translate',
      targetLang: 'Target Language',
      active: 'Active',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      from: 'From',
      content: 'Content',
      timestamp: 'Timestamp',
      status: 'Status',
      actions: 'Actions',
      enterPhone: 'Enter your phone number with country code',
      enterCode: 'Enter the verification code sent to your Telegram',
      connecting: 'Connecting...',
      connected: 'Connected',
      notConnected: 'Not Connected'
    },
    de: {
      title: 'Telegram Userbot Manager',
      subtitle: 'Multi-Tenant-Bot mit KI-Filterung, Übersetzung & USDT-Zahlungen',
      connect: 'Userbot Verbinden',
      disconnect: 'Trennen',
      phoneNumber: 'Telefonnummer',
      verificationCode: 'Bestätigungscode',
      verify: 'Verifizieren',
      dashboard: 'Dashboard',
      rules: 'Regeln',
      messages: 'Nachrichten',
      settings: 'Einstellungen',
      totalMessages: 'Gesamte Nachrichten',
      forwarded: 'Weitergeleitet',
      filtered: 'Gefiltert',
      failed: 'Fehlgeschlagen',
      addRule: 'Regel Hinzufügen',
      ruleName: 'Regelname',
      keywords: 'Schlüsselwörter',
      targetGroups: 'Zielgruppen',
      priority: 'Priorität',
      translate: 'Auto-Übersetzen',
      targetLang: 'Zielsprache',
      active: 'Aktiv',
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      from: 'Von',
      content: 'Inhalt',
      timestamp: 'Zeitstempel',
      status: 'Status',
      actions: 'Aktionen',
      enterPhone: 'Geben Sie Ihre Telefonnummer mit Ländercode ein',
      enterCode: 'Geben Sie den an Ihr Telegram gesendeten Bestätigungscode ein',
      connecting: 'Verbinden...',
      connected: 'Verbunden',
      notConnected: 'Nicht Verbunden'
    }
  }

  const handleConnect = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setNeedsVerification(true)
      setLoading(false)
    }, 1000)
  }

  const handleVerify = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setConnected(true)
      setNeedsVerification(false)
      setLoading(false)
    }, 1500)
  }

  const handleDisconnect = () => {
    setConnected(false)
    setPhoneNumber('')
    setVerificationCode('')
    setNeedsVerification(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-xl font-bold">{t[lang].title}</h1>
                <p className="text-sm text-gray-400">{t[lang].subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
                className="px-3 py-1 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                {lang === 'en' ? '🇩🇪 DE' : '🇬🇧 EN'}
              </button>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-sm">{connected ? t[lang].connected : t[lang].notConnected}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {!connected ? (
          <div className="max-w-md mx-auto mt-20">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="text-center mb-6">
                <Bot className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">{t[lang].connect}</h2>
                <p className="text-gray-400">{needsVerification ? t[lang].enterCode : t[lang].enterPhone}</p>
              </div>

              {!needsVerification ? (
                <div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+49 123 456789"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 focus:outline-none mb-4"
                  />
                  <button
                    onClick={handleConnect}
                    disabled={loading || !phoneNumber}
                    className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader className="w-5 h-5 animate-spin" /> : null}
                    {loading ? t[lang].connecting : t[lang].connect}
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="12345"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 focus:outline-none mb-4"
                  />
                  <button
                    onClick={handleVerify}
                    disabled={loading || !verificationCode}
                    className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader className="w-5 h-5 animate-spin" /> : null}
                    {loading ? t[lang].connecting : t[lang].verify}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            {/* Navigation */}
            <nav className="mb-8 flex gap-2">
              {(['dashboard', 'rules', 'messages', 'settings'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  {t[lang][tab]}
                </button>
              ))}
            </nav>

            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 border border-blue-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <MessageSquare className="w-8 h-8" />
                      <span className="text-3xl font-bold">{stats.totalMessages}</span>
                    </div>
                    <p className="text-sm opacity-90">{t[lang].totalMessages}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 border border-green-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <CheckCircle className="w-8 h-8" />
                      <span className="text-3xl font-bold">{stats.forwarded}</span>
                    </div>
                    <p className="text-sm opacity-90">{t[lang].forwarded}</p>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-2xl p-6 border border-yellow-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <Filter className="w-8 h-8" />
                      <span className="text-3xl font-bold">{stats.filtered}</span>
                    </div>
                    <p className="text-sm opacity-90">{t[lang].filtered}</p>
                  </div>

                  <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 border border-red-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <XCircle className="w-8 h-8" />
                      <span className="text-3xl font-bold">{stats.failed}</span>
                    </div>
                    <p className="text-sm opacity-90">{t[lang].failed}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-500" />
                      Recent Activity
                    </h3>
                    <div className="space-y-3">
                      {messages.slice(0, 5).map((msg) => (
                        <div key={msg.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                          <div className="flex-1">
                            <p className="text-sm font-medium">{msg.from}</p>
                            <p className="text-xs text-gray-400 truncate">{msg.content}</p>
                          </div>
                          <div className={`ml-4 px-2 py-1 rounded text-xs ${
                            msg.status === 'forwarded' ? 'bg-green-600/20 text-green-400' :
                            msg.status === 'filtered' ? 'bg-yellow-600/20 text-yellow-400' :
                            msg.status === 'failed' ? 'bg-red-600/20 text-red-400' :
                            'bg-blue-600/20 text-blue-400'
                          }`}>
                            {msg.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Filter className="w-5 h-5 text-blue-500" />
                      Active Rules
                    </h3>
                    <div className="space-y-3">
                      {rules.filter(r => r.active).map((rule) => (
                        <div key={rule.id} className="p-3 bg-gray-900/50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-medium">{rule.name}</p>
                            <span className="px-2 py-0.5 rounded text-xs bg-blue-600/20 text-blue-400">
                              Priority {rule.priority}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">
                            {rule.keywords.slice(0, 3).join(', ')}
                            {rule.keywords.length > 3 ? '...' : ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rules */}
            {activeTab === 'rules' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">{t[lang].rules}</h2>
                  <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    {t[lang].addRule}
                  </button>
                </div>

                <div className="space-y-4">
                  {rules.map((rule) => (
                    <div key={rule.id} className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold">{rule.name}</h3>
                          <span className={`px-2 py-1 rounded text-xs ${
                            rule.active ? 'bg-green-600/20 text-green-400' : 'bg-gray-600/20 text-gray-400'
                          }`}>
                            {rule.active ? t[lang].active : 'Inactive'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-gray-800 rounded transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-red-600/20 text-red-400 rounded transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400 mb-1">{t[lang].keywords}:</p>
                          <div className="flex flex-wrap gap-1">
                            {rule.keywords.map((kw, i) => (
                              <span key={i} className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-gray-400 mb-1">{t[lang].targetGroups}:</p>
                          <div className="flex flex-wrap gap-1">
                            {rule.targetGroups.map((group, i) => (
                              <span key={i} className="px-2 py-1 bg-green-600/20 text-green-400 rounded text-xs">
                                {group}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-gray-400 mb-1">{t[lang].priority}: {rule.priority}</p>
                        </div>

                        {rule.translate && (
                          <div>
                            <p className="text-gray-400 mb-1">
                              {t[lang].translate}: {rule.targetLang?.toUpperCase()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {activeTab === 'messages' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-2xl font-bold mb-6">{t[lang].messages}</h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">{t[lang].from}</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">{t[lang].content}</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">{t[lang].timestamp}</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">{t[lang].status}</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">{t[lang].targetGroups}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((msg) => (
                        <tr key={msg.id} className="border-b border-gray-800 hover:bg-gray-900/50">
                          <td className="py-3 px-4 text-sm">{msg.from}</td>
                          <td className="py-3 px-4 text-sm max-w-xs truncate">{msg.content}</td>
                          <td className="py-3 px-4 text-sm text-gray-400">
                            {new Date(msg.timestamp).toLocaleString()}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-xs ${
                              msg.status === 'forwarded' ? 'bg-green-600/20 text-green-400' :
                              msg.status === 'filtered' ? 'bg-yellow-600/20 text-yellow-400' :
                              msg.status === 'failed' ? 'bg-red-600/20 text-red-400' :
                              'bg-blue-600/20 text-blue-400'
                            }`}>
                              {msg.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm">
                            <div className="flex flex-wrap gap-1">
                              {msg.targetGroups.map((group, i) => (
                                <span key={i} className="px-2 py-0.5 bg-gray-700 rounded text-xs">
                                  {group}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-2xl font-bold mb-6">{t[lang].settings}</h2>

                <div className="space-y-6">
                  <div className="p-4 bg-gray-900/50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-500" />
                      Account
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">{t[lang].phoneNumber}</label>
                        <input
                          type="text"
                          value={phoneNumber}
                          disabled
                          className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700"
                        />
                      </div>
                      <button
                        onClick={handleDisconnect}
                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
                      >
                        {t[lang].disconnect}
                      </button>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-900/50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-blue-500" />
                      Translation Settings
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Default Target Language</label>
                        <select className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700">
                          <option value="en">English</option>
                          <option value="de">Deutsch</option>
                          <option value="es">Español</option>
                          <option value="fr">Français</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-900/50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-blue-500" />
                      Payment Settings (USDT BEP20)
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Wallet Address</label>
                        <input
                          type="text"
                          placeholder="0x..."
                          className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700"
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-600/10 border border-green-600/20 rounded-lg">
                        <span className="text-sm">Balance</span>
                        <span className="text-lg font-bold text-green-400">$150.00 USDT</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
