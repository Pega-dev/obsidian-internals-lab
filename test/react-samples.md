# React Component Samples

## 1. Hello World

```react
function App() {
  return <h2 style={{ fontFamily: 'sans-serif' }}>Hello from React! 👋</h2>;
}
```

---

## 2. Counter (useState)

```react
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', gap: 12 }}>
      <button onClick={() => setCount(c => c - 1)}>−</button>
      <span style={{ fontSize: 24, minWidth: 40, textAlign: 'center' }}>{count}</span>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: 8, opacity: 0.6 }}>Reset</button>
    </div>
  );
}
```

---

## 3. Todo List

```react
function App() {
  const [todos, setTodos] = useState(['Buy groceries', 'Read a book']);
  const [input, setInput] = useState('');

  const add = () => {
    if (!input.trim()) return;
    setTodos(t => [...t, input.trim()]);
    setInput('');
  };

  const remove = (i) => setTodos(t => t.filter((_, idx) => idx !== i));

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 320 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="New todo…"
          style={{ flex: 1, padding: '4px 8px', borderRadius: 4, border: '1px solid #ccc' }}
        />
        <button onClick={add}>Add</button>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {todos.map((t, i) => (
          <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #eee' }}>
            <span>{t}</span>
            <button onClick={() => remove(i)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#e55' }}>✕</button>
          </li>
        ))}
      </ul>
      <p style={{ opacity: 0.5, fontSize: 12 }}>{todos.length} item(s)</p>
    </div>
  );
}
```

---

## 4. Fetch & Display (useEffect)

```react
function App() {
  const [joke, setJoke] = useState('Loading…');
  const [loading, setLoading] = useState(false);

  const fetchJoke = () => {
    setLoading(true);
    fetch('https://icanhazdadjoke.com/', { headers: { Accept: 'application/json' } })
      .then(r => r.json())
      .then(d => { setJoke(d.joke); setLoading(false); })
      .catch(() => { setJoke('Failed to fetch 😢'); setLoading(false); });
  };

  useEffect(() => { fetchJoke(); }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 400 }}>
      <p style={{ fontStyle: 'italic', minHeight: 48 }}>{loading ? '⏳ Fetching…' : joke}</p>
      <button onClick={fetchJoke} disabled={loading}>New joke</button>
    </div>
  );
}
```

---

## 5. useRef — Stopwatch

```react
function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (running) return;
    setRunning(true);
    intervalRef.current = setInterval(() => setElapsed(e => e + 10), 10);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const reset = () => {
    stop();
    setElapsed(0);
  };

  const fmt = (ms) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}.${String(Math.floor((ms % 1000)/10)).padStart(2,'0')}`;
  };

  return (
    <div style={{ fontFamily: 'monospace', textAlign: 'center' }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>{fmt(elapsed)}</div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={start} disabled={running}>Start</button>
        <button onClick={stop} disabled={!running}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
```

---

## 6. export default style

```react
export default function Greeting() {
  const [name, setName] = useState('');
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <input
        placeholder="Enter your name"
        value={name}
        onChange={e => setName(e.target.value)}
        style={{ padding: '4px 8px', borderRadius: 4, border: '1px solid #ccc' }}
      />
      {name && <p>Hello, <strong>{name}</strong>! 🎉</p>}
    </div>
  );
}
```

### 7. Image generator


```react
const CodeReviewButton = ({ codeReviewUrl }) => {
  const [isCodeReviewed, setIsCodeReviewed] = useState(false);
  const [isCodeReviewPending, setIsCodeReviewPending] = useState(false);
  const [repositories, setRepositories] = useState([]);
  const [isVerified, setIsVerified] = useState(true);

  const handleCodeReview = useCallback(async () => {
    setIsCodeReviewPending(true);
    // Code to perform code review goes here
    setRepositories(['GitHub', 'GitLab', 'Bitbucket']);
    setIsCodeReviewPending(false);
    setIsCodeReviewed(true);
  }, []);

  return (
    <div className="code-review-button">
      <div className="review-status">
        {isCodeReviewed ? (
          <span className="reviewed">CODE REVIEWED</span>
        ) : isCodeReviewPending ? (
          <span className="pending">CODE REVIEW PENDING</span>
        ) : (
          <span className="pending">CODE REVIEW PENDING</span>
        )}
      </div>
      <a className="review-link" href={codeReviewUrl}>
        Review code
      </a>
      {repositories.map((repository) => (
        <div className="repository" key={repository}>
          {repository}
        </div>
      ))}
      <div className="security-warning">
        <span className="warning-icon">!</span>
        <span className="warning-text">
          Code review can only be viewed with the correct authentication
        </span>
      </div>
      <div className="review-status-icon">
        {isCodeReviewed ? (
          <span className="checkmark">✓</span>
        ) : (
          <span className="cross-icon">×</span>
        )}
      </div>
    </div>
  );
};

const CodeReviewButtonAnimated = (props) => {
  return (
    <CodeReviewButton {...props}>
      <div className="review-status">
        {isCodeReviewed ? (
          <span className="reviewed">CODE REVIEWED</span>
        ) : isCodeReviewPending ? (
          <span className="pending">CODE REVIEW PENDING</span>
        ) : (
          <span className="pending">CODE REVIEW PENDING</span>
        )}
      </div>
      <a className="review-link" href={codeReviewUrl}>
        Review code
      </a>
      {repositories.map((repository) => (
        <div className="repository" key={repository}>
          {repository}
        </div>
      ))}
      <div className="security-warning">
        <span className="warning-icon">!</span>
        <span className="warning-text">
          Code review can only be viewed with the correct authentication
        </span>
      </div>
      <div className="review-status-icon">
        {isCodeReviewed ? (
          <span className="checkmark">✓</span>
        ) : (
          <span className="cross-icon">×</span>
        )}
      </div>
    </CodeReviewButton>
  );
};

export default CodeReviewButtonAnimated;
```

