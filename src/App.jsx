import { useState, useCallback } from 'react'
import './App.css'

const STYLES = [
  { value: 'disney', label: 'Disney Classic' },
  { value: 'pixar', label: 'Pixar 3D Style' },
  { value: 'cartoon', label: 'Cartoon' },
  { value: 'anime', label: 'Anime/Manga' },
  { value: 'watercolor', label: 'Watercolor Sketch' },
  { value: 'realistic', label: 'Realistic Line Art' },
  { value: 'chibi', label: 'Chibi/Cute' },
  { value: 'vintage', label: 'Vintage Illustration' },
]

const COMPLEXITY = [
  { value: 'simple', label: 'Simple (few details, large areas)' },
  { value: 'medium', label: 'Medium (balanced details)' },
  { value: 'detailed', label: 'Detailed (intricate patterns)' },
]

const AGE_GROUPS = [
  { value: 'toddler', label: 'Toddlers (2-4 years)' },
  { value: 'kids', label: 'Kids (5-8 years)' },
  { value: 'older', label: 'Older Kids (9-12 years)' },
  { value: 'adult', label: 'Adults' },
]

const THEMES = [
  { value: 'animals', label: 'Animals & Creatures' },
  { value: 'fantasy', label: 'Fantasy & Magic' },
  { value: 'nature', label: 'Nature & Landscapes' },
  { value: 'vehicles', label: 'Vehicles & Machines' },
  { value: 'characters', label: 'Characters & People' },
  { value: 'underwater', label: 'Underwater World' },
  { value: 'space', label: 'Space & Planets' },
  { value: 'food', label: 'Food & Sweets' },
]

const LINE_STYLES = [
  { value: 'bold', label: 'Bold outlines' },
  { value: 'thin', label: 'Thin delicate lines' },
  { value: 'varied', label: 'Varied line weight' },
]

const BACKGROUNDS = [
  { value: 'none', label: 'No background (isolated subject)' },
  { value: 'simple', label: 'Simple background elements' },
  { value: 'detailed', label: 'Full scene background' },
]

function App() {
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [imageDescription, setImageDescription] = useState('')
  const [style, setStyle] = useState('disney')
  const [complexity, setComplexity] = useState('medium')
  const [ageGroup, setAgeGroup] = useState('kids')
  const [theme, setTheme] = useState('animals')
  const [lineStyle, setLineStyle] = useState('bold')
  const [background, setBackground] = useState('simple')
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [copied, setCopied] = useState(false)

  const handleImageUpload = useCallback((e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const generatePrompt = useCallback(() => {
    const styleLabel = STYLES.find(s => s.value === style)?.label || style
    const complexityLabel = COMPLEXITY.find(c => c.value === complexity)?.label || complexity
    const ageLabel = AGE_GROUPS.find(a => a.value === ageGroup)?.label || ageGroup
    const themeLabel = THEMES.find(t => t.value === theme)?.label || theme
    const lineLabel = LINE_STYLES.find(l => l.value === lineStyle)?.label || lineStyle
    const bgLabel = BACKGROUNDS.find(b => b.value === background)?.label || background

    const complexityDetails = {
      simple: 'very simple shapes, large areas to color, minimal details, perfect for young children',
      medium: 'balanced level of detail, clear outlines, moderate complexity',
      detailed: 'intricate patterns, fine details, many small areas, challenging coloring page'
    }

    const ageDetails = {
      toddler: 'extra thick lines, very large coloring areas, simple recognizable shapes',
      kids: 'clear outlines, medium-sized areas, engaging but not overwhelming',
      older: 'more detailed elements, smaller areas, can include patterns',
      adult: 'highly detailed, intricate patterns, fine lines, meditative coloring'
    }

    const subject = imageDescription.trim() || 'the subject from the reference image'

    const prompt = `Create a black and white coloring page illustration in ${styleLabel} style.

Subject: ${subject}
Theme: ${themeLabel}

Style requirements:
- ${styleLabel} artistic style
- ${lineLabel}
- ${complexityDetails[complexity]}
- ${ageDetails[ageGroup]}
- ${bgLabel}

Technical specifications:
- Clean black outlines on pure white background
- No grayscale shading or filled areas
- No colors - only black line art
- High contrast between lines and background
- All areas should be clearly enclosed for coloring
- Lines should not be too close together

The illustration should be appealing, fun, and perfect as a coloring page for ${ageLabel.toLowerCase()}. Make it ${complexity === 'simple' ? 'easy and satisfying' : complexity === 'detailed' ? 'challenging and rewarding' : 'enjoyable'} to color.`

    setGeneratedPrompt(prompt)
    setCopied(false)
  }, [style, complexity, ageGroup, theme, lineStyle, background, imageDescription])

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [generatedPrompt])

  return (
    <div className="app">
      <header className="header">
        <h1>🎨 Coloring Page Prompt Generator</h1>
        <p>Create perfect prompts for AI-generated coloring pages</p>
      </header>

      <main className="main">
        <div className="input-section">
          <div className="card">
            <h2>📷 Reference Image (Optional)</h2>
            <div className="image-upload">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                id="image-input"
              />
              <label htmlFor="image-input" className="upload-label">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="preview" />
                ) : (
                  <div className="upload-placeholder">
                    <span>📁</span>
                    <p>Click to upload an image</p>
                  </div>
                )}
              </label>
            </div>
            <div className="form-group">
              <label>Describe your image/subject:</label>
              <textarea
                value={imageDescription}
                onChange={(e) => setImageDescription(e.target.value)}
                placeholder="e.g., a cute cat playing with yarn, a magical unicorn in a forest, a friendly dragon..."
                rows={3}
              />
            </div>
          </div>

          <div className="card">
            <h2>🎭 Style Options</h2>
            
            <div className="form-group">
              <label>Art Style:</label>
              <select value={style} onChange={(e) => setStyle(e.target.value)}>
                {STYLES.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Theme:</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                {THEMES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Complexity:</label>
              <select value={complexity} onChange={(e) => setComplexity(e.target.value)}>
                {COMPLEXITY.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Age Group:</label>
              <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
                {AGE_GROUPS.map(a => (
                  <option key={a.value} value={a.value}>{a.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Line Style:</label>
              <select value={lineStyle} onChange={(e) => setLineStyle(e.target.value)}>
                {LINE_STYLES.map(l => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Background:</label>
              <select value={background} onChange={(e) => setBackground(e.target.value)}>
                {BACKGROUNDS.map(b => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="output-section">
          <div className="card">
            <h2>✨ Generated Prompt</h2>
            <button className="generate-btn" onClick={generatePrompt}>
              Generate Prompt
            </button>
            
            {generatedPrompt && (
              <div className="prompt-output">
                <pre>{generatedPrompt}</pre>
                <button 
                  className={`copy-btn ${copied ? 'copied' : ''}`} 
                  onClick={copyToClipboard}
                >
                  {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Made with 🦂 by Besty</p>
      </footer>
    </div>
  )
}

export default App
