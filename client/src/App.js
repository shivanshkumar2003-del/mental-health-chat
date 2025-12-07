import React, { useState } from "react";
import Chat from "./Chat";
import AnimatedBrain from "./AnimatedBrain";
import "./styles.css";

function App() {
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        age: "",
        mood: "neutral",
        reasonForChat: "",
        interests: "",
        context: "",
        isListener: false,
        listenerExperience: ""
    });
    const [joined, setJoined] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setUserData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!userData.name.trim()) newErrors.name = "Name is required";
        if (userData.email && !userData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Invalid email format";
        if (userData.age && (isNaN(userData.age) || userData.age < 13 || userData.age > 120)) newErrors.age = "Age must be between 13 and 120";
        if (!userData.reasonForChat.trim()) newErrors.reasonForChat = "Please tell us why you're here";
        if (!userData.interests.trim()) newErrors.interests = "Please share your interests";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleConnect = () => {
        if (validateForm()) setJoined(true);
    };

    return (
        <div className="app">
            <AnimatedBrain />
            {!joined ? (
                <div className="join-container">
                    <div className="left-panel">
                        <div className="brand">
                            <div className="logo">MH</div>
                            <div>
                                <div className="title">Mental Health Chat</div>
                                <div className="tag">Connect anonymously — find someone who understands</div>
                            </div>
                        </div>

                        <div className="big-cta">
                            <div className="muted">Tell us about yourself</div>
                            
                            {/* Basic Info */}
                            <div className="field-grid" style={{ marginTop: 14 }}>
                                <div>
                                    <label className="small">Your name</label>
                                    <input 
                                        name="name" 
                                        placeholder="e.g., Alex" 
                                        value={userData.name} 
                                        onChange={handleChange}
                                        className="input"
                                    />
                                    {errors.name && <div style={{color:'#ff6b6b',fontSize:'12px',marginTop:4}}>{errors.name}</div>}
                                </div>
                                <div>
                                    <label className="small">Age (optional)</label>
                                    <input 
                                        name="age" 
                                        placeholder="e.g., 25" 
                                        value={userData.age} 
                                        onChange={handleChange}
                                        className="input"
                                        type="number"
                                    />
                                    {errors.age && <div style={{color:'#ff6b6b',fontSize:'12px',marginTop:4}}>{errors.age}</div>}
                                </div>
                            </div>

                            {/* Email */}
                            <div style={{ marginTop: 12 }}>
                                <label className="small">Email (optional)</label>
                                <input 
                                    name="email" 
                                    placeholder="your@email.com" 
                                    value={userData.email} 
                                    onChange={handleChange}
                                    className="input"
                                    type="email"
                                />
                                {errors.email && <div style={{color:'#ff6b6b',fontSize:'12px',marginTop:4}}>{errors.email}</div>}
                            </div>

                            {/* Mood */}
                            <div style={{ marginTop: 12 }}>
                                <label className="small">How are you feeling right now?</label>
                                <select name="mood" value={userData.mood} onChange={handleChange} className="input" style={{cursor:'pointer'}}>
                                    <option value="neutral">Neutral / Not sure</option>
                                    <option value="anxious">Anxious</option>
                                    <option value="sad">Sad / Depressed</option>
                                    <option value="stressed">Stressed</option>
                                    <option value="happy">Happy / Good</option>
                                    <option value="overwhelmed">Overwhelmed</option>
                                </select>
                            </div>

                            {/* Reason for Chat */}
                            <div style={{ marginTop: 12 }}>
                                <label className="small">Why are you here today?</label>
                                <textarea 
                                    name="reasonForChat" 
                                    placeholder="E.g., I need someone to talk to about my anxiety, or I want to help others..." 
                                    value={userData.reasonForChat} 
                                    onChange={handleChange}
                                    style={{ minHeight: 80 }}
                                    className="input"
                                />
                                {errors.reasonForChat && <div style={{color:'#ff6b6b',fontSize:'12px',marginTop:4}}>{errors.reasonForChat}</div>}
                            </div>

                            {/* Interests */}
                            <div style={{ marginTop: 12 }}>
                                <label className="small">Topics you're interested in (comma separated)</label>
                                <textarea 
                                    name="interests" 
                                    placeholder="E.g., anxiety, relationships, career, grief, personal growth..." 
                                    value={userData.interests} 
                                    onChange={handleChange}
                                    style={{ minHeight: 70 }}
                                    className="input"
                                />
                                {errors.interests && <div style={{color:'#ff6b6b',fontSize:'12px',marginTop:4}}>{errors.interests}</div>}
                            </div>

                            {/* Additional Context */}
                            <div style={{ marginTop: 12 }}>
                                <label className="small">Additional context (optional)</label>
                                <textarea 
                                    name="context" 
                                    placeholder="Anything else you'd like your match to know?" 
                                    value={userData.context} 
                                    onChange={handleChange}
                                    style={{ minHeight: 60 }}
                                    className="input"
                                />
                            </div>

                            {/* Listener Toggle */}
                            <div style={{ marginTop: 14, padding: '12px', background: 'rgba(16,124,16,0.08)', borderRadius: 10, border: '1px solid rgba(16,124,16,0.15)' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                                    <input 
                                        type="checkbox" 
                                        name="isListener" 
                                        checked={userData.isListener}
                                        onChange={handleChange}
                                    />
                                    <span style={{ fontWeight: 600 }}>I'm available as a listener (help others & earn)</span>
                                </label>
                                {userData.isListener && (
                                    <div style={{ marginTop: 10 }}>
                                        <label className="small">Your listening experience</label>
                                        <textarea 
                                            name="listenerExperience" 
                                            placeholder="E.g., I have experience with mental health support, peer counseling, etc." 
                                            value={userData.listenerExperience} 
                                            onChange={handleChange}
                                            style={{ minHeight: 60 }}
                                            className="input"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="right-panel centered">
                        <div>
                            <div className="muted-small">Ready to connect?</div>
                            <h2 style={{ margin: '10px 0', fontSize: 22 }}>Find your match</h2>
                            <div style={{ marginTop: 16, marginBottom: 20 }}>
                                <button className="connect-btn" onClick={handleConnect}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,255,100,0.12))' }}>
                                        <path d="M12 2v20M2 12h20" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Connect Now
                                </button>
                            </div>

                            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                                <strong>How it works:</strong>
                                <p>1. Complete your profile above</p>
                                <p>2. You'll be paired with someone based on shared interests</p>
                                <p>3. Chat anonymously &amp; securely</p>
                                <p>4. Report if needed; block &amp; move on</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <Chat userData={userData} />
            )}
        </div>
    );
}

export default App;
