import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import "./styles.css";

const SOCKET_URL = process.env.REACT_APP_API_URL || (window && window.location && `${window.location.protocol}//${window.location.hostname}:5000`);

function Chat({ userData }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [room, setRoom] = useState(null);
    const [typing, setTyping] = useState(false);
    const [partnerName, setPartnerName] = useState("");
    const [earnings, setEarnings] = useState(0);
    const [connected, setConnected] = useState(false);
    const [searching, setSearching] = useState(true);

    const socketRef = useRef(null);
    const messagesRef = useRef(null);

    useEffect(() => {
        const socket = io(SOCKET_URL, { transports: ["websocket", "polling"] });
        socketRef.current = socket;

        socket.on("connect", () => {
            setConnected(true);
            socket.emit("joinQueue", userData);
        });

        socket.on("matchFound", ({ room, partnerName, listenerId }) => {
            setRoom(room);
            setPartnerName(partnerName || 'Anonymous');
            setMessages(prev => [...prev, { sender: "system", message: `Matched with ${partnerName || 'Anonymous'}!` }]);
            setSearching(false);
        });

        socket.on("receiveMessage", (data) => setMessages(prev => [...prev, { sender: data.sender === socket.id ? 'me' : 'other', message: data.message }]));
        socket.on("typing", ({ sender, isTyping }) => {
            if (sender !== socket.id) setTyping(isTyping);
        });
        socket.on("earningsUpdate", ({ listenerId, amount }) => {
            if (socket.id === listenerId) setEarnings(prev => prev + amount);
        });
        socket.on("systemMessage", ({ message }) => setMessages(prev => [...prev, { sender: "system", message }]));

        socket.on("disconnect", () => {
            setConnected(false);
            setSearching(false);
            setRoom(null);
        });

        return () => {
            socket.disconnect();
            socketRef.current = null;
        };
    }, [userData]);

    useEffect(() => {
        if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }, [messages, typing]);

    const sendMessage = () => {
        if (!input.trim() || !room || !socketRef.current) return;
        socketRef.current.emit("sendMessage", { room, message: input });
        setMessages(prev => [...prev, { sender: "me", message: input }]);
        setInput("");
        if (typing) setTyping(false);
    };

    const handleTyping = (e) => {
        const v = e.target.value;
        setInput(v);
        if (room && socketRef.current) socketRef.current.emit("typing", { room, isTyping: v.length > 0 });
    };

    const reportUser = () => {
        if (!room) return alert('No active partner to report.');
        const reason = prompt("Report reason:");
        if (reason && socketRef.current) socketRef.current.emit("report", { room, reason });
    };

    const disconnect = () => {
        if (socketRef.current) socketRef.current.disconnect();
        setRoom(null);
    };

    return (
        <div style={{width:'100%',display:'flex',justifyContent:'center'}}>
            <div className="chat-window">
                <div className="chat-header">
                    <div className="partner">
                        <div className="avatar">{partnerName ? partnerName.slice(0,1) : '?'}</div>
                        <div>
                            <div className="name">{partnerName || (searching ? 'Searching...' : 'No partner')}</div>
                            <div className="status">{searching ? 'Looking for a match' : (room ? 'Connected' : 'Disconnected')}</div>
                        </div>
                    </div>
                    <div style={{display:'flex',gap:8,alignItems:'center'}}>
                        {userData.isListener && <div className="muted-small">Earnings: ${earnings.toFixed(2)}</div>}
                        <button className="action-btn" onClick={reportUser}>Report</button>
                        <button className="action-btn" onClick={disconnect}>Disconnect</button>
                    </div>
                </div>

                <div className="messages" ref={messagesRef}>
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`bubble ${msg.sender === 'me' ? 'me' : msg.sender === 'system' ? 'system' : 'other'}`}>
                            {msg.message}
                        </div>
                    ))}
                    {typing && <div className="typing">{partnerName} is typing...</div>}
                </div>

                <div className="input-area">
                    <input value={input} onChange={handleTyping} placeholder={room ? "Type a message..." : "Waiting for a match..."} disabled={!room} />
                    <button className="send-btn" onClick={sendMessage} disabled={!room}>Send</button>
                </div>
            </div>
        </div>
    );
}

export default Chat;
