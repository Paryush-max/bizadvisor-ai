'use client'

import { useState, useEffect, useRef } from 'react'

const NAV_ITEMS = [
  { icon: '💬', label: 'Chat',    id: 'chat' },
  { icon: '🕐', label: 'History', id: 'history' },
  { icon: '📚', label: 'Library', id: 'library' },
]

const SUGGESTIONS = [
  { icon: '✨', text: 'Explain quantum computing' },
  { icon: '💻', text: 'Help me write code' },
  { icon: '📈', text: 'Business strategy ideas' },
]

// ── Smooth animated gradient orb (CSS only, zero lag) ──────
function GradientOrb() {
  return (
    <div style={{
      position: 'relative',
      width: 200,
      height: 200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Outer slow-spin ring */}
      <div style={{
        position: 'absolute',
        width: 200, height: 200,
        borderRadius: '50%',
        background: 'conic-gradient(from 0deg, #00f5ff, #7c3aed, #f472b6, #06ffa5, #00f5ff)',
        animation: 'spin 6s linear infinite',
        opacity: 0.85,
      }} />
      {/* Middle ring opposite spin */}
      <div style={{
        position: 'absolute',
        width: 160, height: 160,
        borderRadius: '50%',
        background: 'conic-gradient(from 180deg, #7c3aed, #00f5ff, #f472b6, #818cf8, #7c3aed)',
        animation: 'spin 4s linear infinite reverse',
        opacity: 0.7,
      }} />
      {/* Inner dark circle to create ring effect */}
      <div style={{
        position: 'absolute',
        width: 110, height: 110,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #0d0b20 60%, #1a0a3a 100%)',
        zIndex: 2,
      }} />
      {/* Center glowing dot */}
      <div style={{
        position: 'absolute',
        width: 28, height: 28,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #ffffff 0%, #00f5ff 50%, transparent 100%)',
        animation: 'pulse 2s ease-in-out infinite',
        zIndex: 3,
      }} />

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1);   opacity: 0.9; }
          50%       { transform: scale(1.4); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.2; }
        }
        .fade-in-up  { animation: fade-in-up 0.4s ease forwards; }
        .typing-dot  { animation: blink 1s ease-in-out infinite; display: inline-block; }
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
      `}</style>
    </div>
  )
}

// ── Main Page ───────────────────────────────────────────────
export default function Home() {
  const [activeNav, setActiveNav] = useState('chat')
  const [messages,  setMessages]  = useState([])
  const [input,     setInput]     = useState('')
  const [loading,   setLoading]   = useState(false)
  const [aiAnswer,  setAiAnswer]  = useState(
    "Ask me anything about business, strategy, or technology."
  )

  const sendMessage = (text) => {
    const msg = text || input
    if (!msg.trim()) return
    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      const reply = {
        role: 'ai',
        text: `You asked: "${msg}". In Phase 2 we connect real Gemini AI for full business consultant responses!`,
      }
      setMessages(prev => [...prev, reply])
      setAiAnswer(reply.text)
      setLoading(false)
    }, 1500)
  }

  const handleKey = (e) => { if (e.key === 'Enter') sendMessage() }

  return (
    <div style={s.shell}>

      {/* LEFT SIDEBAR */}
      <aside style={s.sidebar}>
        <div style={s.brand}>
          <div style={s.brandIcon}>A</div>
          <div style={s.brandName}><span style={{color:'#00f5ff'}}>AI</span> Consultant</div>
        </div>
        <nav style={{padding:'8px 0'}}>
          {NAV_ITEMS.map(item => (
            <div key={item.id}
              style={{...s.navItem, ...(activeNav===item.id ? s.navActive : {})}}
              onClick={() => setActiveNav(item.id)}>
              <span>{item.icon}</span><span>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={s.sidebarBottom}>
          <div style={s.upgradeCard}>
            <div style={{fontSize:11,fontWeight:600,color:'#f0d060',marginBottom:4}}>👑 Upgrade to Pro</div>
            <div style={{fontSize:10,color:'#888',lineHeight:1.5,marginBottom:8}}>Unlock advanced AI models and priority support.</div>
            <button style={s.upgradeBtn}>Upgrade Now</button>
          </div>
        </div>
      </aside>

      {/* CENTER */}
      <main style={s.main}>
        <div style={s.topbar}>
          <button style={s.subBtn}>👑 Subscribe</button>
          <div style={s.userPill}>
            <div style={s.avatar}>JD</div>
            <div>
              <div style={{fontSize:12,fontWeight:500,color:'#ddd'}}>John Doe</div>
              <div style={{fontSize:10,color:'#666'}}>Pro Plan</div>
            </div>
            <span style={{fontSize:11,color:'#555'}}>▾</span>
          </div>
        </div>

        <div style={s.chatArea}>
          {messages.length === 0 ? (
            <div style={s.hero} className="fade-in-up">
              <GradientOrb />
              <h1 style={s.heroTitle}>How can I help you today?</h1>
              <p style={s.heroSub}>Ask anything, get intelligent answers.</p>
              <div style={s.chips}>
                {SUGGESTIONS.map((sg, i) => (
                  <button key={i} style={s.chip} onClick={() => sendMessage(sg.text)}>
                    {sg.icon} {sg.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={s.messages}>
              {messages.map((msg, i) => (
                <div key={i} className="fade-in-up" style={{
                  ...s.msgRow,
                  justifyContent: msg.role==='user' ? 'flex-end' : 'flex-start',
                }}>
                  {msg.role==='ai'   && <div style={s.msgAvatar}>A</div>}
                  <div style={{...s.bubble, ...(msg.role==='user' ? s.bubbleUser : s.bubbleAi)}}>
                    {msg.text}
                  </div>
                  {msg.role==='user' && <div style={s.msgAvatar}>JD</div>}
                </div>
              ))}
              {loading && (
                <div style={{...s.msgRow, justifyContent:'flex-start'}}>
                  <div style={s.msgAvatar}>A</div>
                  <div style={s.bubbleAi}>
                    <span className="typing-dot">●</span>{' '}
                    <span className="typing-dot">●</span>{' '}
                    <span className="typing-dot">●</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div style={s.inputZone}>
          <div style={s.inputBar}>
            <span style={{fontSize:18,cursor:'pointer',flexShrink:0}}>🎙</span>
            <input style={s.input} placeholder="Type your message or question..."
              value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey}/>
            <button style={s.sendBtn} onClick={()=>sendMessage()}>➤</button>
          </div>
        </div>
      </main>

      {/* RIGHT PANEL */}
      <aside style={s.rightPanel}>
        <div style={s.answerSection}>
          <div style={s.panelTitle}>✦ AI Answer</div>
          <div style={s.answerBox}>
            <p style={{fontSize:12,color:'#aaa',lineHeight:1.7,marginBottom:10}}>{aiAnswer}</p>
            <div style={{display:'flex',gap:8}}>
              {['⧉','👍','👎'].map((icon,i)=>(
                <button key={i} style={s.actionBtn}>{icon}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={s.historySection}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
            <span style={s.panelTitle}>Current Chat</span>
            <button style={{fontSize:11,color:'#555',background:'transparent',border:'none',cursor:'pointer'}}
              onClick={()=>{setMessages([]);setAiAnswer("Ask me anything about business, strategy, or technology.")}}>
              🗑 Clear
            </button>
          </div>
          {messages.length===0 && <p style={{fontSize:12,color:'#444'}}>No messages yet.</p>}
          {messages.filter(m=>m.role==='user').map((m,i)=>(
            <div key={i} style={s.historyItem}>
              <span style={{fontSize:12,color:'#888'}}>{m.text.length>26?m.text.slice(0,26)+'…':m.text}</span>
              <span style={{fontSize:10,color:'#444'}}>{new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

const s = {
  shell:         {display:'flex',height:'100vh',background:'#050510',fontFamily:"'Inter',sans-serif",color:'#e0e0f0',overflow:'hidden'},
  sidebar:       {width:180,background:'#080818',borderRight:'1px solid rgba(0,245,255,0.08)',display:'flex',flexDirection:'column',flexShrink:0},
  brand:         {display:'flex',alignItems:'center',gap:10,padding:'20px 16px 16px',borderBottom:'1px solid rgba(0,245,255,0.08)'},
  brandIcon:     {width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,#00f5ff,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:700,color:'#fff',flexShrink:0},
  brandName:     {fontSize:14,fontWeight:600,color:'#e0e0f0'},
  navItem:       {display:'flex',alignItems:'center',gap:10,padding:'10px 16px',fontSize:13,color:'#666',cursor:'pointer',margin:'2px 8px',borderRadius:8},
  navActive:     {color:'#00f5ff',background:'rgba(0,245,255,0.08)',border:'1px solid rgba(0,245,255,0.2)'},
  sidebarBottom: {marginTop:'auto',padding:12},
  upgradeCard:   {background:'linear-gradient(135deg,rgba(0,245,255,0.08),rgba(124,58,237,0.12))',border:'1px solid rgba(0,245,255,0.15)',borderRadius:10,padding:12},
  upgradeBtn:    {width:'100%',background:'linear-gradient(135deg,#00f5ff,#7c3aed)',border:'none',borderRadius:6,padding:'7px 0',fontSize:11,fontWeight:600,color:'#fff',cursor:'pointer'},
  main:          {flex:1,display:'flex',flexDirection:'column',minWidth:0,borderRight:'1px solid rgba(0,245,255,0.06)'},
  topbar:        {display:'flex',alignItems:'center',justifyContent:'flex-end',padding:'12px 20px',borderBottom:'1px solid rgba(0,245,255,0.06)',gap:10,flexShrink:0},
  subBtn:        {background:'transparent',border:'1px solid rgba(124,58,237,0.5)',borderRadius:20,padding:'6px 16px',fontSize:12,color:'#a78bfa',cursor:'pointer'},
  userPill:      {display:'flex',alignItems:'center',gap:8,background:'rgba(0,245,255,0.04)',border:'1px solid rgba(0,245,255,0.1)',borderRadius:20,padding:'5px 12px 5px 5px',cursor:'pointer'},
  avatar:        {width:26,height:26,borderRadius:'50%',background:'linear-gradient(135deg,#00f5ff,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,color:'#fff',fontWeight:600},
  chatArea:      {flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',overflow:'hidden'},
  hero:          {display:'flex',flexDirection:'column',alignItems:'center',gap:12,padding:16},
  heroTitle:     {fontSize:24,fontWeight:500,color:'#e8e8f8',textAlign:'center'},
  heroSub:       {fontSize:13,color:'#555',textAlign:'center'},
  chips:         {display:'flex',gap:8,flexWrap:'wrap',justifyContent:'center',marginTop:4},
  chip:          {background:'rgba(0,245,255,0.05)',border:'1px solid rgba(0,245,255,0.15)',borderRadius:20,padding:'7px 14px',fontSize:12,color:'#88ccdd',cursor:'pointer',display:'flex',alignItems:'center',gap:6},
  messages:      {width:'100%',flex:1,overflowY:'auto',padding:'20px 24px',display:'flex',flexDirection:'column',gap:14},
  msgRow:        {display:'flex',alignItems:'flex-start',gap:10},
  msgAvatar:     {width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,#00f5ff,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:600,color:'#fff',flexShrink:0},
  bubble:        {maxWidth:'70%',padding:'10px 14px',borderRadius:12,fontSize:13,lineHeight:1.6},
  bubbleAi:      {background:'rgba(0,245,255,0.05)',border:'1px solid rgba(0,245,255,0.12)',color:'#c0e8f0',borderRadius:'4px 12px 12px 12px'},
  bubbleUser:    {background:'rgba(124,58,237,0.15)',border:'1px solid rgba(124,58,237,0.3)',color:'#e0d8ff',borderRadius:'12px 4px 12px 12px'},
  inputZone:     {padding:'12px 20px 16px',flexShrink:0,borderTop:'1px solid rgba(0,245,255,0.06)'},
  inputBar:      {display:'flex',alignItems:'center',gap:10,background:'rgba(0,245,255,0.04)',border:'1px solid rgba(0,245,255,0.12)',borderRadius:12,padding:'8px 10px'},
  input:         {flex:1,background:'transparent',border:'none',outline:'none',fontSize:13,color:'#c0e8f0',fontFamily:"'Inter',sans-serif"},
  sendBtn:       {width:34,height:34,borderRadius:8,background:'linear-gradient(135deg,#00f5ff,#7c3aed)',border:'none',color:'#fff',fontSize:14,cursor:'pointer',flexShrink:0},
  rightPanel:    {width:260,background:'#080818',display:'flex',flexDirection:'column',flexShrink:0,overflow:'hidden'},
  answerSection: {padding:16,borderBottom:'1px solid rgba(0,245,255,0.06)'},
  panelTitle:    {fontSize:13,fontWeight:600,color:'#00f5ff',marginBottom:10},
  answerBox:     {background:'rgba(0,245,255,0.03)',border:'1px solid rgba(0,245,255,0.08)',borderRadius:10,padding:12},
  actionBtn:     {width:28,height:28,borderRadius:6,background:'rgba(0,245,255,0.05)',border:'1px solid rgba(0,245,255,0.1)',cursor:'pointer',fontSize:12,color:'#555'},
  historySection:{padding:16,flex:1,overflowY:'auto'},
  historyItem:   {display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid rgba(255,255,255,0.04)',cursor:'pointer'},
}