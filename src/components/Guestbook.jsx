import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

export default function Guestbook() {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState("");   // 이름 상태
  const [text, setText] = useState("");   // 메시지 상태

  // 페이지 로드 시 메시지 불러오기
  useEffect(() => {
    fetchMessages();
  }, []);

  // Supabase에서 메시지 가져오기
  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("guestbook")
      .select("*")
      .order("created_at", { ascending: false }); // 최신순
    if (error) console.error(error);
    else setMessages(data);
  };

  // 메시지 추가
  const addMessage = async () => {
    if (!name.trim() || !text.trim()) return;

    const { error } = await supabase
      .from("guestbook")
      .insert([{ name, message: text }]); // 컬럼명에 맞게 message: text

    if (error) console.error(error);
    else fetchMessages();

    setName("");
    setText("");
  };

  return (
    <div className="p-10 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-5">방명록</h2>

      {/* 이름 입력 */}
      <div className="mb-5 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름"
          className="border p-2 flex-1 rounded"
        />
      </div>

      {/* 메시지 입력 + 전송 버튼 */}
      <div className="mb-5 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="메시지를 입력하세요"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={addMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          전송
        </button>
      </div>

      {/* 메시지 목록 */}
      <ul>
        {messages.map((msg) => (
          <li key={msg.id} className="mb-2 border-b pb-1">
            <strong>{msg.name || "익명"}: </strong>
            {msg.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
