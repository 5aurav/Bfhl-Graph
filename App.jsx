import { useState } from 'react';
import { submitEdges } from './api';

function App() {
  const [input, setInput] = useState('[\n  ["A", "B"],\n  ["A", "C"],\n  ["B", "D"]\n]');
  const [response, setResponse] = useState(null);

  const handleSubmit = async () => {
    try {
      const parsed = JSON.parse(input);
      const result = await submitEdges(parsed);
      setResponse(result);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>BFHL Graph</h1>
      <p>Enter an array of edges in JSON format and submit it to analyze the graph.</p>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={12}
        placeholder='[ ["A", "B"], ["A", "C"] ]'
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Processing...' : 'Submit'}
      </button>

      {error ? <div className="error">{error}</div> : null}

      {response ? (
        <div className="card">
          <h2>Result</h2>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      ) : null}
    </div>
  );
}

export default App;
