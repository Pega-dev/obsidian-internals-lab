# Animated React Components

## 1. Gradient Text

```react
function App() {
  return (
    <>
      <style>{`
        @keyframes gradient-shift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .grad-text {
          background: linear-gradient(270deg, #ff6ec7, #ff9a3c, #ffe44d, #4dffa6, #4dc8ff, #b44dff);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 4s ease infinite;
          font-size: 2.4rem;
          font-weight: 800;
          font-family: sans-serif;
          letter-spacing: -1px;
        }
      `}</style>
      <h1 className="grad-text">Hello, Obsidian ✦</h1>
    </>
  );
}
```

---

## 2. Bouncing Colour Boxes

```react
function App() {
  const colors = ['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#da77f2'];
  return (
    <>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50%       { transform: translateY(-28px) scale(1.15); }
        }
      `}</style>
      <div style={{ display: 'flex', gap: 14, padding: 16 }}>
        {colors.map((c, i) => (
          <div key={i} style={{
            width: 48, height: 48,
            borderRadius: 12,
            background: c,
            boxShadow: `0 6px 24px ${c}99`,
            animation: `bounce 1s ease-in-out ${i * 0.15}s infinite`,
          }} />
        ))}
      </div>
    </>
  );
}
```

---

## 3. Typewriter

```react
function App() {
  const lines = ['Hello, World!', 'React in Obsidian.', 'Pretty cool, right?'];
  const [lineIdx, setLineIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = lines[lineIdx];
    const delay = deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!deleting && text.length < target.length) {
        setText(target.slice(0, text.length + 1));
      } else if (!deleting && text.length === target.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && text.length > 0) {
        setText(text.slice(0, -1));
      } else {
        setDeleting(false);
        setLineIdx((lineIdx + 1) % lines.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, lineIdx]);

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .cursor { animation: blink 0.8s step-start infinite; }
      `}</style>
      <p style={{
        fontFamily: 'monospace', fontSize: '1.5rem',
        color: '#4dc8ff', minHeight: '2rem',
        margin: 0, padding: 8,
      }}>
        {text}<span className="cursor">|</span>
      </p>
    </>
  );
}
```

---

## 4. Neon Glow Buttons

```react
function GlowBtn({ label, color }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? color : 'transparent',
        color: hover ? '#000' : color,
        border: `2px solid ${color}`,
        borderRadius: 8,
        padding: '10px 24px',
        fontFamily: 'sans-serif',
        fontWeight: 700,
        fontSize: '1rem',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        boxShadow: hover ? `0 0 18px ${color}, 0 0 40px ${color}88` : `0 0 6px ${color}66`,
        textShadow: hover ? 'none' : `0 0 8px ${color}`,
      }}
    >
      {label}
    </button>
  );
}

function App() {
  const btns = [
    { label: 'Neon Pink',  color: '#ff6ec7' },
    { label: 'Cyber Blue', color: '#4dc8ff' },
    { label: 'Acid Green', color: '#4dffa6' },
    { label: 'Volt',       color: '#ffe44d' },
  ];
  return (
    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', padding: 8, background: '#111', borderRadius: 12 }}>
      {btns.map(b => <GlowBtn key={b.label} {...b} />)}
    </div>
  );
}
```

---

## 5. Animated Progress Bars

```react
function Bar({ label, color, target, delay }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const step = () => setPct(p => p < target ? Math.min(p + 1, target) : target);
      const id = setInterval(step, 12);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ marginBottom: 14, fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13, color: '#ccc' }}>
        <span>{label}</span><span>{pct}%</span>
      </div>
      <div style={{ background: '#333', borderRadius: 999, overflow: 'hidden', height: 12 }}>
        <div style={{
          width: `${pct}%`, height: '100%',
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: 999,
          boxShadow: `0 0 8px ${color}`,
          transition: 'width 0.05s linear',
        }} />
      </div>
    </div>
  );
}

function App() {
  const bars = [
    { label: 'React', color: '#4dc8ff', target: 92, delay: 0 },
    { label: 'CSS',   color: '#ff6ec7', target: 78, delay: 200 },
    { label: 'Vim',   color: '#4dffa6', target: 60, delay: 400 },
    { label: 'Rust',  color: '#ffa94d', target: 41, delay: 600 },
  ];
  return (
    <div style={{ padding: 16, background: '#1a1a1a', borderRadius: 12, minWidth: 300 }}>
      {bars.map(b => <Bar key={b.label} {...b} />)}
    </div>
  );
}
```

---

## 6. Floating Particles

```react
function App() {
  const count = 18;
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    color: `hsl(${(i / count) * 360}, 90%, 65%)`,
    size: 8 + Math.random() * 16,
    left: Math.random() * 90,
    duration: 2.5 + Math.random() * 3,
    delay: Math.random() * 3,
  }));

  return (
    <>
      <style>{`
        @keyframes float-up {
          0%   { transform: translateY(0)   scale(1);   opacity: 1; }
          100% { transform: translateY(-80px) scale(0.4); opacity: 0; }
        }
      `}</style>
      <div style={{ position: 'relative', height: 100, overflow: 'hidden' }}>
        {particles.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            bottom: 0,
            left: `${p.left}%`,
            width: p.size, height: p.size,
            borderRadius: '50%',
            background: p.color,
            boxShadow: `0 0 ${p.size}px ${p.color}`,
            animation: `float-up ${p.duration}s ease-in ${p.delay}s infinite`,
          }} />
        ))}
      </div>
    </>
  );
}
```

---

## 7. Flip Card

```react
function App() {
  const [flipped, setFlipped] = useState(false);
  return (
    <>
      <style>{`
        .flip-scene { perspective: 600px; width: 220px; height: 140px; cursor: pointer; }
        .flip-card  { width:100%; height:100%; position:relative; transform-style:preserve-3d; transition:transform 0.6s cubic-bezier(.4,2,.6,1); }
        .flip-card.flipped { transform: rotateY(180deg); }
        .flip-front, .flip-back {
          position:absolute; width:100%; height:100%;
          border-radius:16px; backface-visibility:hidden;
          display:flex; align-items:center; justify-content:center;
          font-family:sans-serif; font-size:1.1rem; font-weight:700;
        }
        .flip-front { background: linear-gradient(135deg,#667eea,#764ba2); color:#fff; }
        .flip-back  { background: linear-gradient(135deg,#f093fb,#f5576c); color:#fff; transform:rotateY(180deg); }
      `}</style>
      <div className="flip-scene" onClick={() => setFlipped(f => !f)}>
        <div className={`flip-card${flipped ? ' flipped' : ''}`}>
          <div className="flip-front">✦ Click me!</div>
          <div className="flip-back">🎉 Surprise!</div>
        </div>
      </div>
    </>
  );
}
```

---

## 8. Colour Picker Live Preview

```react
function App() {
  const [color, setColor] = useState('#4dc8ff');
  const [text, setText] = useState('Type something…');

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
        <input type="color" value={color} onChange={e => setColor(e.target.value)}
          style={{ width: 44, height: 44, border: 'none', borderRadius: 8, cursor: 'pointer', padding: 0 }} />
        <input value={text} onChange={e => setText(e.target.value)}
          style={{ flex: 1, padding: '8px 12px', borderRadius: 8, border: `2px solid ${color}`, outline: 'none', background: '#1a1a1a', color: '#fff', fontSize: '1rem' }} />
      </div>
      <div style={{
        padding: '16px 20px',
        background: `${color}22`,
        border: `2px solid ${color}`,
        borderRadius: 12,
        color: color,
        fontSize: '1.4rem',
        fontWeight: 700,
        boxShadow: `0 0 24px ${color}44`,
        textShadow: `0 0 12px ${color}`,
        transition: 'all 0.2s',
        minHeight: 56,
      }}>
        {text}
      </div>
    </div>
  );
}
```

