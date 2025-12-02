import { useState } from 'react';
import '../CSS/Posts.css';
import avatar1 from '../img/uno.jpg';
import avatar2 from '../img/uno.jpg';

const Posts = () => {
  const [showReplies, setShowReplies] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replies, setReplies] = useState([
    {
      id: 1,
      username: 'EteSech',
      text: 'blah blah blah blah blah blah blah blah blah blah blah blah',
      avatar: avatar2
    }
  ]);

  const handleAddComment = () => {
    if (commentText.trim()) {
      const newReply = {
        id: replies.length + 1,
        username: 'Usuario',
        text: commentText,
        avatar: avatar1
      };
      setReplies([...replies, newReply]);
      setCommentText('');
      setShowCommentBox(false);
      setShowReplies(true);
    }
  };

  return (
    <div className="post-container">
      {/* Post principal */}
      <div className="post-card">
        <img src={avatar1} alt="avatar" className="avatar" />

        <div className="post-content">
          <span className="username">Carlitos09</span>
          <p className="text">
            blah blah blah blah blah blah blah blah blah blah blah blah
          </p>
        </div>

        <div className="votes">
          <span className="up">▲</span>
          <span className="down">▼</span>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="action-buttons">
        <button 
          className="action-btn"
          onClick={() => setShowReplies(!showReplies)}
        >
          Ver respuestas
        </button>
        <button 
          className="action-btn"
          onClick={() => setShowCommentBox(!showCommentBox)}
        >
          Comentar
        </button>
      </div>

      {/* Caja de comentario */}
      {showCommentBox && (
        <div className="comment-box">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escribe tu comentario..."
            className="comment-input"
          />
          <div className="comment-actions">
            <button onClick={handleAddComment} className="submit-btn">
              Enviar
            </button>
            <button 
              onClick={() => {
                setShowCommentBox(false);
                setCommentText('');
              }} 
              className="cancel-btn"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Respuestas */}
      {showReplies && (
        <div className="replies-section">
          {replies.map((reply) => (
            <div key={reply.id} className="reply-wrapper">
              <div className="reply-line"></div>

              <div className="reply-card">
                <img src={reply.avatar} alt="avatar" className="avatar" />

                <div className="post-content">
                  <span className="username">{reply.username}</span>
                  <p className="text">{reply.text}</p>
                </div>

                <div className="votes">
                  <span className="up">▲</span>
                  <span className="down">▼</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Posts;